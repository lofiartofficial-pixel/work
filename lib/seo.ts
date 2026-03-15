// lib/seo.ts — Central SEO configuration

export const siteConfig = {
  name: "Alex Chen",
  title: "Alex Chen — Software Engineer",
  description:
    "Senior Software Engineer specializing in React, Next.js, Node.js and cloud-native architectures. 5+ years building scalable web applications.",
  url: "https://alexchen.dev", // ← replace with your real domain
  author: "Alex Chen",
  role: "Senior Software Engineer",
  location: "San Francisco, CA",
  email: "alex@example.com",
  social: {
    github:   "https://github.com/alexchen",
    linkedin: "https://linkedin.com/in/alexchen",
    twitter:  "https://twitter.com/alexchendev",
  },
  keywords: [
    "Alex Chen",
    "Software Engineer",
    "Full Stack Developer",
    "React Developer",
    "Next.js",
    "Node.js",
    "TypeScript",
    "San Francisco",
    "Frontend Engineer",
    "Backend Engineer",
    "Portfolio",
  ],
  ogImage: "/og-image.png", // 1200×630 image in /public
};

// ── Page-specific metadata ──────────────────────────────────────────────────

export const pageMeta = {
  home: {
    title: `${siteConfig.name} — Software Engineer`,
    description: siteConfig.description,
    path: "/",
  },
  skills: {
    title: `Skills & Expertise — ${siteConfig.name}`,
    description:
      "Explore Alex Chen's full technical stack: React, Next.js, Node.js, Python, AWS, Docker and more — with proficiency levels and years of experience.",
    path: "/skills",
  },
  projects: {
    title: `Projects — ${siteConfig.name}`,
    description:
      "A selection of software projects built by Alex Chen — from real-time dashboards to AI-powered apps and open-source tools.",
    path: "/projects",
  },
  contact: {
    title: `Contact — ${siteConfig.name}`,
    description:
      "Get in touch with Alex Chen for job opportunities, freelance projects, or collaborations.",
    path: "/contact",
  },
};

// ── JSON-LD structured data generators ─────────────────────────────────────

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    url: siteConfig.url,
    email: siteConfig.email,
    jobTitle: siteConfig.role,
    worksFor: {
      "@type": "Organization",
      name: "TechCorp Inc.",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "San Francisco",
      addressRegion: "CA",
      addressCountry: "US",
    },
    sameAs: Object.values(siteConfig.social),
    knowsAbout: [
      "React",
      "Next.js",
      "TypeScript",
      "Node.js",
      "Python",
      "AWS",
      "Docker",
      "PostgreSQL",
    ],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    author: {
      "@type": "Person",
      name: siteConfig.name,
    },
  };
}

export function breadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

// ── Helper: build full metadata object for a page ──────────────────────────

export function buildMetadata(page: keyof typeof pageMeta) {
  const meta = pageMeta[page];
  const canonical = `${siteConfig.url}${meta.path}`;

  return {
    title: meta.title,
    description: meta.description,
    keywords: siteConfig.keywords.join(", "),
    authors: [{ name: siteConfig.name }],
    creator: siteConfig.name,
    metadataBase: new URL(siteConfig.url),
    alternates: {
      canonical,
    },
    openGraph: {
      type: "website" as const,
      url: canonical,
      title: meta.title,
      description: meta.description,
      siteName: siteConfig.name,
      images: [
        {
          url: siteConfig.ogImage,
          width: 1200,
          height: 630,
          alt: meta.title,
        },
      ],
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image" as const,
      title: meta.title,
      description: meta.description,
      images: [siteConfig.ogImage],
      creator: "@alexchendev",
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large" as const,
        "max-snippet": -1,
      },
    },
  };
}
