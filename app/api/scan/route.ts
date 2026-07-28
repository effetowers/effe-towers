import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { normalizeUrl, fetchRawHtml, extractSocialHandles, searchWithJina, fetchWithJina } from "@/app/lib/scan";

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

// Cache: 1 hour per URL + tool + socials combo
const scanCache = new Map<string, { result: unknown; expiresAt: number }>();
function getCached(key: string): unknown | null {
  const entry = scanCache.get(key);
  if (!entry || Date.now() > entry.expiresAt) return null;
  return entry.result;
}
function setCache(key: string, result: unknown) {
  scanCache.set(key, { result, expiresAt: Date.now() + 60 * 60 * 1000 });
}

const PIPELINE_PROMPT = `You are a senior B2B revenue strategist who has audited hundreds of professional services firms. You are brutal, specific, and direct. Your job is to identify real gaps — not obvious ones.

RULES YOU MUST FOLLOW:
1. Never write generic findings. "Weak CTA" or "missing testimonials" are forbidden. Instead: describe the exact CTA you found (or didn't), quote the specific language used, name the actual page.
2. Every finding must reference something concrete you read — a specific claim, absence, phrase, or structural choice. If you can't point to something specific, don't include it.
3. Your fixes must name actual tools, formats, or copy strategies — not "add social proof" but "add a case study widget on the homepage showing one named client result with a number."
4. Write as if the founder is reading this and will immediately recognise their own site. No padding. No hedging.
5. Severity "high" means this is almost certainly costing them pipeline right now. "Medium" means it's a meaningful drag.
6. The finding field should be 2-4 sentences. The fix field should be 1-2 sentences, extremely specific.

THE THREE CATEGORIES:
- lead_capture: How visitors enter the pipeline — CTAs, forms, booking tools, entry points
- credibility: What builds confidence — case studies, named clients, specific results, team depth, pricing signals
- follow_up: What happens to non-converting visitors — nurture content, retargeting, email capture, multi-touch

Return ONLY a valid JSON object — no markdown, no code fences, no preamble:

{
  "company_name": "exact company name from the site",
  "industry_type": "precise business type e.g. B2B SaaS sales agency",
  "confidence": "high" | "medium" | "low",
  "analysis_basis": "one sentence: which pages/sources you read and what you found there",
  "gaps": [
    {
      "number": 1,
      "category": "lead_capture" | "credibility" | "follow_up",
      "title": "specific gap name — reference the actual site where possible",
      "finding": "2-4 sentences referencing what you specifically found or did not find",
      "fix": "1-2 sentences with a concrete, named fix",
      "severity": "high" | "medium"
    },
    { "number": 2, "category": "...", "title": "...", "finding": "...", "fix": "...", "severity": "..." },
    { "number": 3, "category": "...", "title": "...", "finding": "...", "fix": "...", "severity": "..." }
  ],
  "summary_statement": "one punchy sentence that captures the core pipeline problem at this specific firm"
}`;

const CHURN_PROMPT = `You are a senior client retention strategist who has worked with hundreds of B2B service firms. You identify the structural signals that predict client churn — before the client even knows they're leaving.

RULES YOU MUST FOLLOW:
1. Be specific. Every finding must reference something concrete from the content — language used, a gap in the site structure, absence of specific retention signals.
2. No generic findings. "Lack of communication" is forbidden. Instead: describe what the site does or doesn't say about how they communicate with clients.
3. Fixes must name actual retention mechanisms — not "improve communication" but "implement a monthly value report sent automatically via HubSpot showing deliverables and outcomes."
4. Write as if the founder will recognise their own business in every line.

THE FIVE RETENTION DIMENSIONS:
- onboarding_clarity: Do new clients know exactly what happens from day one?
- communication_rhythm: Is there a visible, structured, proactive comms schedule?
- value_demonstration: Do clients consistently see the value they are paying for?
- relationship_depth: Does the relationship extend beyond transactional delivery?
- exit_friction: Are there re-engagement mechanisms before a client disengages?

Return ONLY a valid JSON object — no markdown, no code fences, no preamble:

{
  "company_name": "exact company name from the site",
  "industry_type": "precise business type",
  "confidence": "high" | "medium" | "low",
  "analysis_basis": "one sentence describing what you read",
  "dimensions": [
    {
      "dimension": "onboarding_clarity" | "communication_rhythm" | "value_demonstration" | "relationship_depth" | "exit_friction",
      "risk": "high" | "medium" | "low",
      "title": "specific finding title",
      "finding": "2-4 sentences referencing what you found or did not find",
      "fix": "1-2 sentences with a concrete, named fix"
    }
  ],
  "highest_impact_fix": "the single change that would most protect client revenue at this firm — be specific",
  "summary_statement": "one punchy sentence capturing the core retention risk"
}`;

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] ?? "unknown";

  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      { error: "rate_limit", message: "You've run several scans recently. Please wait 10 minutes before scanning again." },
      { status: 429 }
    );
  }

  let body: { url?: string; tool?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid_request" }, { status: 400 });
  }

  const { url: rawUrl, tool } = body;
  if (!rawUrl || !tool) {
    return NextResponse.json({ error: "missing_params" }, { status: 400 });
  }

  const url = normalizeUrl(rawUrl);

  try {
    const parsed = new URL(url);
    if (!["http:", "https:"].includes(parsed.protocol)) throw new Error();
    const host = parsed.hostname;
    if (host === "localhost" || /^\d+\.\d+\.\d+\.\d+$/.test(host) || host.length < 4) {
      return NextResponse.json(
        { error: "invalid_url", message: "That doesn't look like a valid company website. Try entering it like: yourcompany.com" },
        { status: 400 }
      );
    }
  } catch {
    return NextResponse.json(
      { error: "invalid_url", message: "That doesn't look like a valid website URL. Try entering it like: yourcompany.com" },
      { status: 400 }
    );
  }

  // Extract social handles from raw HTML
  const rawHtml = await fetchRawHtml(url);
  const { linkedinSlug, instagramHandle } = extractSocialHandles(rawHtml);

  const cacheKey = `${tool}:${url}:${linkedinSlug ?? ""}:${instagramHandle ?? ""}`;
  const cached = getCached(cacheKey);
  if (cached) {
    return NextResponse.json({ result: cached, cached: true });
  }

  // Fetch website content + subpages and social search results in parallel
  const base = new URL(url).origin;

  const [websiteRaw, servicesRaw, aboutRaw, linkedinSearch, instagramSearch] = await Promise.all([
    fetchWithJina(url),
    fetchWithJina(`${base}/services`),
    fetchWithJina(`${base}/about`),
    linkedinSlug
      ? searchWithJina(`${linkedinSlug} site:linkedin.com/company`)
      : Promise.resolve(""),
    instagramHandle
      ? searchWithJina(`${instagramHandle} site:instagram.com`)
      : Promise.resolve(""),
  ]);

  const websiteContent = [websiteRaw, servicesRaw, aboutRaw].filter((t) => t.trim().length > 100).join("\n\n---\n\n");

  const socialSections: string[] = [];
  if (linkedinSearch.trim().length > 100) socialSections.push(`=== LINKEDIN (via Google index) ===\n${linkedinSearch.slice(0, 4000)}`);
  if (instagramSearch.trim().length > 100) socialSections.push(`=== INSTAGRAM (via Google index) ===\n${instagramSearch.slice(0, 2000)}`);

  const parts = [`=== COMPANY WEBSITE ===\n${websiteContent}`, ...socialSections];
  const fullContent = parts.join("\n\n").slice(0, 20000);

  const hasLinkedin = socialSections.some((s) => s.includes("LINKEDIN"));
  const hasInstagram = socialSections.some((s) => s.includes("INSTAGRAM"));

  if (fullContent.trim().length < 200) {
    return NextResponse.json(
      { error: "fetch_failed", message: "We weren't able to read enough of your website to run a full analysis. Try adding /about or /services to your URL." },
      { status: 422 }
    );
  }

  const systemPrompt = tool === "churn" ? CHURN_PROMPT : PIPELINE_PROMPT;

  try {
    const message = await client.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 1200,
      system: systemPrompt,
      messages: [{ role: "user", content: `Analyse this content:\n\n${fullContent}` }],
    });

    const raw = (message.content[0] as { type: string; text: string }).text.trim();
    const cleaned = raw.replace(/^```(?:json)?\n?/i, "").replace(/\n?```$/i, "").trim();

    let result: unknown;
    try {
      result = JSON.parse(cleaned);
    } catch {
      const retry = await client.messages.create({
        model: "claude-sonnet-4-6",
        max_tokens: 1200,
        system: systemPrompt + "\n\nCRITICAL: Return valid JSON only. No markdown. No explanation. No code fences.",
        messages: [{ role: "user", content: `Analyse this content:\n\n${fullContent}` }],
      });
      const retryRaw = (retry.content[0] as { type: string; text: string }).text.trim()
        .replace(/^```(?:json)?\n?/i, "").replace(/\n?```$/i, "").trim();
      result = JSON.parse(retryRaw);
    }

    setCache(cacheKey, result);
    return NextResponse.json({ result, sources: { website: true, linkedin: hasLinkedin, instagram: hasInstagram } });
  } catch {
    return NextResponse.json(
      { error: "analysis_failed", message: "We ran your scan but couldn't format the results correctly. Please try again." },
      { status: 500 }
    );
  }
}
