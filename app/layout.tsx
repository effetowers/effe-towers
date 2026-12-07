import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import localFont from "next/font/local";
import { GoogleAnalytics } from "@next/third-parties/google";
import Script from "next/script";

// Self-hosted (variable) fonts so builds don't depend on fetching from Google Fonts.
const nunito = localFont({
  src: "./fonts/nunito-latin-wght-normal.woff2",
  weight: "200 1000",
  display: "swap",
  variable: "--font-nunito",
});

const dmSans = localFont({
  src: "./fonts/dm-sans-latin-wght-normal.woff2",
  weight: "100 1000",
  display: "swap",
  variable: "--font-dm",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://effetowers.com"),
  title: {
    default: "Effe Towers — Automated Systems for B2B Service Businesses",
    template: "%s | Effe Towers",
  },
  description: "We build automated systems that grow revenue, cut operational waste, and keep your best clients — built for B2B service businesses with 10–75 people who are ready to scale.",
  keywords: ["automated systems", "B2B service businesses", "revenue generation", "business automation", "operational efficiency", "client retention", "business automation consulting"],
  authors: [{ name: "Effe Towers", url: "https://effetowers.com" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://effetowers.com",
    siteName: "Effe Towers",
    title: "Effe Towers — Automated Systems for B2B Service Businesses",
    description: "We build automated systems that grow revenue, cut operational waste, and keep your best clients — built for B2B service businesses with 10–75 people.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Effe Towers — Automated Systems for B2B Service Businesses" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Effe Towers — Automated Systems for B2B Service Businesses",
    description: "We build automated systems that grow revenue, cut operational waste, and keep your best clients.",
    images: ["/og-image.png"],
  },
  verification: {
    google: "EsXQ5ozCImaQNDU4ouGCwnSg-BiczeDm8ju81NusmFY",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${nunito.variable} ${dmSans.variable}`}>
      <body style={{ display: "flex", flexDirection: "column", minHeight: "100vh", fontFamily: "var(--font-dm), -apple-system, sans-serif" }}>
        <Nav />
        <main style={{ flex: 1 }}>{children}</main>
        <Footer />
        <Script id="hotjar" src="https://t.contentsquare.net/uxa/af1af0fbf8a67.js" strategy="afterInteractive" />
      </body>
      <GoogleAnalytics gaId="G-K1VP0042H8" />
    </html>
  );
}
