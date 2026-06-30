import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us",
  description: "Effe Towers was built to give growth-stage B2B service firms access to enterprise-grade automated systems — at a price that makes sense for their stage. Remote-first, outcome-defined, US-focused.",
  alternates: { canonical: "https://effetowers.com/about" },
  openGraph: { url: "https://effetowers.com/about" },
};

const BLACK  = "#080808";
const WHITE  = "#ffffff";
const GRAY   = "#f4f4f4";
const LAVEND = "#9B8FE0";
const HONEY  = "#E8C97A";
const MUTED  = "#737373";

const values = [
  { title: "Results before relationship", body: "We earn trust through delivery, not promises. Every engagement defines the outcome before the work begins — and we hold ourselves accountable to it.", accent: HONEY },
  { title: "Radical transparency", body: "Prices published. Timelines defined upfront. Outcomes stated in writing before any money changes hands. No surprises, no scope creep, no invoice you didn't see coming.", accent: LAVEND },
  { title: "Skin in the game", body: "We don't build systems and disappear. Every engagement includes an ongoing retainer so we stay invested in the performance of what we built. When you win, we win.", accent: "#7EC8A4" },
];

export default function AboutPage() {
  return (
    <div style={{ background: WHITE, paddingTop: 64 }}>

      <section className="sp" style={{ background: BLACK, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "-20%", right: "-5%", width: 700, height: 700, pointerEvents: "none", background: "radial-gradient(ellipse, rgba(155,143,224,0.08) 0%, transparent 65%)" }} />
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, border: "0.5px solid rgba(255,255,255,0.12)", borderRadius: 100, padding: "6px 16px 6px 8px", marginBottom: 40 }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: HONEY }} />
            <span style={{ fontSize: 11, fontWeight: 600, color: "rgba(255,255,255,0.5)", letterSpacing: "0.06em", textTransform: "uppercase" }}>About Effe Towers</span>
          </div>
          <h1 style={{ fontSize: "clamp(34px, 5.5vw, 68px)", fontWeight: 800, letterSpacing: "-0.045em", lineHeight: 1.0, color: WHITE, maxWidth: 820, marginBottom: 32 }}>We built Effe Towers to close a gap that has been costing growing businesses for years.</h1>
          <p style={{ fontSize: "clamp(15px, 2vw, 18px)", color: "rgba(255,255,255,0.45)", lineHeight: 1.75, maxWidth: 620 }}>Access to enterprise-grade automated systems that actually move revenue, cut operational drag, and keep clients engaged — at a price point that makes sense for your stage of growth.</p>
        </div>
      </section>

      <section className="sp-s" style={{ background: WHITE, borderBottom: "0.5px solid #e8e8e8" }}>
        <div className="container">
          <div className="col-1-2">
            <div>
              <p style={{ fontSize: 11, fontWeight: 700, color: MUTED, letterSpacing: "0.08em", textTransform: "uppercase" as const, marginBottom: 16 }}>Our Story</p>
              <div style={{ width: 32, height: 2, background: HONEY, borderRadius: 2 }} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <p style={{ fontSize: 17, color: BLACK, lineHeight: 1.85 }}>Enterprise companies have had automated revenue and operations systems for years. Their leads get followed up within minutes. Their ops run on automated workflows. Their clients are retained through structured, systematic communication. The technology exists. The results are proven. But for most B2B service businesses — firms doing $500K to $5M, with 10 to 75 people — accessing it has meant either a seven-figure tech budget or months of painful, fragmented DIY.</p>
              <p style={{ fontSize: 17, color: BLACK, lineHeight: 1.85 }}>We built Effe Towers to change that. We work exclusively with growth-stage B2B service firms and deploy the same quality of automation infrastructure that was previously only accessible to their much larger competitors. Every engagement is built around a specific, measurable outcome — defined before we start, tracked throughout, and not complete until it's achieved.</p>
              <p style={{ fontSize: 17, color: BLACK, lineHeight: 1.85 }}>We're a remote-first firm working with clients across the US — and we believe the best measure of a partner is the result they deliver, not where they sit.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="sp-s" style={{ background: GRAY, borderBottom: "0.5px solid #e8e8e8" }}>
        <div className="container">
          <p style={{ fontSize: 11, fontWeight: 700, color: MUTED, letterSpacing: "0.08em", textTransform: "uppercase" as const, marginBottom: 48 }}>What we stand for</p>
          <div className="col-3">
            {values.map((v, i) => (
              <div key={i} style={{ background: WHITE, borderRadius: 16, padding: "36px 32px", border: "0.5px solid #e8e8e8" }}>
                <div style={{ width: 32, height: 3, background: v.accent, borderRadius: 2, marginBottom: 24 }} />
                <h3 style={{ fontSize: 20, fontWeight: 800, color: BLACK, letterSpacing: "-0.03em", lineHeight: 1.2, marginBottom: 16 }}>{v.title}</h3>
                <p style={{ fontSize: 14, color: MUTED, lineHeight: 1.8 }}>{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sp" style={{ background: BLACK, textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none", background: "radial-gradient(ellipse at 50% 0%, rgba(155,143,224,0.14) 0%, transparent 60%)" }} />
        <div style={{ maxWidth: 640, margin: "0 auto", position: "relative", zIndex: 1 }}>
          <h2 style={{ fontSize: "clamp(28px, 5vw, 60px)", fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1.0, color: WHITE, marginBottom: 20 }}>If this sounds like the firm you want in your corner — let's talk.</h2>
          <p style={{ fontSize: 17, color: "rgba(255,255,255,0.4)", lineHeight: 1.75, marginBottom: 40 }}>A free 30-minute strategy call. No pitch, no pressure. Just a real conversation about whether and how we can help.</p>
          <Link href="/call" style={{ background: LAVEND, color: WHITE, fontSize: 15, fontWeight: 700, padding: "15px 32px", borderRadius: 10 }}>Book a strategy call →</Link>
        </div>
      </section>

    </div>
  );
}
