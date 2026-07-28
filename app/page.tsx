import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Automated Systems for B2B Service Businesses",
  description: "Effe Towers builds automated systems that grow revenue, cut operational waste, and keep your best clients. Built for B2B service businesses with 10–75 people who are ready to scale.",
  alternates: { canonical: "https://effetowers.com" },
  openGraph: { url: "https://effetowers.com" },
};

const BLACK  = "#080808";
const WHITE  = "#ffffff";
const GRAY   = "#f4f4f4";
const LAVEND = "#9B8FE0";
const HONEY  = "#E8C97A";
const MUTED  = "#737373";

export default function Home() {
  return (
    <div>

      {/* HERO */}
      <section style={{ background: BLACK, minHeight: "100vh", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", bottom: "-10%", right: "10%", width: 800, height: 600, pointerEvents: "none", background: "radial-gradient(ellipse, rgba(155,143,224,0.12) 0%, transparent 65%)" }} />
        <div className="container sp" style={{ position: "relative", zIndex: 1, paddingTop: "clamp(100px, 15vw, 140px)" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, border: "0.5px solid rgba(255,255,255,0.12)", borderRadius: 100, padding: "6px 16px 6px 8px", marginBottom: 48 }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: HONEY }} />
            <span style={{ fontSize: 11, fontWeight: 600, color: "rgba(255,255,255,0.5)", letterSpacing: "0.06em", textTransform: "uppercase" }}>Automated Systems for B2B Service Businesses</span>
          </div>
          <h1 style={{ fontSize: "clamp(44px, 8vw, 96px)", fontWeight: 800, letterSpacing: "-0.045em", lineHeight: 1.0, color: WHITE, maxWidth: 900, marginBottom: 36 }}>
            More clients.<br />Leaner operations.<br /><span style={{ color: HONEY }}>Customers that stay.</span>
          </h1>
          <p style={{ fontSize: "clamp(15px, 2vw, 18px)", color: "rgba(255,255,255,0.45)", lineHeight: 1.75, maxWidth: 560, marginBottom: 48 }}>
            We build automated systems that grow revenue, cut operational waste, and keep your best clients — built for B2B service businesses with 10–75 people who are ready to scale.
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Link href="/call" style={{ background: LAVEND, color: WHITE, fontSize: 15, fontWeight: 700, padding: "14px 28px", borderRadius: 10 }}>Book a free strategy call →</Link>
            <a href="#how-it-works" style={{ background: "transparent", border: "0.5px solid rgba(255,255,255,0.15)", color: "rgba(255,255,255,0.6)", fontSize: 15, fontWeight: 500, padding: "14px 28px", borderRadius: 10 }}>See how it works ↓</a>
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <div style={{ background: "#0f0f0f", borderTop: "0.5px solid rgba(255,255,255,0.06)", borderBottom: "0.5px solid rgba(255,255,255,0.06)", padding: "20px 24px" }}>
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
          {["Enterprise-grade automated systems", "Built for B2B service businesses", "Priced for your growth stage"].map((item, i, arr) => (
            <span key={i} style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontSize: 13, fontWeight: 500, color: "rgba(255,255,255,0.4)", whiteSpace: "nowrap" }}>{item}</span>
              {i < arr.length - 1 && <span style={{ color: "rgba(255,255,255,0.15)", fontSize: 16 }}>·</span>}
            </span>
          ))}
        </div>
      </div>

      {/* PROBLEM */}
      <section className="sp" style={{ background: WHITE }}>
        <div className="container">
          <p style={{ fontSize: 13, fontWeight: 600, color: MUTED, letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 64 }}>Sound familiar?</p>
          <div className="col-3">
            {[
              { num: "01", headline: "Qualified leads come in — and never hear back.", body: "Your pipeline is not empty. It is leaking. Leads arrive, get a first call, and then disappear into a CRM nobody updates.", accent: HONEY },
              { num: "02", headline: "Your team is talented. Half their week goes to work a computer should be doing.", body: "Proposals written manually. Clients onboarded by hand. Reports compiled every Friday. Your best people doing your lowest-value work.", accent: LAVEND },
              { num: "03", headline: "Clients leave. You find out in a direction email.", body: "No early warning. No retention system. No proactive communication. By the time you know there is a problem, the relationship is already over.", accent: "#7EC8A4" },
            ].map((p, i) => (
              <div key={i} style={{ background: GRAY, border: "0.5px solid #e8e8e8", padding: "48px 36px", borderRadius: 12, display: "flex", flexDirection: "column", gap: 20 }}>
                <div style={{ width: 40, height: 2, background: p.accent, borderRadius: 2 }} />
                <span style={{ fontSize: 11, fontWeight: 700, color: "#c0c0c0", letterSpacing: "0.06em" }}>{p.num}</span>
                <h3 style={{ fontSize: 22, fontWeight: 800, color: BLACK, letterSpacing: "-0.03em", lineHeight: 1.2, flex: 1 }}>{p.headline}</h3>
                <p style={{ fontSize: 14, color: MUTED, lineHeight: 1.75 }}>{p.body}</p>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 48, padding: "32px 36px", background: `${LAVEND}08`, border: `0.5px solid ${LAVEND}25`, borderRadius: 12 }}>
            <p style={{ fontSize: "clamp(16px, 2vw, 20px)", fontWeight: 700, color: BLACK, letterSpacing: "-0.025em", lineHeight: 1.4 }}>
              These are not people problems. They are systems problems.<br /><span style={{ color: LAVEND }}>And systems problems have systems solutions.</span>
            </p>
          </div>
        </div>
      </section>

      {/* FREE TOOL */}
      <section className="sp" style={{ background: GRAY, borderTop: "0.5px solid #e8e8e8" }}>
        <div className="container">
          <div className="col-2g">
            <div>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 8, border: "0.5px solid rgba(0,0,0,0.1)", borderRadius: 100, padding: "6px 16px 6px 8px", marginBottom: 28 }}>
                <div style={{ width: 6, height: 6, borderRadius: "50%", background: HONEY }} />
                <span style={{ fontSize: 11, fontWeight: 600, color: MUTED, letterSpacing: "0.06em", textTransform: "uppercase" }}>Free tool · No email required</span>
              </div>
              <h2 style={{ fontSize: "clamp(28px, 5vw, 52px)", fontWeight: 800, letterSpacing: "-0.04em", color: BLACK, lineHeight: 1.05, marginBottom: 20 }}>Where are you losing money without realizing it?</h2>
              <p style={{ fontSize: 16, color: MUTED, lineHeight: 1.8, marginBottom: 32, maxWidth: 480 }}>
                Answer a few quick questions about your pipeline, operations, and client retention. We calculate exactly where the leak is — and put a number on it.
              </p>
              <Link href="/tools/leak" style={{ display: "inline-block", background: HONEY, color: BLACK, fontSize: 14, fontWeight: 700, padding: "13px 26px", borderRadius: 10 }}>Find my revenue leak — it&apos;s free →</Link>
            </div>
            <div style={{ background: BLACK, borderRadius: 16, padding: "36px 32px" }}>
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
              <p style={{ fontSize: 12, color: "rgba(255,255,255,0.2)", marginTop: 16 }}>Takes ~90 seconds. Calculated from your own numbers.</p>
            </div>
          </div>
        </div>
      </section>

      {/* THREE PILLARS */}
      <section className="sp" style={{ background: "#080808" }}>
        <div className="container">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 60, flexWrap: "wrap", gap: 24 }}>
            <div>
              <p style={{ fontSize: 11, fontWeight: 700, color: "rgba(255,255,255,0.25)", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 14 }}>Three outcomes. One firm.</p>
              <h2 style={{ fontSize: "clamp(28px, 5vw, 58px)", fontWeight: 800, letterSpacing: "-0.04em", color: WHITE, lineHeight: 1.05, maxWidth: 520 }}>The automated systems that grow your business.</h2>
            </div>
            <Link href="/services" style={{ fontSize: 13, fontWeight: 600, color: "rgba(255,255,255,0.4)", border: "0.5px solid rgba(255,255,255,0.1)", padding: "11px 22px", borderRadius: 8 }}>See all services →</Link>
          </div>
          <div className="col-3">
            {[
              { gradient: "linear-gradient(160deg, #13102a 0%, #1e1a3d 100%)", accent: HONEY, tag: "Revenue Generation", headline: "Grow revenue", oneliner: "Close more deals, faster.", desc: "We build automated systems that qualify leads, follow up automatically, and keep your pipeline moving." },
              { gradient: "linear-gradient(160deg, #181328 0%, #241d42 100%)", accent: LAVEND, tag: "Operational Efficiency", headline: "Run leaner", oneliner: "Get 10+ hours back per week.", desc: "We map your highest-cost manual workflows and build automations that eliminate them." },
              { gradient: "linear-gradient(160deg, #0d1a14 0%, #142b1f 100%)", accent: "#7EC8A4", tag: "Customer Experience", headline: "Keep customers", oneliner: "Keep the clients you win.", desc: "We build automated retention systems so your best clients stay, grow, and refer." },
            ].map((c, i) => (
              <div key={i} style={{ background: c.gradient, borderRadius: 16, padding: "40px 32px 32px", border: "0.5px solid rgba(255,255,255,0.06)", display: "flex", flexDirection: "column", minHeight: 380 }}>
                <div style={{ display: "inline-flex", alignItems: "center", background: "rgba(255,255,255,0.06)", border: "0.5px solid rgba(255,255,255,0.1)", borderRadius: 6, padding: "4px 10px", fontSize: 10, fontWeight: 700, color: c.accent, letterSpacing: "0.05em", textTransform: "uppercase", width: "fit-content", marginBottom: "auto" }}>{c.tag}</div>
                <div style={{ marginTop: 48 }}>
                  <div style={{ width: 32, height: 2, background: c.accent, borderRadius: 2, marginBottom: 20 }} />
                  <h3 style={{ fontSize: 28, fontWeight: 800, color: WHITE, letterSpacing: "-0.04em", lineHeight: 1.05, marginBottom: 12 }}>{c.headline}</h3>
                  <p style={{ fontSize: 14, fontWeight: 600, color: c.accent, marginBottom: 14 }}>{c.oneliner}</p>
                  <p style={{ fontSize: 13, color: "rgba(255,255,255,0.38)", lineHeight: 1.75, marginBottom: 24 }}>{c.desc}</p>
                  <Link href="/services" style={{ fontSize: 13, fontWeight: 700, color: c.accent }}>See how it works →</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="sp" style={{ background: GRAY }}>
        <div className="container">
          <div style={{ marginBottom: 64 }}>
            <p style={{ fontSize: 11, fontWeight: 700, color: MUTED, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 16 }}>How it works</p>
            <h2 style={{ fontSize: "clamp(28px, 5vw, 58px)", fontWeight: 800, letterSpacing: "-0.04em", color: BLACK, lineHeight: 1.05 }}>From strategy call to real results<br />in four steps.</h2>
          </div>
          <div className="col-4">
            {[
              { num: "01", step: "Book a strategy call", desc: "A free 30-minute call to identify your highest-leverage opportunity.", accent: HONEY },
              { num: "02", step: "We scope your system", desc: "We define the exact solution, outcome, and timeline for your business.", accent: LAVEND },
              { num: "03", step: "We build your system", desc: "Deployed in 3–7 weeks, integrated into the tools your team already uses.", accent: "#7EC8A4" },
              { num: "04", step: "Your business grows", desc: "More revenue, less wasted time, stronger client retention. Within 90 days.", accent: "#A8C8E8" },
            ].map((s, i) => (
              <div key={i} style={{ background: WHITE, border: "0.5px solid #e8e8e8", borderRadius: 12, padding: "36px 28px" }}>
                <div style={{ width: 36, height: 36, borderRadius: 9, background: `${s.accent}18`, border: `0.5px solid ${s.accent}40`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 800, color: s.accent, marginBottom: 32 }}>{s.num}</div>
                <div style={{ width: 32, height: 2, background: s.accent, borderRadius: 2, marginBottom: 20 }} />
                <h3 style={{ fontSize: 17, fontWeight: 800, color: BLACK, letterSpacing: "-0.025em", marginBottom: 12, lineHeight: 1.3 }}>{s.step}</h3>
                <p style={{ fontSize: 13, color: MUTED, lineHeight: 1.75 }}>{s.desc}</p>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 48, display: "flex", justifyContent: "center" }}>
            <Link href="/call" style={{ background: LAVEND, color: WHITE, fontSize: 15, fontWeight: 700, padding: "14px 30px", borderRadius: 10 }}>Book a free strategy call →</Link>
          </div>
        </div>
      </section>

      {/* PROOF */}
      <section className="sp" style={{ background: WHITE }}>
        <div className="container">
          <div className="col-2g">
            <div>
              <p style={{ fontSize: 11, fontWeight: 700, color: MUTED, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 16 }}>Proof</p>
              <h2 style={{ fontSize: "clamp(26px, 4vw, 52px)", fontWeight: 800, letterSpacing: "-0.04em", color: BLACK, lineHeight: 1.05, marginBottom: 24 }}>Built to deliver outcomes.<br />Not promises.</h2>
              <p style={{ fontSize: 16, color: MUTED, lineHeight: 1.8, marginBottom: 36 }}>Every engagement begins with a defined outcome, a clear timeline, and a delivery commitment.</p>
              <Link href="/call" style={{ display: "inline-block", background: BLACK, color: WHITE, fontSize: 14, fontWeight: 700, padding: "13px 26px", borderRadius: 10 }}>Book a free strategy call →</Link>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {[
                { val: "3–7 wks", label: "Average build time", accent: HONEY },
                { val: "90 days", label: "To measurable results", accent: LAVEND },
                { val: "10–75", label: "Team size we serve", accent: "#7EC8A4" },
                { val: "100%", label: "Outcome-defined contracts", accent: "#A8C8E8" },
              ].map((s, i) => (
                <div key={i} style={{ background: GRAY, borderRadius: 14, padding: "24px 22px", border: "0.5px solid #e8e8e8" }}>
                  <p style={{ fontSize: 34, fontWeight: 800, color: BLACK, letterSpacing: "-0.04em", lineHeight: 1, marginBottom: 8 }}>{s.val}</p>
                  <p style={{ fontSize: 12, color: MUTED, fontWeight: 500 }}>{s.label}</p>
                  <div style={{ width: 24, height: 2, background: s.accent, borderRadius: 2, marginTop: 14 }} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="sp" style={{ background: BLACK, textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none", background: "radial-gradient(ellipse at 50% 0%, rgba(155,143,224,0.14) 0%, transparent 60%)" }} />
        <div style={{ maxWidth: 680, margin: "0 auto", position: "relative", zIndex: 1 }}>
          <h2 style={{ fontSize: "clamp(32px, 7vw, 80px)", fontWeight: 800, letterSpacing: "-0.045em", lineHeight: 1.0, color: WHITE, marginBottom: 24 }}>Ready to see what your business is capable of?</h2>
          <p style={{ fontSize: 17, color: "rgba(255,255,255,0.4)", lineHeight: 1.75, marginBottom: 48 }}>A free 30-minute strategy call. We scope exactly what automation could do for your business — no pitch, no pressure.</p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/call" style={{ background: LAVEND, color: WHITE, fontSize: 15, fontWeight: 700, padding: "15px 32px", borderRadius: 10 }}>Book a free strategy call →</Link>
            <Link href="/services" style={{ background: "transparent", border: "0.5px solid rgba(255,255,255,0.15)", color: "rgba(255,255,255,0.6)", fontSize: 15, fontWeight: 600, padding: "15px 28px", borderRadius: 10 }}>See our services</Link>
          </div>
        </div>
      </section>

    </div>
  );
}
