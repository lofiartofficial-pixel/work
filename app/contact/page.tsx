// app/contact/page.tsx
import type { Metadata } from "next";
import Script from "next/script";
import { buildMetadata, breadcrumbJsonLd, siteConfig } from "../lib/seo";
import ContactClient from "./ContactClient";

export const metadata: Metadata = buildMetadata("contact");

export default function ContactPage() {
  const breadcrumbs = breadcrumbJsonLd([
    { name: "Home",    url: siteConfig.url },
    { name: "Contact", url: `${siteConfig.url}/contact` },
  ]);

  return (
    <>
      <Script
        id="breadcrumb-contact"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />
      <ContactClient />
    </>
  );
}
