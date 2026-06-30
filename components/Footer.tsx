import Link from "next/link";

export default function Footer() {
  return (
    <footer style={{ background: "#0f0f0f", color: "#fff", padding: "60px 24px 36px" }}>
      <div className="container">
        <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 48, marginBottom: 56 }}>
          <div style={{ maxWidth: 260 }}>
            <img src="/effetowers-logo-2.webp" alt="Effe Towers" style={{ height: 40, width: "auto", marginBottom: 12 }} />
            <p style={{ fontSize: 13, color: "rgba(255,255,255,0.35)", lineHeight: 1.75 }}>Automated systems that grow B2B service businesses — from pipeline to retention.</p>
          </div>
          <div style={{ display: "flex", gap: 48, flexWrap: "wrap" }}>
            <div>
              <p style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: ".08em", color: "rgba(255,255,255,0.25)", marginBottom: 16 }}>Company</p>
              {[{ href: "/services", label: "Services" }, { href: "/about", label: "About" }, { href: "/call", label: "Book a Call" }].map(({ href, label }) => (
                <p key={href} style={{ marginBottom: 10 }}>
                  <Link href={href} style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", fontWeight: 500 }}>{label}</Link>
                </p>
              ))}
            </div>
            <div>
              <p style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: ".08em", color: "rgba(255,255,255,0.25)", marginBottom: 16 }}>Contact</p>
              <p style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", marginBottom: 10 }}>team@effetowers.com</p>
              <a href="https://www.linkedin.com/company/effe-towers" target="_blank" rel="noopener noreferrer" style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", display: "block", marginBottom: 8 }}>LinkedIn →</a>
              <a href="https://www.instagram.com/effetowers/" target="_blank" rel="noopener noreferrer" style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", display: "block" }}>Instagram →</a>
            </div>
          </div>
        </div>
        <div style={{ borderTop: "0.5px solid rgba(255,255,255,0.08)", paddingTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <p style={{ fontSize: 12, color: "rgba(255,255,255,0.2)" }}>© 2025 Effe Towers. All rights reserved.</p>
          <div style={{ display: "flex", gap: 24 }}>
            <Link href="/privacy" style={{ fontSize: 12, color: "rgba(255,255,255,0.2)" }}>Privacy Policy</Link>
            <Link href="/terms" style={{ fontSize: 12, color: "rgba(255,255,255,0.2)" }}>Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
