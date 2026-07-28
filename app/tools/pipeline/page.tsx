"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";

const BLACK  = "#080808";
const WHITE  = "#ffffff";
const GRAY   = "#f4f4f4";
const HONEY  = "#E8C97A";
const MUTED  = "#737373";

const SCAN_MESSAGES = [
  "Reading your website and service pages...",
  "Scanning social profiles...",
  "Analysing lead capture and conversion signals...",
  "Identifying pipeline gaps...",
  "Generating your Pipeline Gap Report...",
];

const CATEGORY_LABELS: Record<string, string> = {
  lead_capture: "Lead Capture",
  credibility: "Credibility",
  follow_up: "Follow-Up & Nurture",
};

type Gap = {
  number: number;
  category: string;
  title: string;
  finding: string;
  fix: string;
  severity: "high" | "medium";
};

type ScanResult = {
  company_name: string;
  industry_type: string;
  confidence: "high" | "medium" | "low";
  analysis_basis: string;
  gaps: Gap[];
  summary_statement: string;
};

type Sources = { website: boolean; linkedin: boolean; instagram: boolean };

type State =
  | { phase: "idle" }
  | { phase: "scanning"; messageIndex: number }
  | { phase: "result"; result: ScanResult; sources: Sources }
  | { phase: "error"; message: string };

function validateUrl(raw: string): string | null {
  const s = raw.trim();
  if (!s) return "Please enter your company website URL.";
  const withProto = /^https?:\/\//i.test(s) ? s : `https://${s}`;
  try {
    const parsed = new URL(withProto);
    const host = parsed.hostname;
    if (host.length < 4 || host === "localhost" || /^\d+\.\d+\.\d+\.\d+$/.test(host)) {
      return "That doesn't look like a valid company website.";
    }
    return null;
  } catch {
    return "That doesn't look like a valid website URL. Try: yourcompany.com";
  }
}

export default function PipelineProbePage() {
  const [url, setUrl] = useState("");
  const [urlError, setUrlError] = useState("");
  const [state, setState] = useState<State>({ phase: "idle" });
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, []);

  async function runScan() {
    const err = validateUrl(url);
    if (err) { setUrlError(err); return; }
    setUrlError("");

    setState({ phase: "scanning", messageIndex: 0 });

    let idx = 0;
    intervalRef.current = setInterval(() => {
      idx = Math.min(idx + 1, SCAN_MESSAGES.length - 1);
      setState({ phase: "scanning", messageIndex: idx });
    }, 3500);

    try {
      const res = await fetch("/api/scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url, tool: "pipeline" }),
      });
      if (intervalRef.current) clearInterval(intervalRef.current);

      const data = await res.json();

      if (!res.ok) {
        setState({ phase: "error", message: data.message ?? "Something went wrong. Please try again." });
        return;
      }

      setState({
        phase: "result",
        result: data.result as ScanResult,
        sources: data.sources as Sources ?? { website: true, linkedin: false, instagram: false },
      });
    } catch {
      if (intervalRef.current) clearInterval(intervalRef.current);
      setState({ phase: "error", message: "Our scanner is temporarily unavailable. Please try again in a few minutes." });
    }
  }

  function reset() {
    setState({ phase: "idle" });
    setUrl("");
    setUrlError("");
  }

  return (
    <div style={{ background: WHITE, paddingTop: 64 }}>

      {/* HERO */}
      <section className="sp" style={{ background: BLACK, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none", background: "radial-gradient(ellipse at 70% 50%, rgba(232,201,122,0.08) 0%, transparent 60%)" }} />
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
            <Link href="/tools" style={{ fontSize: 12, color: "rgba(255,255,255,0.3)", fontWeight: 500 }}>← Tools</Link>
            <span style={{ color: "rgba(255,255,255,0.15)", fontSize: 12 }}>/</span>
            <span style={{ fontSize: 12, color: "rgba(255,255,255,0.3)" }}>PipelineProbe</span>
          </div>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, border: "0.5px solid rgba(232,201,122,0.25)", borderRadius: 100, padding: "6px 16px 6px 8px", marginBottom: 32 }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: HONEY }} />
            <span style={{ fontSize: 11, fontWeight: 600, color: HONEY, letterSpacing: "0.06em", textTransform: "uppercase" }}>Revenue Generation · Free</span>
          </div>
          <h1 style={{ fontSize: "clamp(36px, 6vw, 72px)", fontWeight: 800, letterSpacing: "-0.045em", lineHeight: 1.0, color: WHITE, maxWidth: 760, marginBottom: 20 }}>
            PipelineProbe
          </h1>
          <p style={{ fontSize: "clamp(15px, 2vw, 18px)", color: "rgba(255,255,255,0.45)", lineHeight: 1.75, maxWidth: 580 }}>
            Enter your company URL. We scan your website, LinkedIn, and Instagram — and identify the 3 biggest gaps killing your sales pipeline, with a specific fix for each one.
          </p>
        </div>
      </section>

      {/* SCAN INPUT */}
      {state.phase === "idle" && (
        <section className="sp-s" style={{ background: GRAY, borderTop: "0.5px solid #e8e8e8" }}>
          <div className="container" style={{ maxWidth: 680 }}>
            <p style={{ fontSize: 11, fontWeight: 700, color: MUTED, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 24 }}>Scan your pipeline</p>
            <div style={{ background: WHITE, borderRadius: 16, border: "0.5px solid #e0e0e0", padding: "36px 36px" }}>
              <p style={{ fontSize: 15, color: BLACK, fontWeight: 600, marginBottom: 6 }}>Enter your company website URL</p>
              <p style={{ fontSize: 13, color: MUTED, marginBottom: 20 }}>We automatically scan your website and any social profiles we find linked on it.</p>
              <input
                type="text"
                value={url}
                onChange={(e) => { setUrl(e.target.value); setUrlError(""); }}
                onKeyDown={(e) => e.key === "Enter" && runScan()}
                placeholder="yourcompany.com"
                style={{ width: "100%", fontSize: 15, padding: "13px 18px", borderRadius: 10, border: urlError ? "1.5px solid #E57373" : "1px solid #d0d0d0", outline: "none", color: BLACK, background: GRAY, fontFamily: "inherit", boxSizing: "border-box", marginBottom: urlError ? 8 : 16 }}
              />
              {urlError && <p style={{ fontSize: 13, color: "#E57373", marginBottom: 12 }}>{urlError}</p>}
              <button
                onClick={runScan}
                style={{ width: "100%", background: HONEY, color: BLACK, fontSize: 14, fontWeight: 700, padding: "14px 24px", borderRadius: 10, border: "none", cursor: "pointer" }}
              >
                Scan my pipeline →
              </button>
              <p style={{ fontSize: 12, color: MUTED, marginTop: 12, textAlign: "center" }}>Takes ~20 seconds · No email required · No signup</p>
            </div>

            <div style={{ marginTop: 32, display: "flex", flexDirection: "column", gap: 12 }}>
              {[
                "Where your lead capture is breaking down before prospects even reach you",
                "What social proof and credibility signals you're missing that cost you conversions",
                "Where your follow-up architecture is failing — and what to do about each gap",
              ].map((d, i) => (
                <div key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                  <span style={{ color: HONEY, fontWeight: 700, fontSize: 14, flexShrink: 0 }}>→</span>
                  <p style={{ fontSize: 14, color: BLACK, lineHeight: 1.65 }}>{d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* SCANNING STATE */}
      {state.phase === "scanning" && (
        <section className="sp-s" style={{ background: GRAY, borderTop: "0.5px solid #e8e8e8" }}>
          <div className="container" style={{ maxWidth: 680 }}>
            <div style={{ background: WHITE, borderRadius: 16, border: "0.5px solid #e0e0e0", padding: "56px 36px", textAlign: "center" }}>
              <div style={{ display: "flex", justifyContent: "center", gap: 6, marginBottom: 32 }}>
                {[0, 1, 2].map((i) => (
                  <div key={i} style={{ width: 8, height: 8, borderRadius: "50%", background: HONEY, animation: `pulse 1.2s ease-in-out ${i * 0.2}s infinite` }} />
                ))}
              </div>
              <p style={{ fontSize: 16, fontWeight: 600, color: BLACK, marginBottom: 12 }}>Scanning your pipeline...</p>
              <p style={{ fontSize: 14, color: MUTED, lineHeight: 1.7 }}>{SCAN_MESSAGES[state.messageIndex]}</p>
            </div>
          </div>
        </section>
      )}

      {/* ERROR STATE */}
      {state.phase === "error" && (
        <section className="sp-s" style={{ background: GRAY, borderTop: "0.5px solid #e8e8e8" }}>
          <div className="container" style={{ maxWidth: 680 }}>
            <div style={{ background: WHITE, borderRadius: 16, border: "0.5px solid #e0e0e0", padding: "48px 36px", textAlign: "center" }}>
              <p style={{ fontSize: 15, color: BLACK, fontWeight: 600, marginBottom: 12 }}>Something went wrong</p>
              <p style={{ fontSize: 14, color: MUTED, marginBottom: 28, lineHeight: 1.7 }}>{state.message}</p>
              <button onClick={reset} style={{ background: BLACK, color: WHITE, fontSize: 14, fontWeight: 700, padding: "12px 24px", borderRadius: 10, border: "none", cursor: "pointer" }}>Try again</button>
            </div>
          </div>
        </section>
      )}

      {/* RESULT */}
      {state.phase === "result" && (
        <section className="sp-s" style={{ background: GRAY, borderTop: "0.5px solid #e8e8e8" }}>
          <div className="container" style={{ maxWidth: 760 }}>

            {/* Report header */}
            <div style={{ background: BLACK, borderRadius: 16, padding: "32px 36px", marginBottom: 24 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 16, marginBottom: 16 }}>
                <div>
                  <p style={{ fontSize: 11, fontWeight: 700, color: HONEY, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 6 }}>Pipeline Gap Report</p>
                  <h2 style={{ fontSize: "clamp(20px, 3vw, 28px)", fontWeight: 800, color: WHITE, letterSpacing: "-0.03em", marginBottom: 4 }}>{state.result.company_name}</h2>
                  <p style={{ fontSize: 13, color: "rgba(255,255,255,0.4)" }}>{state.result.industry_type}</p>
                </div>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 8 }}>
                  <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.05em", padding: "4px 10px", borderRadius: 6, textTransform: "uppercase", background: state.result.confidence === "high" ? "rgba(126,200,164,0.15)" : state.result.confidence === "medium" ? "rgba(232,201,122,0.15)" : "rgba(229,115,115,0.15)", color: state.result.confidence === "high" ? "#7EC8A4" : state.result.confidence === "medium" ? HONEY : "#E57373" }}>
                    {state.result.confidence} confidence
                  </span>
                  <button onClick={reset} style={{ fontSize: 12, color: "rgba(255,255,255,0.3)", background: "none", border: "none", cursor: "pointer", padding: 0 }}>← Scan another URL</button>
                </div>
              </div>
              <p style={{ fontSize: 12, color: "rgba(255,255,255,0.3)", fontStyle: "italic", marginBottom: 14 }}>{state.result.analysis_basis}</p>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                <span style={{ fontSize: 11, fontWeight: 600, color: "rgba(255,255,255,0.2)", marginRight: 4 }}>Analysed:</span>
                {state.sources.website && <span style={{ fontSize: 11, padding: "2px 10px", borderRadius: 20, background: "rgba(255,255,255,0.07)", color: "rgba(255,255,255,0.4)", fontWeight: 600 }}>Website</span>}
                {state.sources.linkedin && <span style={{ fontSize: 11, padding: "2px 10px", borderRadius: 20, background: "rgba(255,255,255,0.07)", color: "rgba(255,255,255,0.4)", fontWeight: 600 }}>LinkedIn</span>}
                {state.sources.instagram && <span style={{ fontSize: 11, padding: "2px 10px", borderRadius: 20, background: "rgba(255,255,255,0.07)", color: "rgba(255,255,255,0.4)", fontWeight: 600 }}>Instagram</span>}
              </div>
              {state.result.confidence === "low" && (
                <div style={{ marginTop: 16, background: "rgba(229,115,115,0.1)", border: "0.5px solid rgba(229,115,115,0.3)", borderRadius: 10, padding: "12px 16px" }}>
                  <p style={{ fontSize: 13, color: "#E57373" }}>Our analysis of your site was limited by the amount of publicly available content. A strategy call will give us a much fuller picture.</p>
                </div>
              )}
            </div>

            {/* Gap cards */}
            <div style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 24 }}>
              {state.result.gaps.map((gap) => (
                <div key={gap.number} style={{ background: WHITE, borderRadius: 14, border: "0.5px solid #e0e0e0", padding: "28px 32px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 10, marginBottom: 16 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div style={{ width: 28, height: 28, borderRadius: 8, background: `${HONEY}18`, border: `0.5px solid ${HONEY}40`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 800, color: HONEY, flexShrink: 0 }}>
                        {gap.number}
                      </div>
                      <span style={{ fontSize: 10, fontWeight: 700, color: MUTED, letterSpacing: "0.07em", textTransform: "uppercase" }}>{CATEGORY_LABELS[gap.category] ?? gap.category}</span>
                    </div>
                    <span style={{ fontSize: 10, fontWeight: 700, padding: "3px 9px", borderRadius: 5, background: gap.severity === "high" ? "rgba(229,115,115,0.1)" : "rgba(232,201,122,0.12)", color: gap.severity === "high" ? "#E57373" : "#C8952A", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                      {gap.severity} impact
                    </span>
                  </div>
                  <h3 style={{ fontSize: 18, fontWeight: 800, color: BLACK, letterSpacing: "-0.025em", marginBottom: 12 }}>{gap.title}</h3>
                  <p style={{ fontSize: 14, color: MUTED, lineHeight: 1.8, marginBottom: 20 }}>{gap.finding}</p>
                  <div style={{ background: GRAY, borderRadius: 10, padding: "16px 20px", borderLeft: `3px solid ${HONEY}` }}>
                    <p style={{ fontSize: 11, fontWeight: 700, color: HONEY, letterSpacing: "0.07em", textTransform: "uppercase", marginBottom: 6 }}>Recommended fix</p>
                    <p style={{ fontSize: 14, color: BLACK, lineHeight: 1.65 }}>{gap.fix}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div style={{ background: `${HONEY}10`, border: `0.5px solid ${HONEY}30`, borderRadius: 12, padding: "20px 28px", marginBottom: 24 }}>
              <p style={{ fontSize: 15, color: BLACK, lineHeight: 1.7, fontWeight: 500 }}>{state.result.summary_statement}</p>
            </div>

            {/* Ceiling + CTA */}
            <div style={{ background: BLACK, borderRadius: 16, padding: "36px 36px" }}>
              <p style={{ fontSize: 11, fontWeight: 700, color: "rgba(255,255,255,0.3)", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 16 }}>What's next</p>
              <p style={{ fontSize: 15, color: "rgba(255,255,255,0.55)", lineHeight: 1.8, marginBottom: 28 }}>
                This is what we found from your public presence. Your strategy call analyses your actual pipeline — CRM data, follow-up sequences, lead response times, and conversion rates at every stage. That's where we start building the revenue infrastructure your business deserves.
              </p>
              <Link href="/call" style={{ display: "inline-block", background: HONEY, color: BLACK, fontSize: 14, fontWeight: 700, padding: "13px 26px", borderRadius: 10 }}>
                Book a free strategy call to go deeper →
              </Link>
            </div>

          </div>
        </section>
      )}

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.3); }
        }
      `}</style>

    </div>
  );
}
