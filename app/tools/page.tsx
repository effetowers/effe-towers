"use client";
import Link from "next/link";

const BLACK  = "#080808";
const WHITE  = "#ffffff";
const GRAY   = "#f4f4f4";
const LAVEND = "#9B8FE0";
const HONEY  = "#E8C97A";
const MUTED  = "#737373";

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
          <p style={{ fontSize: "clamp(15px, 2vw, 18px)", color: "rgba(255,255,255,0.45)", lineHeight: 1.75, maxWidth: 600, marginBottom: 20 }}>A free diagnostic built specifically for B2B service businesses. Answer a few quick questions and get a calculated, personalised report in under two minutes.</p>
          <p style={{ fontSize: 14, color: "rgba(255,255,255,0.3)", lineHeight: 1.7, maxWidth: 600, fontStyle: "italic" }}>This tool is based on your own numbers. Your strategy call goes 10x deeper into your actual pipeline, systems, and data.</p>
        </div>
      </section>

      <section className="sp-s" style={{ background: WHITE, borderTop: "0.5px solid #e8e8e8" }}>
        <div className="container">
          <div className="col-2gs">
            <div>
              <span style={{ display: "inline-block", fontSize: 10, fontWeight: 700, color: HONEY, background: `${HONEY}22`, border: `0.5px solid ${HONEY}40`, borderRadius: 6, padding: "4px 10px", letterSpacing: "0.05em", textTransform: "uppercase" as const, marginBottom: 20 }}>Revenue Generation</span>
              <h2 style={{ fontSize: "clamp(22px, 3vw, 38px)", fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1.1, color: BLACK, marginBottom: 16 }}>Revenue Leak Finder</h2>
              <p style={{ fontSize: 15, color: MUTED, lineHeight: 1.8, marginBottom: 32 }}>Ten quick questions about your pipeline, operations, and client retention. We calculate exactly where you&apos;re losing money each month — and which one thing is costing you the most.</p>
              <p style={{ fontSize: 11, fontWeight: 700, color: MUTED, letterSpacing: "0.07em", textTransform: "uppercase" as const, marginBottom: 16 }}>What you will discover:</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 40 }}>
                {[
                  "Whether your biggest leak is lead conversion, pricing, customer experience, marketing spend, or positioning",
                  "A calculated dollar figure for what that leak is costing you every month",
                  "The 3-5 highest-impact fixes, ranked by dollar impact across your whole business",
                ].map((d, j) => (
                  <div key={j} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                    <span style={{ color: HONEY, fontWeight: 700, fontSize: 14, flexShrink: 0, marginTop: 1 }}>→</span>
                    <p style={{ fontSize: 14, color: BLACK, lineHeight: 1.65 }}>{d}</p>
                  </div>
                ))}
              </div>
              <Link href="/tools/leak" style={{ display: "inline-block", background: HONEY, color: BLACK, fontSize: 14, fontWeight: 700, padding: "13px 24px", borderRadius: 10 }}>Find my revenue leak — it&apos;s free →</Link>
            </div>
            <div>
              <div style={{ background: BLACK, borderRadius: 16, padding: "36px 32px", marginBottom: 20 }}>
                <p style={{ fontSize: 13, fontWeight: 600, color: "rgba(255,255,255,0.4)", marginBottom: 20 }}>Three modules, one report</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {[
                    { label: "Revenue pipeline", accent: HONEY },
                    { label: "Operations", accent: LAVEND },
                    { label: "Retention", accent: "#7EC8A4" },
                  ].map((m) => (
                    <div key={m.label} style={{ display: "flex", alignItems: "center", gap: 10, background: "rgba(255,255,255,0.06)", border: "0.5px solid rgba(255,255,255,0.12)", borderRadius: 10, padding: "12px 16px" }}>
                      <div style={{ width: 8, height: 8, borderRadius: "50%", background: m.accent }} />
                      <span style={{ fontSize: 13, color: "rgba(255,255,255,0.7)", fontWeight: 600 }}>{m.label}</span>
                    </div>
                  ))}
                </div>
                <p style={{ fontSize: 12, color: "rgba(255,255,255,0.2)", marginTop: 16 }}>Takes ~90 seconds. No email required.</p>
              </div>
              <div style={{ background: GRAY, borderRadius: 14, padding: "28px 28px", border: "0.5px solid #e8e8e8" }}>
                <p style={{ fontSize: 14, color: MUTED, lineHeight: 1.75, marginBottom: 20 }}>This is based on your own estimates and public presence. Your strategy call goes into your actual CRM data, financials, and systems to build a real action plan.</p>
                <Link href="/call" style={{ fontSize: 13, fontWeight: 700, color: BLACK }}>Book a free strategy call to go deeper →</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sp" style={{ background: BLACK, textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none", background: "radial-gradient(ellipse at 50% 0%, rgba(155,143,224,0.14) 0%, transparent 60%)" }} />
        <div style={{ maxWidth: 640, margin: "0 auto", position: "relative", zIndex: 1 }}>
          <h2 style={{ fontSize: "clamp(28px, 5vw, 60px)", fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1.0, color: WHITE, marginBottom: 20 }}>Ready to act on what you found?</h2>
          <p style={{ fontSize: 17, color: "rgba(255,255,255,0.4)", lineHeight: 1.75, marginBottom: 40 }}>Book a free 30-minute strategy call. We will take everything the diagnostic surfaced and show you exactly how we would address it.</p>
          <Link href="/call" style={{ background: LAVEND, color: WHITE, fontSize: 15, fontWeight: 700, padding: "15px 32px", borderRadius: 10 }}>Book a free strategy call →</Link>
        </div>
      </section>

    </div>
  );
}
