"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const [mobileToolsOpen, setMobileToolsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menu on route change
  useEffect(() => { setMenuOpen(false); }, []);

  const dark = !scrolled;

  return (
    <>
      {/* Mobile full-screen menu */}
      {menuOpen && (
        <div style={{
          position: "fixed", inset: 0, zIndex: 49,
          background: "rgba(8,8,8,0.98)",
          display: "flex", flexDirection: "column",
          justifyContent: "center", alignItems: "center", gap: 32,
          overflowY: "auto", padding: "40px 0",
        }}>
          <Link href="/services" onClick={() => setMenuOpen(false)} style={{ fontSize: 28, fontWeight: 800, color: "#fff", letterSpacing: "-0.03em" }}>Services</Link>

          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
            <button onClick={() => setMobileToolsOpen((v) => !v)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 28, fontWeight: 800, color: "#fff", letterSpacing: "-0.03em", padding: 0, display: "flex", alignItems: "center", gap: 10 }}>
              Tools <span style={{ fontSize: 18, color: "rgba(255,255,255,0.4)", transform: mobileToolsOpen ? "rotate(180deg)" : "none", transition: "transform 0.2s ease" }}>▾</span>
            </button>
            {mobileToolsOpen && (
              <Link href="/tools/leak" onClick={() => setMenuOpen(false)} style={{ fontSize: 17, fontWeight: 600, color: "rgba(255,255,255,0.55)", letterSpacing: "-0.01em" }}>
                → Revenue Leak Finder
              </Link>
            )}
          </div>

          <Link href="/about" onClick={() => setMenuOpen(false)} style={{ fontSize: 28, fontWeight: 800, color: "#fff", letterSpacing: "-0.03em" }}>About Us</Link>
          <Link href="/call" onClick={() => setMenuOpen(false)} style={{ fontSize: 28, fontWeight: 800, color: "#fff", letterSpacing: "-0.03em" }}>Book a Call</Link>
        </div>
      )}

      <div style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
        display: "flex", justifyContent: "center",
        padding: scrolled ? "12px 24px" : "0",
        transition: "padding 0.3s ease",
        pointerEvents: "none",
      }}>
        <nav style={{
          pointerEvents: "auto",
          width: "100%",
          maxWidth: scrolled ? 860 : "100%",
          background: scrolled ? "rgba(255,255,255,0.96)" : "rgba(8,8,8,0.92)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          borderRadius: scrolled ? 100 : 0,
          border: scrolled ? "1px solid rgba(0,0,0,0.08)" : "none",
          borderBottom: scrolled ? "none" : "0.5px solid rgba(255,255,255,0.08)",
          boxShadow: scrolled ? "0 4px 32px rgba(0,0,0,0.10)" : "none",
          transition: "all 0.3s ease",
          padding: scrolled ? "8px 8px 8px 28px" : "0 40px",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          height: scrolled ? "auto" : 68,
        }}>

          {/* Logo */}
          <Link href="/" onClick={() => setMenuOpen(false)} style={{ display: "flex", alignItems: "center", flexShrink: 0 }}>
            <img
              src={scrolled ? "/effetowers-logo.webp" : "/effetowers-logo-2.webp"}
              alt="Effe Towers"
              style={{ height: 32, width: "auto" }}
            />
          </Link>

          {/* Desktop center pill nav */}
          <div className="nav-links" style={{
            alignItems: "center",
            border: `1px solid ${dark ? "rgba(255,255,255,0.16)" : "rgba(0,0,0,0.12)"}`,
            borderRadius: 100,
            padding: "5px 6px",
            gap: 2,
          }}>
            <Link href="/services" style={{
              fontSize: 14, fontWeight: 500,
              color: dark ? "rgba(255,255,255,0.70)" : "rgba(0,0,0,0.70)",
              letterSpacing: "-0.01em",
              padding: "7px 20px",
              borderRadius: 100,
              whiteSpace: "nowrap" as const,
            }}>
              Services
            </Link>

            <div
              onMouseEnter={() => setToolsOpen(true)}
              onMouseLeave={() => setToolsOpen(false)}
              style={{ position: "relative" }}
            >
              <button style={{
                fontSize: 14, fontWeight: 500,
                color: dark ? "rgba(255,255,255,0.70)" : "rgba(0,0,0,0.70)",
                letterSpacing: "-0.01em",
                padding: "7px 20px",
                borderRadius: 100,
                whiteSpace: "nowrap" as const,
                background: "none", border: "none", cursor: "pointer",
                display: "flex", alignItems: "center", gap: 6,
              }}>
                Tools <span style={{ fontSize: 10, opacity: 0.6 }}>▾</span>
              </button>
              {toolsOpen && (
                <div style={{
                  position: "absolute", top: "100%", left: 0, paddingTop: 8,
                }}>
                  <div style={{
                    background: dark ? "#0f0f0f" : "#ffffff",
                    border: dark ? "0.5px solid rgba(255,255,255,0.1)" : "0.5px solid rgba(0,0,0,0.1)",
                    borderRadius: 12, padding: 6, minWidth: 200,
                    boxShadow: "0 12px 32px rgba(0,0,0,0.18)",
                  }}>
                    <Link href="/tools/leak" onClick={() => setToolsOpen(false)} style={{
                      display: "block", fontSize: 13.5, fontWeight: 600,
                      color: dark ? "rgba(255,255,255,0.85)" : "rgba(0,0,0,0.75)",
                      padding: "10px 14px", borderRadius: 8, whiteSpace: "nowrap" as const,
                    }}>
                      Revenue Leak Finder
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link href="/about" style={{
              fontSize: 14, fontWeight: 500,
              color: dark ? "rgba(255,255,255,0.70)" : "rgba(0,0,0,0.70)",
              letterSpacing: "-0.01em",
              padding: "7px 20px",
              borderRadius: 100,
              whiteSpace: "nowrap" as const,
            }}>
              About Us
            </Link>
          </div>

          {/* Desktop CTA */}
          <Link href="/call" className="nav-links" style={{
            background: "#9B8FE0",
            color: "#fff",
            fontSize: 14, fontWeight: 700,
            padding: "11px 22px",
            borderRadius: 10,
            letterSpacing: "-0.01em",
            whiteSpace: "nowrap" as const,
            flexShrink: 0,
          }}>
            Book a Call →
          </Link>

          {/* Hamburger */}
          <button
            className="nav-hamburger"
            onClick={() => { setMenuOpen(!menuOpen); setMobileToolsOpen(false); }}
            style={{
              background: "none", border: "none", cursor: "pointer",
              padding: 8,
              flexShrink: 0,
            }}
          >
            {menuOpen ? (
              <span style={{ fontSize: 22, color: "#fff", lineHeight: 1 }}>✕</span>
            ) : (
              <>
                <span style={{ width: 22, height: 2, background: dark ? "#fff" : "#080808", borderRadius: 2, display: "block" }} />
                <span style={{ width: 22, height: 2, background: dark ? "#fff" : "#080808", borderRadius: 2, display: "block" }} />
                <span style={{ width: 16, height: 2, background: dark ? "#fff" : "#080808", borderRadius: 2, display: "block" }} />
              </>
            )}
          </button>

        </nav>
      </div>
    </>
  );
}
