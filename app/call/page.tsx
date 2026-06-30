import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Book a Free Strategy Call",
  description: "A free 30-minute strategy call for B2B service businesses with 10–75 people. No pitch, no pressure — just a real conversation about whether and how automation can grow your business.",
  alternates: { canonical: "https://effetowers.com/call" },
  openGraph: { url: "https://effetowers.com/call" },
};

const BLACK  = "#080808";
const WHITE  = "#ffffff";
const GRAY   = "#f4f4f4";
const LAVEND = "#9B8FE0";
const HONEY  = "#E8C97A";
const MUTED  = "#737373";

const callSteps = [
  { time: "First 10 minutes", desc: "We listen. You walk us through your business, your current challenges, and what growth looks like for you right now. No interruptions, no agenda-pushing." },
  { time: "Next 10 minutes", desc: "We identify your highest-leverage opportunity — which of our three areas would move the needle most for your business right now, and why." },
  { time: "Final 10 minutes", desc: "We walk you through exactly what an engagement would look like — the deliverables, the timeline, the price, and the outcome we'd commit to. No hard sell. No pressure." },
];

export default function CallPage() {
  return (
    <div style={{ background: WHITE, paddingTop: 64 }}>

      <section className="sp" style={{ background: BLACK, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none", background: "radial-gradient(ellipse at 70% 50%, rgba(155,143,224,0.10) 0%, transparent 60%)" }} />
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, border: "0.5px solid rgba(255,255,255,0.12)", borderRadius: 100, padding: "6px 16px 6px 8px", marginBottom: 40 }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: HONEY }} />
            <span style={{ fontSize: 11, fontWeight: 600, color: "rgba(255,255,255,0.5)", letterSpacing: "0.06em", textTransform: "uppercase" }}>Free · 30 minutes · No pitch</span>
          </div>
          <h1 style={{ fontSize: "clamp(36px, 6vw, 72px)", fontWeight: 800, letterSpacing: "-0.045em", lineHeight: 1.0, color: WHITE, maxWidth: 760, marginBottom: 28 }}>Let's scope what's possible for your business.</h1>
          <p style={{ fontSize: "clamp(15px, 2vw, 18px)", color: "rgba(255,255,255,0.45)", lineHeight: 1.75, maxWidth: 580 }}>This 30-minute call is for B2B service businesses with 10–75 people who are serious about using automation to grow revenue, reduce operational waste, or retain more clients.</p>
        </div>
      </section>

      <section className="sp-s" style={{ background: WHITE }}>
        <div className="container">
          <div className="col-2gs">
            <div>
              <p style={{ fontSize: 11, fontWeight: 700, color: MUTED, letterSpacing: "0.08em", textTransform: "uppercase" as const, marginBottom: 20 }}>What to expect</p>
              <p style={{ fontSize: 16, color: MUTED, lineHeight: 1.85, marginBottom: 32 }}>We'll listen to your situation, identify your highest-leverage opportunity, and give you a clear recommendation — honestly. If we're not the right fit, we'll tell you.</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 2, marginBottom: 40 }}>
                {callSteps.map((step, i) => (
                  <div key={i} style={{ background: GRAY, borderRadius: i === 0 ? "12px 12px 0 0" : i === callSteps.length - 1 ? "0 0 12px 12px" : 0, padding: "28px 28px", borderBottom: i < callSteps.length - 1 ? "0.5px solid #e0e0e0" : "none" }}>
                    <p style={{ fontSize: 11, fontWeight: 700, color: HONEY, letterSpacing: "0.07em", textTransform: "uppercase" as const, marginBottom: 8 }}>{step.time}</p>
                    <p style={{ fontSize: 14, color: BLACK, lineHeight: 1.75 }}>{step.desc}</p>
                  </div>
                ))}
              </div>
              <div style={{ background: `${LAVEND}08`, border: `0.5px solid ${LAVEND}25`, borderRadius: 12, padding: "20px 24px" }}>
                <p style={{ fontSize: 15, color: MUTED, lineHeight: 1.7 }}>The call costs you 30 minutes. The clarity it gives you is worth considerably more — whether we work together or not.</p>
              </div>
            </div>

            <div>
              <p style={{ fontSize: 11, fontWeight: 700, color: MUTED, letterSpacing: "0.08em", textTransform: "uppercase" as const, marginBottom: 20 }}>Book your call</p>
              <div style={{ background: GRAY, borderRadius: 16, border: "0.5px solid #e0e0e0", padding: "48px 36px", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: 16, marginBottom: 20, minHeight: 320, justifyContent: "center" }}>
                <div style={{ width: 56, height: 56, borderRadius: 14, background: `${LAVEND}18`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ fontSize: 24 }}>📅</span>
                </div>
                <h3 style={{ fontSize: 20, fontWeight: 800, color: BLACK, letterSpacing: "-0.025em" }}>Book a Time</h3>
                <p style={{ fontSize: 14, color: MUTED, lineHeight: 1.7, maxWidth: 280 }}>30-minute slots available. Pick a time that works for you.</p>
                <a href="https://calendar.app.google/u1WtgUFEfTWVum8LA" target="_blank" rel="noopener noreferrer" style={{ background: LAVEND, color: WHITE, fontSize: 14, fontWeight: 700, padding: "13px 28px", borderRadius: 10, display: "inline-block" }}>Schedule a time →</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sp-s" style={{ background: GRAY, borderTop: "0.5px solid #e8e8e8" }}>
        <div className="container">
          <p style={{ fontSize: 11, fontWeight: 700, color: MUTED, letterSpacing: "0.08em", textTransform: "uppercase" as const, marginBottom: 32 }}>Before the call</p>
          <div className="col-3">
            {[
              { q: "What best describes your business?", options: "Marketing agency · Consulting firm · IT services · Staffing · Financial advisory · Other" },
              { q: "How many people are on your team?", options: "Under 10 · 10–25 · 26–50 · 51–75 · Over 75" },
              { q: "What's your biggest challenge right now?", options: "Getting more leads · Closing more deals · Reducing manual work · Retaining clients · All of the above" },
            ].map((item, i) => (
              <div key={i} style={{ background: WHITE, borderRadius: 14, padding: "28px 24px", border: "0.5px solid #e8e8e8" }}>
                <p style={{ fontSize: 11, fontWeight: 700, color: LAVEND, letterSpacing: "0.06em", textTransform: "uppercase" as const, marginBottom: 12 }}>Question {i + 1}</p>
                <p style={{ fontSize: 15, fontWeight: 700, color: BLACK, lineHeight: 1.4, marginBottom: 12 }}>{item.q}</p>
                <p style={{ fontSize: 13, color: MUTED, lineHeight: 1.65 }}>{item.options}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
