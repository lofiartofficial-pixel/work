// app/layout.tsx — Root layout with full SEO setup

import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { siteConfig, websiteJsonLd, personJsonLd, buildMetadata } from "../../lib/seo";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

// ── Root metadata (home page) ────────────────────────────────────────────────
export const metadata: Metadata = {
  ...buildMetadata("home"),

  // App-level manifest & icons
  manifest: "/manifest.json",
  icons: {
    icon:    "/favicon.ico",
    apple:   "/apple-touch-icon.png",
    shortcut:"/favicon-16x16.png",
  },

  // Verification tags (add your own codes)
  verification: {
    google: "YOUR_GOOGLE_SEARCH_CONSOLE_CODE",
    // bing: "YOUR_BING_CODE",
  },

  // Open Graph app name
  applicationName: siteConfig.name,
  category: "technology",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* ── JSON-LD Structured Data ── */}
        <Script
          id="json-ld-website"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd()) }}
        />
        <Script
          id="json-ld-person"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd()) }}
        />
      </head>
      <body className="bg-mesh antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
