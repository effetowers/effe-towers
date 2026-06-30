import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Effe Towers collects, uses, and protects your personal information.",
  alternates: { canonical: "https://effetowers.com/privacy" },
};

const BLACK  = "#080808";
const WHITE  = "#ffffff";
const GRAY   = "#f4f4f4";
const LAVEND = "#9B8FE0";
const HONEY  = "#E8C97A";
const MUTED  = "#737373";

const sections = [
  {
    title: "Information We Collect",
    body: [
      "When you interact with Effe Towers — by booking a call, submitting a contact form, or using any free tools on our website — we may collect the following information:",
      "• Your name and email address when you submit a form or book a strategy call.",
      "• Your company name, URL, and any details you share with us voluntarily.",
      "• Usage data such as pages visited, time on site, and browser type, collected via analytics tools.",
      "We do not collect payment information directly. Any payment processing is handled by third-party providers who maintain their own privacy practices.",
    ],
  },
  {
    title: "How We Use Your Information",
    body: [
      "We use the information we collect to:",
      "• Respond to your enquiries and schedule strategy calls.",
      "• Provide you with the services and deliverables outlined in any engagement agreement.",
      "• Send you relevant updates or follow-up communications you have consented to receive.",
      "• Improve our website, tools, and service offerings based on usage patterns.",
      "We do not sell, rent, or share your personal information with third parties for marketing purposes.",
    ],
  },
  {
    title: "Cookies and Analytics",
    body: [
      "Our website may use cookies and similar tracking technologies to understand how visitors use the site. This includes tools such as Google Analytics.",
      "You can disable cookies through your browser settings at any time. Doing so may affect the functionality of certain parts of the site.",
    ],
  },
  {
    title: "Data Storage and Security",
    body: [
      "Your information is stored securely and accessed only by authorised members of the Effe Towers team. We take reasonable technical and organisational measures to protect your data from unauthorised access, disclosure, or loss.",
      "We retain your information only for as long as necessary to fulfil the purpose for which it was collected, or as required by law.",
    ],
  },
  {
    title: "Your Rights",
    body: [
      "You have the right to request access to the personal information we hold about you, to correct inaccurate data, or to request its deletion. To exercise any of these rights, email us at team@effetowers.com and we will respond within 30 days.",
    ],
  },
  {
    title: "Third-Party Links",
    body: [
      "Our website may contain links to third-party websites. We are not responsible for the privacy practices of those sites and encourage you to review their policies independently.",
    ],
  },
  {
    title: "Changes to This Policy",
    body: [
      "We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated effective date. Continued use of the site following any changes constitutes your acceptance of the updated policy.",
    ],
  },
  {
    title: "Contact",
    body: [
      "If you have any questions about this Privacy Policy or how we handle your data, please contact us at team@effetowers.com.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <div style={{ background: WHITE, paddingTop: 64 }}>

      <section className="sp" style={{ background: BLACK, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none", background: "radial-gradient(ellipse at 70% 50%, rgba(155,143,224,0.10) 0%, transparent 60%)" }} />
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, border: "0.5px solid rgba(255,255,255,0.12)", borderRadius: 100, padding: "6px 16px 6px 8px", marginBottom: 40 }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: HONEY }} />
            <span style={{ fontSize: 11, fontWeight: 600, color: "rgba(255,255,255,0.5)", letterSpacing: "0.06em", textTransform: "uppercase" }}>Legal</span>
          </div>
          <h1 style={{ fontSize: "clamp(36px, 5vw, 64px)", fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1.0, color: WHITE, maxWidth: 700, marginBottom: 20 }}>Privacy Policy</h1>
          <p style={{ fontSize: 15, color: "rgba(255,255,255,0.4)", lineHeight: 1.75 }}>Effective date: June 2025 · Effe Towers LLC</p>
        </div>
      </section>

      <section className="sp-s" style={{ background: WHITE }}>
        <div className="container" style={{ maxWidth: 760 }}>
          <p style={{ fontSize: 16, color: MUTED, lineHeight: 1.85, marginBottom: 56 }}>
            Effe Towers ("we", "us", "our") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard information when you visit our website or engage with our services.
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
