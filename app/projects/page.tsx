// app/projects/page.tsx
import type { Metadata } from "next";
import Script from "next/script";
import { buildMetadata, breadcrumbJsonLd, siteConfig } from "../lib/seo";
import ProjectsClient from "./ProjectsClient";

export const metadata: Metadata = buildMetadata("projects");

export default function ProjectsPage() {
  const breadcrumbs = breadcrumbJsonLd([
    { name: "Home",     url: siteConfig.url },
    { name: "Projects", url: `${siteConfig.url}/projects` },
  ]);

  return (
    <>
      <Script
        id="breadcrumb-projects"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />
      <ProjectsClient />
    </>
  );
}
