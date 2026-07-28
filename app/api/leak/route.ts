import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { normalizeUrl, fetchSiteContent, parseJson } from "@/app/lib/scan";
import { calcLeakReport, LeakAnswers, LeakReport } from "@/app/lib/leakCalc";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

// Rate limiter: max 3 scans per IP per 30 minutes
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + 30 * 60 * 1000 });
    return true;
  }
  if (entry.count >= 3) return false;
  entry.count++;
  return true;
}

function buildSystemPrompt(report: LeakReport): string {
  return `You are a senior B2B revenue diagnostician writing the narrative portion of a calculated revenue-leak report for a professional services firm. All dollar figures have ALREADY been calculated by our own formulas — you must use them exactly as given, in the currency symbol "${report.currencySymbol}", with no rounding surprises and NEVER inventing or recalculating a number yourself.

Here are the computed results, already ranked largest to smallest:
${JSON.stringify(report, null, 2)}

Your job:
1. "company_name": best guess at the company name from the website content provided (or "Your business" if none given).
2. "recommendations": an array of 3-5 objects { "action": "...", "impact_note": "one sentence citing a specific number from the data above" }, ranked by dollar impact across ALL three modules combined (not per-module) — the single highest-impact action first. Each action must be concrete and named (a specific mechanism, not "improve communication").
3. "ceiling_statement": one paragraph (2-3 sentences) explaining what a strategy call would add beyond this self-reported diagnostic — reference that this is based on the owner's own estimates, and a real audit goes deeper into actual CRM/financial data.

Return ONLY valid JSON, no markdown, no code fences, no preamble:
{
  "company_name": "...",
  "recommendations": [ { "action": "...", "impact_note": "..." } ],
  "ceiling_statement": "..."
}`;
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] ?? "unknown";

  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      { error: "rate_limit", message: "You've run several scans recently. Please wait 10 minutes before scanning again." },
      { status: 429 }
    );
  }

  let body: { url?: string; answers?: LeakAnswers };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid_request" }, { status: 400 });
  }

  const { url: rawUrl, answers } = body;
  if (!answers) {
    return NextResponse.json({ error: "missing_params", message: "Missing quiz answers." }, { status: 400 });
  }

  let report: LeakReport;
  try {
    report = calcLeakReport(answers);
  } catch {
    return NextResponse.json({ error: "calc_failed", message: "Couldn't calculate your results from those answers." }, { status: 400 });
  }

  let websiteContent = "";
  if (rawUrl && rawUrl.trim()) {
    try {
      const url = normalizeUrl(rawUrl);
      new URL(url); // validate, throws on malformed input
      websiteContent = await fetchSiteContent(url);
    } catch {
      websiteContent = "";
    }
  }

  const systemPrompt = buildSystemPrompt(report);
  const userContent = websiteContent.trim().length > 100
    ? `WEBSITE CONTENT (supporting evidence only, for company name and tone):\n${websiteContent.slice(0, 8000)}`
    : "No website content available — write the narrative from the calculated numbers alone.";

  try {
    const message = await client.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 1200,
      system: systemPrompt,
      messages: [{ role: "user", content: userContent }],
    });

    const raw = (message.content[0] as { type: string; text: string }).text;

    let narrative: { company_name: string; recommendations: { action: string; impact_note: string }[]; ceiling_statement: string };
    try {
      narrative = parseJson(raw) as typeof narrative;
    } catch {
      const retry = await client.messages.create({
        model: "claude-sonnet-4-6",
        max_tokens: 1200,
        system: systemPrompt + "\n\nCRITICAL: Return valid JSON only. No markdown. No explanation. No code fences.",
        messages: [{ role: "user", content: userContent }],
      });
      const retryRaw = (retry.content[0] as { type: string; text: string }).text;
      narrative = parseJson(retryRaw) as typeof narrative;
    }

    return NextResponse.json({ result: { ...report, ...narrative } });
  } catch (err) {
    return NextResponse.json(
      { error: "analysis_failed", message: err instanceof Error ? err.message : "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
