// app/skills/page.tsx
import type { Metadata } from "next";
import Script from "next/script";
import { buildMetadata, breadcrumbJsonLd, siteConfig } from "../lib/seo";
import SkillsClient from "./SkillsClient";

export const metadata: Metadata = buildMetadata("skills");

export default function SkillsPage() {
  const breadcrumbs = breadcrumbJsonLd([
    { name: "Home",   url: siteConfig.url },
    { name: "Skills", url: `${siteConfig.url}/skills` },
  ]);

  return (
    <>
      <Script
        id="breadcrumb-skills"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />
      <SkillsClient />
    </>
  );
}
