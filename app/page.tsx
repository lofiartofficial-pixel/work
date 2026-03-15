// app/page.tsx — Home page
import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import { buildMetadata, breadcrumbJsonLd, siteConfig } from "../../lib/seo";

export const metadata: Metadata = buildMetadata("home");

const skills = [
  { icon: "⚛️", name: "Frontend", tags: ["React", "TypeScript", "Next.js"], color: "text-blue-600 bg-blue-50" },
  { icon: "🛠️", name: "Backend",  tags: ["Node.js", "Python", "Go"],        color: "text-green-700 bg-green-50" },
  { icon: "🗄️", name: "Database", tags: ["PostgreSQL", "Redis"],             color: "text-purple-700 bg-purple-50" },
  { icon: "☁️", name: "Cloud",    tags: ["AWS", "Docker", "CI/CD"],          color: "text-orange-700 bg-orange-50" },
];

const projects = [
  {
    emoji: "📊",
    bg: "from-blue-50 to-blue-100",
    tags: ["React", "Node.js"],
    title: "Analytics Dashboard",
    desc: "Real-time data visualization for 10k+ daily users with sub-100ms queries.",
    href: "/projects",
  },
  {
    emoji: "🤖",
    bg: "from-purple-50 to-purple-100",
    tags: ["Next.js", "Python"],
    title: "AI Task Manager",
    desc: "Smart productivity app with LLM-powered task categorization.",
    href: "/projects",
  },
  {
    emoji: "🛒",
    bg: "from-green-50 to-green-100",
    tags: ["Vue.js", "Go"],
    title: "E-Commerce Platform",
    desc: "Multi-vendor store with Stripe payments & real-time inventory.",
    href: "/projects",
  },
];

export default function HomePage() {
  const breadcrumbs = breadcrumbJsonLd([
    { name: "Home", url: siteConfig.url },
  ]);

  return (
    <>
      <Script
        id="breadcrumb-home"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />

      {/* ── HERO ── */}
      <section
        className="min-h-screen grid grid-cols-1 lg:grid-cols-2 items-center gap-10 px-[5%] pt-28 pb-16"
        aria-label="Hero section"
      >
        <div>
          {/* Status badge */}
          <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-green-700 bg-green-50 px-3 py-1.5 rounded-full mb-6">
            <span className="relative flex w-2 h-2">
              <span className="status-dot animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            Open to work
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-tight mb-5">
            Hi, I&apos;m Alex —<br />
            a <em className="text-accent not-italic">Software Engineer</em><br />
            who loves clean code.
          </h1>

          <p className="text-gray-500 text-lg leading-relaxed max-w-md mb-8">
            I build fast, scalable, and beautiful web applications. 5+ years turning
            complex problems into simple, elegant solutions.
          </p>

          <div className="flex gap-3 flex-wrap mb-8">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 bg-ink text-white px-6 py-3 rounded-lg font-semibold text-sm hover:bg-slate-800 transition-all hover:-translate-y-0.5 hover:shadow-lg no-underline"
            >
              View Projects →
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-transparent text-ink border-2 border-gray-200 px-6 py-3 rounded-lg font-semibold text-sm hover:border-ink transition-all hover:-translate-y-0.5 no-underline"
            >
              Get in touch
            </Link>
          </div>

          {/* Social links */}
          <div className="flex items-center gap-3">
            <span className="text-xs uppercase tracking-widest text-gray-400">Find me on</span>
            {[
              { href: siteConfig.social.github, label: "GitHub" },
              { href: siteConfig.social.linkedin, label: "LinkedIn" },
              { href: siteConfig.social.twitter, label: "Twitter" },
            ].map(({ href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border-2 border-gray-200 flex items-center justify-center text-xs font-bold text-ink hover:border-ink hover:bg-ink hover:text-white transition-all hover:-translate-y-0.5"
                aria-label={label}
              >
                {label[0]}
              </a>
            ))}
          </div>
        </div>

        {/* Profile card */}
        <div className="hidden lg:flex flex-col items-center gap-4">
          <div className="glass rounded-3xl p-7 w-full max-w-[300px]">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-accent to-purple-500 flex items-center justify-center font-display text-2xl text-white mb-4">
              AC
            </div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-green-700 bg-green-50 px-2.5 py-1 rounded-full mb-3">
              <span className="status-dot w-1.5 h-1.5 bg-green-500 rounded-full"></span>
              Open to work
            </div>
            <p className="font-semibold text-base mb-1">{siteConfig.name}</p>
            <p className="text-xs text-gray-400 mb-4">Senior Software Engineer · SF</p>
            <div className="grid grid-cols-3 border-t border-gray-100 pt-4 text-center gap-2">
              {[["5+","Years"], ["32","Projects"], ["8","Clients"]].map(([n, l]) => (
                <div key={l}>
                  <div className="font-display text-2xl text-ink">{n}</div>
                  <div className="text-[.65rem] uppercase tracking-widest text-gray-400">{l}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2 w-full max-w-[300px]">
            {[
              { icon: "⚛️", title: "React & TypeScript", sub: "Primary frontend stack" },
              { icon: "🚀", title: "Currently @ TechCorp", sub: "Senior Engineer" },
            ].map(({ icon, title, sub }) => (
              <div key={title} className="glass rounded-xl px-4 py-3 flex items-center gap-3">
                <span className="text-xl">{icon}</span>
                <div>
                  <p className="text-sm font-semibold leading-tight">{title}</p>
                  <p className="text-xs text-gray-400">{sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <hr className="border-white/50" />

      {/* ── SKILLS PREVIEW ── */}
      <section className="px-[5%] py-16" aria-labelledby="skills-heading">
        <div className="flex items-end justify-between mb-8 flex-wrap gap-3">
          <div>
            <p className="text-xs font-bold tracking-widest uppercase text-accent mb-2">What I know</p>
            <h2 id="skills-heading" className="font-display text-3xl sm:text-4xl">Core Skills</h2>
          </div>
          <Link href="/skills" className="text-sm font-semibold text-accent hover:underline no-underline">
            All skills →
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {skills.map(({ icon, name, tags, color }) => (
            <div key={name} className="glass rounded-2xl p-5 text-center hover:shadow-lg transition-all">
              <div className="text-3xl mb-3">{icon}</div>
              <p className="font-semibold text-sm mb-3">{name}</p>
              <div className="flex flex-wrap gap-1 justify-center">
                {tags.map((t) => (
                  <span key={t} className={`text-[.65rem] font-bold px-2 py-0.5 rounded-full ${color}`}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <hr className="border-white/50" />

      {/* ── PROJECTS PREVIEW ── */}
      <section className="px-[5%] py-16" aria-labelledby="projects-heading">
        <div className="flex items-end justify-between mb-8 flex-wrap gap-3">
          <div>
            <p className="text-xs font-bold tracking-widest uppercase text-accent mb-2">Selected work</p>
            <h2 id="projects-heading" className="font-display text-3xl sm:text-4xl">Featured Projects</h2>
          </div>
          <Link href="/projects" className="text-sm font-semibold text-accent hover:underline no-underline">
            All projects →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {projects.map(({ emoji, bg, tags, title, desc, href }) => (
            <Link key={title} href={href} className="glass rounded-2xl overflow-hidden hover:shadow-xl transition-all hover:-translate-y-1 no-underline text-ink block">
              <div className={`h-36 flex items-center justify-center text-5xl bg-gradient-to-br ${bg}`}>
                {emoji}
              </div>
              <div className="p-5">
                <div className="flex gap-1.5 flex-wrap mb-3">
                  {tags.map((t) => (
                    <span key={t} className="text-[.65rem] font-bold px-2 py-0.5 rounded-full bg-indigo-50 text-accent">{t}</span>
                  ))}
                </div>
                <h3 className="font-semibold text-base mb-2">{title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <div className="mx-[5%] mb-16 bg-ink rounded-3xl p-10 flex flex-wrap items-center justify-between gap-6">
        <div>
          <h2 className="font-display text-3xl sm:text-4xl text-white mb-2">
            Ready to build something great?
          </h2>
          <p className="text-white/60 text-sm">Open to full-time roles and interesting freelance projects.</p>
        </div>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 bg-white text-ink px-6 py-3 rounded-xl font-semibold text-sm hover:bg-gray-100 transition-all hover:-translate-y-0.5 no-underline"
        >
          Let&apos;s Talk →
        </Link>
      </div>
    </>
  );
}
