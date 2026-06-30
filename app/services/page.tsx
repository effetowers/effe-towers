import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Services & Pricing",
  description: "automated systems for revenue generation, operational efficiency, and client retention. Fixed-price packages for B2B service businesses with 10–75 people. Outcomes defined before we start.",
  alternates: { canonical: "https://effetowers.com/services" },
  openGraph: { url: "https://effetowers.com/services" },
};

const BLACK  = "#080808";
const WHITE  = "#ffffff";
const GRAY   = "#f4f4f4";
const LAVEND = "#9B8FE0";
const HONEY  = "#E8C97A";
const GREEN  = "#7EC8A4";
const MUTED  = "#737373";

const pillars = [
  {
    tag: "Revenue Generation",
    tagColor: HONEY,
    headline: "Grow revenue",
    sub: "Close more deals, faster — without adding to your sales team.",
    problem: "Most B2B service firms lose 30–50% of their qualified leads to slow follow-up and inconsistent outreach. The problem isn't a lack of leads. It's a lack of a system to close them. We build that system.",
    packages: [
      {
        tier: "Starter",
        name: "Lead Engine — Starter",
        for: "For firms with an inconsistent pipeline who need a reliable follow-up system in place fast.",
        price: "$3,500 setup fee",
        retainer: "+ $900 / month ongoing retainer",
        deliverables: [
          "Automated lead qualification",
          "5-touch automated follow-up sequence",
          "CRM integration and pipeline setup",
          "Lead response time alert system",
          "Team walkthrough + 30-day support",
        ],
        promise: "Outcome: No qualified lead goes uncontacted for more than 2 hours. Build time: 3–4 weeks.",
        featured: false,
      },
      {
        tier: "Growth — most popular",
        name: "Lead Engine — Growth",
        for: "For firms ready to systematise their entire revenue operation from first contact to signed deal.",
        price: "$7,000 setup fee",
        retainer: "+ $1,600 / month ongoing retainer",
        deliverables: [
          "Everything in Starter, plus:",
          "Automated outbound prospecting",
          "Multi-channel follow-up (email + SMS + LinkedIn)",
          "Proposal generation automation",
          "Lapsed lead reactivation campaign",
          "Sales performance dashboard + monthly strategy call",
        ],
        promise: "Outcome: A fully automated revenue system — from cold prospect to signed proposal. Build time: 4–6 weeks.",
        featured: true,
      },
    ],
    ctaNote: "Not sure which tier is right for you? Book a free strategy call and we'll scope the right approach together.",
    ctaPrimary: "Book a strategy call →",
    ctaPrimaryHref: "/call",
  },
  {
    tag: "Operational Efficiency",
    tagColor: LAVEND,
    headline: "Run leaner",
    sub: "Get 10+ hours back per week — by automating what should never have needed a human.",
    problem: "The average B2B service firm loses 30–40% of their team's capacity to manual, automatable work. Proposals written from scratch. Clients onboarded by hand. Reports compiled every Friday. Invoice follow-ups done personally. That's not a team problem. That's a systems problem — and it compounds as you grow.",
    packages: [
      {
        tier: "Starter",
        name: "Ops Autopilot — Starter",
        for: "For firms where manual admin is eating into billable hours and limiting growth capacity.",
        price: "$4,000 setup fee",
        retainer: "+ $1,000 / month ongoing retainer",
        deliverables: [
          "Ops audit — maps your top manual processes and calculates their real cost",
          "3 core workflow automations built and deployed",
          "Tool integration — connects your existing stack",
          "Internal assistant for your team",
          "Team training session + 30-day support",
        ],
        promise: "Outcome: 10+ hours reclaimed per week across the team within 60 days. Build time: 3–5 weeks.",
        featured: false,
      },
      {
        tier: "Growth — highest ROI",
        name: "Ops Autopilot — Growth",
        for: "For firms that want to run an enterprise-quality operation at SME size — and scale without adding headcount.",
        price: "$8,500 setup fee",
        retainer: "+ $1,800 / month ongoing retainer",
        deliverables: [
          "Everything in Starter, plus:",
          "Up to 8 workflow automations across all departments",
          "Document processing automation",
          "HR and onboarding automation",
          "Real-time ops dashboard",
          "Quarterly ops strategy review in retainer",
        ],
        promise: "Outcome: A business running at twice the output with the same team — ready to scale. Build time: 5–7 weeks.",
        featured: true,
      },
    ],
    ctaNote: "Want to see exactly which automations would save the most time in your business? Book a free strategy call and we'll map it out.",
    ctaPrimary: "Book a strategy call →",
    ctaPrimaryHref: "/call",
  },
  {
    tag: "Customer Experience",
    tagColor: GREEN,
    headline: "Keep customers",
    sub: "Keep the clients you win — with systems that make them feel valued without you lifting a finger.",
    problem: "Most service firms don't know a client is unhappy until they receive the email. By then, the revenue is gone, the case study never gets written, and the referral that would have come from it never happens. Acquiring a new client costs 5–7x more than keeping one. We build the systems that keep them.",
    packages: [
      {
        tier: "Starter",
        name: "Always-On CX — Starter",
        for: "For firms where clients are slipping away quietly because no retention system exists.",
        price: "$3,500 setup fee",
        retainer: "+ $900 / month ongoing retainer",
        deliverables: [
          "Automated support agent trained on your services and tone",
          "Automated client onboarding flow",
          "Feedback and review automation",
          "Churn risk alert system",
          "Team handoff + 30-day support",
        ],
        promise: "Outcome: Every client hears from you proactively and consistently — without your team lifting a finger. Build time: 3–4 weeks.",
        featured: false,
      },
      {
        tier: "Growth — best for retention",
        name: "Always-On CX — Growth",
        for: "For firms ready to turn client experience into a measurable competitive advantage and referral engine.",
        price: "$7,000 setup fee",
        retainer: "+ $1,400 / month ongoing retainer",
        deliverables: [
          "Everything in Starter, plus:",
          "Automated re-engagement for at-risk clients",
          "Upsell and cross-sell trigger system",
          "Referral automation — asks at the right moment",
          "Monthly CX health report + strategy call",
        ],
        promise: "Outcome: Higher retention, more referrals, and upsell revenue — running on autopilot. Build time: 4–6 weeks.",
        featured: true,
      },
    ],
    ctaNote: "Not sure how at-risk your current clients are? Book a free strategy call and we'll assess your retention infrastructure together.",
    ctaPrimary: "Book a strategy call →",
    ctaPrimaryHref: "/call",
  },
];

export default function ServicesPage() {
  return (
    <div style={{ background: WHITE, paddingTop: 64 }}>

      {/* PAGE HEADER */}
      <section className="sp" style={{ background: BLACK }}>
        <div className="container">
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, border: "0.5px solid rgba(255,255,255,0.12)", borderRadius: 100, padding: "6px 16px 6px 8px", marginBottom: 40 }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: HONEY }} />
            <span style={{ fontSize: 11, fontWeight: 600, color: "rgba(255,255,255,0.5)", letterSpacing: "0.06em", textTransform: "uppercase" }}>Services & Pricing</span>
          </div>
          <h1 style={{ fontSize: "clamp(44px, 6vw, 72px)", fontWeight: 800, letterSpacing: "-0.045em", lineHeight: 1.0, color: WHITE, maxWidth: 700, marginBottom: 28 }}>
            Three ways we grow your business.
          </h1>
          <p style={{ fontSize: "clamp(15px, 2vw, 18px)", color: "rgba(255,255,255,0.45)", lineHeight: 1.75, maxWidth: 640 }}>
            Each service is built around a specific business outcome — defined before we start, tracked throughout, and delivered within a clear timeline. We publish our prices because transparency is how we build trust.
          </p>
        </div>
      </section>

      {/* PILLAR SECTIONS */}
      {pillars.map((pillar, pi) => (
        <section key={pi} className="sp-s" style={{ background: pi % 2 === 0 ? WHITE : GRAY, borderTop: "0.5px solid #e8e8e8" }}>
          <div className="container">

            <div style={{ marginBottom: 48 }}>
              <span style={{ display: "inline-block", fontSize: 10, fontWeight: 700, color: pillar.tagColor, background: `${pillar.tagColor}22`, border: `0.5px solid ${pillar.tagColor}40`, borderRadius: 6, padding: "4px 10px", letterSpacing: "0.05em", textTransform: "uppercase" as const, marginBottom: 20 }}>{pillar.tag}</span>
              <h2 style={{ fontSize: "clamp(32px, 4.5vw, 56px)", fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1.0, color: BLACK, marginBottom: 10 }}>{pillar.headline}</h2>
              <p style={{ fontSize: "clamp(15px, 2vw, 18px)", fontWeight: 600, color: pillar.tagColor, marginBottom: 20 }}>{pillar.sub}</p>
              <p style={{ fontSize: 15, color: MUTED, lineHeight: 1.8, maxWidth: 720 }}>{pillar.problem}</p>
            </div>

            <div className="col-2" style={{ marginBottom: 40 }}>
              {pillar.packages.map((pkg, i) => (
                <div key={i} style={{ background: pkg.featured ? BLACK : WHITE, border: pkg.featured ? `2px solid ${pillar.tagColor}` : "0.5px solid #e0e0e0", borderRadius: 16, padding: "36px 32px", display: "flex", flexDirection: "column" }}>
                  <span style={{ fontSize: 10, fontWeight: 700, color: pkg.featured ? pillar.tagColor : MUTED, letterSpacing: "0.07em", textTransform: "uppercase" as const, marginBottom: 8 }}>{pkg.tier}</span>
                  <h3 style={{ fontSize: 22, fontWeight: 800, color: pkg.featured ? WHITE : BLACK, letterSpacing: "-0.03em", lineHeight: 1.1, marginBottom: 8 }}>{pkg.name}</h3>
                  <p style={{ fontSize: 13, color: pkg.featured ? "rgba(255,255,255,0.45)" : MUTED, lineHeight: 1.6, marginBottom: 24 }}>{pkg.for}</p>

                  <p style={{ fontSize: 28, fontWeight: 800, color: pkg.featured ? WHITE : BLACK, letterSpacing: "-0.04em", lineHeight: 1, marginBottom: 4 }}>{pkg.price}</p>
                  <p style={{ fontSize: 14, color: pkg.featured ? "rgba(255,255,255,0.4)" : MUTED, marginBottom: 28 }}>{pkg.retainer}</p>

                  <div style={{ borderTop: pkg.featured ? "0.5px solid rgba(255,255,255,0.1)" : "0.5px solid #e8e8e8", paddingTop: 24, marginBottom: 28, display: "flex", flexDirection: "column", gap: 10, flex: 1 }}>
                    {pkg.deliverables.map((d, j) => (
                      <div key={j} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                        <span style={{ color: pillar.tagColor, fontWeight: 700, flexShrink: 0, marginTop: 1 }}>✓</span>
                        <p style={{ fontSize: 13, color: pkg.featured ? "rgba(255,255,255,0.6)" : "#444", lineHeight: 1.5 }}>{d}</p>
                      </div>
                    ))}
                  </div>

                  <div style={{ background: pkg.featured ? `${pillar.tagColor}18` : GRAY, borderRadius: 10, padding: "14px 16px" }}>
                    <p style={{ fontSize: 13, fontWeight: 600, color: pkg.featured ? pillar.tagColor : BLACK, lineHeight: 1.5 }}>{pkg.promise}</p>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ background: `${pillar.tagColor}08`, border: `0.5px solid ${pillar.tagColor}30`, borderRadius: 14, padding: "28px 32px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 24, flexWrap: "wrap" }}>
              <p style={{ fontSize: 15, color: MUTED, lineHeight: 1.7, maxWidth: 580 }}>{pillar.ctaNote}</p>
              <Link href={pillar.ctaPrimaryHref} style={{ background: pillar.tagColor, color: pillar.tagColor === HONEY ? BLACK : WHITE, fontSize: 13, fontWeight: 700, padding: "11px 20px", borderRadius: 8, flexShrink: 0, whiteSpace: "nowrap" as const }}>{pillar.ctaPrimary}</Link>
            </div>
          </div>
        </section>
      ))}

      {/* GROWTH OS BUNDLE */}
      <section className="sp-s" style={{ background: BLACK }}>
        <div className="container">
          <div style={{ border: `2px solid ${LAVEND}`, borderRadius: 20, padding: "52px 48px", background: "linear-gradient(135deg, #13102a 0%, #0d0d0d 100%)" }}>
            <div className="col-2g">
              <div>
                <span style={{ display: "inline-block", fontSize: 10, fontWeight: 700, color: LAVEND, background: `${LAVEND}18`, border: `0.5px solid ${LAVEND}40`, borderRadius: 6, padding: "4px 10px", letterSpacing: "0.05em", textTransform: "uppercase" as const, marginBottom: 20 }}>Full Suite — Highest Value</span>
                <h2 style={{ fontSize: "clamp(30px, 4vw, 48px)", fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1.05, color: WHITE, marginBottom: 16 }}>Growth OS</h2>
                <p style={{ fontSize: 16, color: "rgba(255,255,255,0.6)", lineHeight: 1.8, marginBottom: 32 }}>
                  For founders ready to transform revenue, operations, and client experience together. Our highest-value engagement — all three pillars, phased delivery, one dedicated team, one unified growth dashboard.
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 36 }}>
                  {[
                    "Unified growth dashboard — one view across revenue, ops, and CX performance",
                    "Dedicated account lead for the full engagement",
                    "Bi-weekly build calls during setup phase",
                    "Monthly executive growth review on retainer",
                    "Priority SLA — same business-day response",
                  ].map((item, i) => (
                    <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                      <span style={{ color: LAVEND, fontWeight: 700, flexShrink: 0, marginTop: 1 }}>✓</span>
                      <p style={{ fontSize: 13, color: "rgba(255,255,255,0.55)", lineHeight: 1.5 }}>{item}</p>
                    </div>
                  ))}
                </div>
                <Link href="/call" style={{ display: "inline-block", background: LAVEND, color: WHITE, fontSize: 14, fontWeight: 700, padding: "14px 28px", borderRadius: 10 }}>
                  Book a strategy call to discuss Growth OS →
                </Link>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {[
                  { label: "Setup fee", val: "$17,000", note: "Saves $4,000 vs individual packages" },
                  { label: "Monthly retainer", val: "$2,800 / mo", note: "Saves $500/mo vs individual retainers" },
                  { label: "Annual total", val: "~$50,600", note: "Typically recouped within 60–90 days of results" },
                  { label: "Build timeline", val: "8–10 weeks", note: "Revenue first, then Ops, then CX" },
                ].map((item, i) => (
                  <div key={i} style={{ background: "rgba(255,255,255,0.05)", border: "0.5px solid rgba(255,255,255,0.08)", borderRadius: 12, padding: "20px 24px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
                    <div>
                      <p style={{ fontSize: 11, fontWeight: 700, color: "rgba(255,255,255,0.3)", letterSpacing: "0.06em", textTransform: "uppercase" as const, marginBottom: 4 }}>{item.label}</p>
                      <p style={{ fontSize: 12, color: "rgba(255,255,255,0.35)" }}>{item.note}</p>
                    </div>
                    <p style={{ fontSize: 22, fontWeight: 800, color: WHITE, letterSpacing: "-0.03em", flexShrink: 0 }}>{item.val}</p>
                  </div>
                ))}
                <div style={{ background: `${LAVEND}12`, border: `0.5px solid ${LAVEND}30`, borderRadius: 12, padding: "20px 24px" }}>
                  <p style={{ fontSize: 15, fontWeight: 700, color: WHITE, lineHeight: 1.4 }}>
                    A business that acquires, serves, and retains clients systematically — running leaner than it ever has.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRANSPARENCY + CLOSING CTA */}
      <section className="sp-s" style={{ background: WHITE, borderTop: "0.5px solid #e8e8e8" }}>
        <div className="container">
          <div className="col-2g">
            <div>
              <p style={{ fontSize: 11, fontWeight: 700, color: MUTED, letterSpacing: "0.08em", textTransform: "uppercase" as const, marginBottom: 16 }}>Pricing transparency</p>
              <p style={{ fontSize: 15, color: MUTED, lineHeight: 1.85 }}>
                We publish our prices because trust starts with transparency. Every number on this page reflects a real, defined outcome — not billable hours. Setup fees are split 50% at project start and 50% on delivery, so our incentives are aligned with yours from day one. If the investment doesn't fit your current stage, tell us. We'll be honest about whether we're the right fit — and if not, we'll point you in the right direction.
              </p>
            </div>
            <div style={{ background: GRAY, borderRadius: 16, padding: "40px 36px", border: "0.5px solid #e8e8e8" }}>
              <h3 style={{ fontSize: 26, fontWeight: 800, color: BLACK, letterSpacing: "-0.035em", lineHeight: 1.1, marginBottom: 12 }}>
                Not sure which service is right for your business?
              </h3>
              <p style={{ fontSize: 15, color: MUTED, lineHeight: 1.75, marginBottom: 28 }}>
                Book a strategy call and we'll scope the right approach together — no pitch, no pressure.
              </p>
              <Link href="/call" style={{ display: "inline-block", background: BLACK, color: WHITE, fontSize: 14, fontWeight: 700, padding: "13px 24px", borderRadius: 10 }}>Book a free strategy call →</Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
