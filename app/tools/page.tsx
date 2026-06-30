"use client";
import Link from "next/link";

const BLACK  = "#080808";
const WHITE  = "#ffffff";
const GRAY   = "#f4f4f4";
const LAVEND = "#9B8FE0";
const HONEY  = "#E8C97A";
const MUTED  = "#737373";

const tools = [
  { id: "pipeline", tag: "Revenue Generation", tagColor: HONEY, name: "PipelineProbe", desc: "We scan your company's public digital footprint and identify the 3 biggest gaps killing your sales pipeline — with a specific, AI-generated fix for each one.", discovers: ["Where your lead capture is breaking down before prospects even reach you", "What social proof and credibility signals you're missing that cost you conversions", "Where your follow-up architecture is failing — and what to do about each gap"], cta: "Scan my pipeline — it's free →", ceiling: "This is what we found from your public presence. Your strategy call analyses your actual pipeline — CRM data, follow-up sequences, lead response times, and conversion rates.", ceilCta: "Book a free strategy call to go deeper →" },
  { id: "automation", tag: "Operational Efficiency", tagColor: LAVEND, name: "Process Automation Opportunity Scanner", desc: "We analyse your business model and identify 3–5 workflows that AI could be running right now — tailored to your actual service model, not generic advice.", discovers: ["Which manual tasks in your business are costing the most time and money", "Where AI automation would have the fastest payback for a firm like yours", "What your business could look like with those hours reclaimed every single week"], cta: "Find my automations — it's free →", ceiling: "This analysis is based on your service model as described publicly. Your strategy call maps these automations to your actual tools and team structure.", ceilCta: "Book a free strategy call to scope your automations →" },
  { id: "churn", tag: "Customer Experience", tagColor: "#7EC8A4", name: "Churn Risk Signal Scanner", desc: "We analyse your client-facing presence for the 5 signals that typically precede client churn — and identify the single highest-impact fix you could make right now.", discovers: ["How your onboarding clarity compares to firms with consistently low churn", "Whether your communication signals are creating retention risk without you knowing", "The one change that would protect the most client revenue — starting this week"], cta: "Check my churn risk — it's free →", ceiling: "This is what your public presence signals to potential clients. Your strategy call goes into your actual retention data: client tenure, churn rate, and communication patterns.", ceilCta: "Book a free strategy call to protect your revenue →" },
];

export default function ToolsPage() {
  return (
    <div style={{ background: WHITE, paddingTop: 64 }}>

      <section className="sp" style={{ background: BLACK }}>
        <div className="container">
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, border: "0.5px solid rgba(255,255,255,0.12)", borderRadius: 100, padding: "6px 16px 6px 8px", marginBottom: 40 }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: HONEY }} />
            <span style={{ fontSize: 11, fontWeight: 600, color: "rgba(255,255,255,0.5)", letterSpacing: "0.06em", textTransform: "uppercase" }}>Free · No email · No signup · No catch</span>
          </div>
          <h1 style={{ fontSize: "clamp(36px, 6vw, 72px)", fontWeight: 800, letterSpacing: "-0.045em", lineHeight: 1.0, color: WHITE, maxWidth: 780, marginBottom: 28 }}>See your biggest business problem clearly. For free.</h1>
          <p style={{ fontSize: "clamp(15px, 2vw, 18px)", color: "rgba(255,255,255,0.45)", lineHeight: 1.75, maxWidth: 600, marginBottom: 20 }}>Three AI scanners built specifically for B2B service businesses. Enter your company URL and get a personalised, specific report in 20 seconds.</p>
          <p style={{ fontSize: 14, color: "rgba(255,255,255,0.3)", lineHeight: 1.7, maxWidth: 600, fontStyle: "italic" }}>These tools analyse your public digital presence. Your strategy call goes 10x deeper into your actual pipeline, systems, and data.</p>
        </div>
      </section>

      {tools.map((tool, i) => (
        <section key={tool.id} className="sp-s" style={{ background: i % 2 === 0 ? WHITE : GRAY, borderTop: "0.5px solid #e8e8e8" }}>
          <div className="container">
            <div className="col-2gs">
              <div>
                <span style={{ display: "inline-block", fontSize: 10, fontWeight: 700, color: tool.tagColor, background: `${tool.tagColor}22`, border: `0.5px solid ${tool.tagColor}40`, borderRadius: 6, padding: "4px 10px", letterSpacing: "0.05em", textTransform: "uppercase" as const, marginBottom: 20 }}>{tool.tag}</span>
                <h2 style={{ fontSize: "clamp(22px, 3vw, 38px)", fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1.1, color: BLACK, marginBottom: 16 }}>{tool.name}</h2>
                <p style={{ fontSize: 15, color: MUTED, lineHeight: 1.8, marginBottom: 32 }}>{tool.desc}</p>
                <p style={{ fontSize: 11, fontWeight: 700, color: MUTED, letterSpacing: "0.07em", textTransform: "uppercase" as const, marginBottom: 16 }}>What you will discover:</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 40 }}>
                  {tool.discovers.map((d, j) => (
                    <div key={j} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                      <span style={{ color: tool.tagColor, fontWeight: 700, fontSize: 14, flexShrink: 0, marginTop: 1 }}>→</span>
                      <p style={{ fontSize: 14, color: BLACK, lineHeight: 1.65 }}>{d}</p>
                    </div>
                  ))}
                </div>
                <Link href="#" style={{ display: "inline-block", background: tool.tagColor, color: tool.tagColor === HONEY ? BLACK : WHITE, fontSize: 14, fontWeight: 700, padding: "13px 24px", borderRadius: 10 }}>{tool.cta}</Link>
              </div>
              <div>
                <div style={{ background: BLACK, borderRadius: 16, padding: "36px 32px", marginBottom: 20 }}>
                  <p style={{ fontSize: 13, fontWeight: 600, color: "rgba(255,255,255,0.4)", marginBottom: 16 }}>Enter your company URL — e.g. yourcompany.com</p>
                  <div style={{ display: "flex", gap: 8, background: "rgba(255,255,255,0.06)", border: "0.5px solid rgba(255,255,255,0.12)", borderRadius: 10, padding: "4px 4px 4px 16px", alignItems: "center" }}>
                    <span style={{ fontSize: 14, color: "rgba(255,255,255,0.2)", flex: 1 }}>yourcompany.com</span>
                    <button style={{ background: tool.tagColor, color: tool.tagColor === HONEY ? BLACK : WHITE, fontSize: 13, fontWeight: 700, padding: "10px 18px", borderRadius: 8, border: "none", cursor: "pointer", flexShrink: 0 }}>Scan →</button>
                  </div>
                  <p style={{ fontSize: 12, color: "rgba(255,255,255,0.2)", marginTop: 12 }}>Takes ~20 seconds. No email required.</p>
                </div>
                <div style={{ background: i % 2 === 0 ? GRAY : WHITE, borderRadius: 14, padding: "28px 28px", border: "0.5px solid #e8e8e8" }}>
                  <p style={{ fontSize: 14, color: MUTED, lineHeight: 1.75, marginBottom: 20 }}>{tool.ceiling}</p>
                  <Link href="/call" style={{ fontSize: 13, fontWeight: 700, color: BLACK }}>{tool.ceilCta}</Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      <section className="sp" style={{ background: BLACK, textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none", background: "radial-gradient(ellipse at 50% 0%, rgba(155,143,224,0.14) 0%, transparent 60%)" }} />
        <div style={{ maxWidth: 640, margin: "0 auto", position: "relative", zIndex: 1 }}>
          <h2 style={{ fontSize: "clamp(28px, 5vw, 60px)", fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1.0, color: WHITE, marginBottom: 20 }}>Tried all three? Ready to act on what you found?</h2>
          <p style={{ fontSize: 17, color: "rgba(255,255,255,0.4)", lineHeight: 1.75, marginBottom: 40 }}>Book a free 30-minute strategy call. We will take everything the scanners surfaced and show you exactly how we would address it.</p>
          <Link href="/call" style={{ background: LAVEND, color: WHITE, fontSize: 15, fontWeight: 700, padding: "15px 32px", borderRadius: 10 }}>Book a free strategy call →</Link>
        </div>
      </section>

    </div>
  );
}
