import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "The terms and conditions governing use of the Effe Towers website and services.",
  alternates: { canonical: "https://effetowers.com/terms" },
};

const BLACK  = "#080808";
const WHITE  = "#ffffff";
const GRAY   = "#f4f4f4";
const LAVEND = "#9B8FE0";
const HONEY  = "#E8C97A";
const MUTED  = "#737373";

const sections = [
  {
    title: "Acceptance of Terms",
    body: [
      "By accessing or using the Effe Towers website (effetowers.com) or any services provided by Effe Towers, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use the site or our services.",
    ],
  },
  {
    title: "Services",
    body: [
      "Effe Towers provides automated systems, automation, and consulting services to B2B service businesses. The specific scope, deliverables, timeline, and pricing for any engagement are defined in a separate written agreement between Effe Towers and the client.",
      "Nothing on this website constitutes a binding offer or guarantee of outcomes beyond what is stated in a signed engagement agreement.",
    ],
  },
  {
    title: "Free Tools",
    body: [
      "Effe Towers may offer free diagnostic tools on this website. These tools are provided for informational purposes only and are based on publicly available information. Results are not guaranteed to be accurate, complete, or applicable to your specific situation.",
      "Use of any free tool does not constitute an engagement or create any obligation on the part of Effe Towers.",
    ],
  },
  {
    title: "Intellectual Property",
    body: [
      "All content on this website — including text, graphics, logos, and design — is the property of Effe Towers and is protected by applicable intellectual property laws. You may not reproduce, distribute, or use any content from this site without our prior written consent.",
      "automated systems and automations built as part of a client engagement are governed by the intellectual property terms in the relevant client agreement.",
    ],
  },
  {
    title: "Limitation of Liability",
    body: [
      "To the fullest extent permitted by law, Effe Towers shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising out of your use of — or inability to use — this website or our services.",
      "Our total liability to you for any claim arising from the use of this website shall not exceed the amount paid by you for the specific service giving rise to the claim.",
    ],
  },
  {
    title: "No Warranty",
    body: [
      "This website and any free tools or resources are provided on an 'as is' and 'as available' basis, without warranties of any kind — express or implied. We do not warrant that the site will be uninterrupted, error-free, or free of harmful components.",
    ],
  },
  {
    title: "Third-Party Links and Services",
    body: [
      "Our website may contain links to third-party websites or services. These are provided for convenience only. Effe Towers does not endorse or accept responsibility for the content, privacy practices, or terms of any third-party site.",
    ],
  },
  {
    title: "Governing Law",
    body: [
      "These Terms of Service shall be governed by and construed in accordance with the laws of the United States. Any disputes arising from these terms or your use of our services shall be subject to the exclusive jurisdiction of the applicable courts.",
    ],
  },
  {
    title: "Changes to These Terms",
    body: [
      "We reserve the right to update these Terms of Service at any time. Changes will be posted on this page with an updated effective date. Continued use of the site following any changes constitutes your acceptance of the updated terms.",
    ],
  },
  {
    title: "Contact",
    body: [
      "If you have any questions about these Terms of Service, please contact us at team@effetowers.com.",
    ],
  },
];

export default function TermsPage() {
  return (
    <div style={{ background: WHITE, paddingTop: 64 }}>

      <section className="sp" style={{ background: BLACK, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none", background: "radial-gradient(ellipse at 70% 50%, rgba(155,143,224,0.10) 0%, transparent 60%)" }} />
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, border: "0.5px solid rgba(255,255,255,0.12)", borderRadius: 100, padding: "6px 16px 6px 8px", marginBottom: 40 }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: HONEY }} />
            <span style={{ fontSize: 11, fontWeight: 600, color: "rgba(255,255,255,0.5)", letterSpacing: "0.06em", textTransform: "uppercase" }}>Legal</span>
          </div>
          <h1 style={{ fontSize: "clamp(36px, 5vw, 64px)", fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1.0, color: WHITE, maxWidth: 700, marginBottom: 20 }}>Terms of Service</h1>
          <p style={{ fontSize: 15, color: "rgba(255,255,255,0.4)", lineHeight: 1.75 }}>Effective date: June 2025 · Effe Towers LLC</p>
        </div>
      </section>

      <section className="sp-s" style={{ background: WHITE }}>
        <div className="container" style={{ maxWidth: 760 }}>
          <p style={{ fontSize: 16, color: MUTED, lineHeight: 1.85, marginBottom: 56 }}>
            Please read these Terms of Service carefully before using the Effe Towers website or engaging our services. These terms govern your use of our website and form the basis of any relationship between you and Effe Towers.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 48 }}>
            {sections.map((s, i) => (
              <div key={i}>
                <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
                  <div style={{ width: 24, height: 2, background: LAVEND, borderRadius: 2, flexShrink: 0 }} />
                  <h2 style={{ fontSize: 20, fontWeight: 800, color: BLACK, letterSpacing: "-0.025em" }}>{s.title}</h2>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {s.body.map((para, j) => (
                    <p key={j} style={{ fontSize: 15, color: MUTED, lineHeight: 1.85 }}>{para}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
