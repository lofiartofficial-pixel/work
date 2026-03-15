// app/projects/ProjectsClient.tsx
"use client";

import { useState } from "react";

const projects = [
  {
    id: "analytics",
    emoji: "📊",
    bg: "from-blue-50 to-blue-100",
    tags: ["React","Node.js","PostgreSQL","AWS"],
    tagColors: ["bg-indigo-50 text-accent","bg-green-50 text-green-700","bg-purple-50 text-purple-700","bg-orange-50 text-orange-700"],
    cats: ["fullstack","ai"],
    featured: true,
    title: "Analytics Dashboard Platform",
    desc: "Real-time data visualization serving 10,000+ daily users with sub-100ms queries using intelligent caching.",
    year: "2023",
    highlights: ["Serves 10,000+ DAU with 99.9% uptime","Sub-100ms average query performance","70% DB load reduction via Redis","Custom reusable chart library"],
    live: "#", code: "#",
  },
  {
    id: "aitask",
    emoji: "🤖",
    bg: "from-purple-50 to-purple-100",
    tags: ["Next.js","Python","Redis","OpenAI"],
    tagColors: ["bg-indigo-50 text-accent","bg-green-50 text-green-700","bg-purple-50 text-purple-700","bg-indigo-50 text-accent"],
    cats: ["ai","fullstack"],
    featured: false,
    title: "AI Task Manager",
    desc: "Smart productivity app with GPT-4 powered task categorization. Reached 8k users in first month.",
    year: "2024",
    highlights: ["8,000 users in first month","GPT-4 task analysis & prioritization","Real-time sync via Socket.io","Web & mobile (PWA)"],
    live: "#", code: "#",
  },
  {
    id: "ecom",
    emoji: "🛒",
    bg: "from-green-50 to-green-100",
    tags: ["Vue.js","Go","MongoDB","Stripe"],
    tagColors: ["bg-indigo-50 text-accent","bg-green-50 text-green-700","bg-purple-50 text-purple-700","bg-blue-50 text-blue-700"],
    cats: ["fullstack"],
    featured: false,
    title: "E-Commerce Platform",
    desc: "Multi-vendor store with Stripe payments, inventory management, and a real-time order tracking system.",
    year: "2022",
    highlights: ["Multi-vendor architecture","Stripe payment + subscriptions","Real-time inventory (WebSockets)","Vendor analytics dashboard"],
    live: "#", code: "#",
  },
  {
    id: "fitness",
    emoji: "💪",
    bg: "from-red-50 to-red-100",
    tags: ["React Native","Node.js","Expo"],
    tagColors: ["bg-indigo-50 text-accent","bg-green-50 text-green-700","bg-gray-100 text-gray-700"],
    cats: ["mobile"],
    featured: false,
    title: "FitTrack Mobile App",
    desc: "Cross-platform fitness tracker with workout logging, charts, and social sharing. 4.8★ — 15k+ downloads.",
    year: "2023",
    highlights: ["4.8★, 15,000+ downloads","iOS & Android from one codebase","Personalised recommendations","Social leaderboards"],
    live: "#", code: "",
  },
  {
    id: "devtool",
    emoji: "⚡",
    bg: "from-teal-50 to-teal-100",
    tags: ["Go","TypeScript","Docker"],
    tagColors: ["bg-green-50 text-green-700","bg-indigo-50 text-accent","bg-orange-50 text-orange-700"],
    cats: ["backend","ai"],
    featured: false,
    title: "DevOps CLI Tool",
    desc: "Open-source CLI for automated deployment pipelines. Integrates with GitHub, AWS, and Vercel. 500+ stars.",
    year: "2024",
    highlights: ["500+ GitHub stars","Supports AWS, Vercel, Fly.io","Featured in Golang Weekly","Zero-config for common stacks"],
    live: "", code: "#",
  },
  {
    id: "design",
    emoji: "🎨",
    bg: "from-orange-50 to-orange-100",
    tags: ["React","TypeScript","Storybook"],
    tagColors: ["bg-indigo-50 text-accent","bg-indigo-50 text-accent","bg-purple-50 text-purple-700"],
    cats: ["frontend"],
    featured: false,
    title: "UI Component Library",
    desc: "Accessible, themeable React component library. WCAG 2.1 AA. Used across 3 internal products at TechCorp.",
    year: "2023",
    highlights: ["3 internal products use it","WCAG 2.1 AA accessible","Full TypeScript autocomplete","50+ Storybook-documented components"],
    live: "#", code: "#",
  },
];

const filters = ["all","fullstack","frontend","backend","ai","mobile"];

export default function ProjectsClient() {
  const [filter, setFilter] = useState("all");
  const [modal, setModal]   = useState<typeof projects[0] | null>(null);

  const visible = projects.filter(
    (p) => filter === "all" || p.cats.includes(filter)
  );

  return (
    <>
      {/* HERO */}
      <section className="pt-32 pb-10 px-[5%] border-b border-white/50">
        <div className="max-w-7xl mx-auto">
          <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-accent bg-indigo-50 px-3 py-1.5 rounded-full mb-4">🚀 My Work</div>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-tight mb-3">Projects</h1>
          <p className="text-gray-500 text-base max-w-md">A collection of things I&apos;ve built — from side projects to production systems.</p>
        </div>
      </section>

      {/* FILTERS */}
      <div className="sticky top-[64px] z-30 px-[5%] py-4 border-b border-white/40 flex flex-wrap gap-2 items-center"
        style={{ background:"rgba(244,242,237,0.92)", backdropFilter:"blur(16px)" }}>
        <div className="max-w-7xl mx-auto w-full flex flex-wrap gap-2 items-center">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-1.5 rounded-full border-[1.5px] text-xs font-semibold transition-all capitalize
                ${filter === f ? "bg-ink text-white border-ink" : "bg-white/70 text-gray-500 border-gray-200 hover:border-accent hover:text-accent"}`}
              aria-pressed={filter === f}
            >
              {f}
            </button>
          ))}
          <span className="ml-auto text-xs text-gray-400">{visible.length} projects</span>
        </div>
      </div>

      {/* GRID */}
      <main className="px-[5%] py-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visible.map((p) => (
            <article
              key={p.id}
              className={`glass rounded-2xl overflow-hidden cursor-pointer hover:-translate-y-1 transition-all hover:shadow-xl ${p.featured ? "md:col-span-2" : ""}`}
              onClick={() => setModal(p)}
            >
              <div className={`${p.featured ? "h-48" : "h-40"} bg-gradient-to-br ${p.bg} flex items-center justify-center text-5xl relative`}>
                {p.emoji}
                {p.featured && (
                  <span className="absolute top-3 right-3 text-xs font-bold bg-white/90 text-ink px-2.5 py-1 rounded-full">⭐ Featured</span>
                )}
              </div>
              <div className="p-5">
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {p.tags.slice(0,3).map((t,i) => (
                    <span key={t} className={`text-[.65rem] font-bold px-2 py-0.5 rounded-full ${p.tagColors[i]}`}>{t}</span>
                  ))}
                </div>
                <h2 className="font-semibold text-base mb-2">{p.title}</h2>
                <p className="text-sm text-gray-400 leading-relaxed mb-4">{p.desc}</p>
                <div className="flex items-center justify-between">
                  <div className="flex gap-2" onClick={(e) => e.stopPropagation()}>
                    {p.live  && <a href={p.live}  className="text-xs font-semibold text-accent bg-indigo-50 px-3 py-1.5 rounded-lg hover:bg-accent hover:text-white transition-all no-underline">↗ Live</a>}
                    {p.code  && <a href={p.code}  className="text-xs font-semibold text-gray-500 border border-gray-200 px-3 py-1.5 rounded-lg hover:border-ink hover:text-ink transition-all no-underline">⌥ Code</a>}
                  </div>
                  <span className="text-xs text-gray-400">{p.year}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>

      {/* MODAL */}
      {modal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background:"rgba(0,0,0,0.5)", backdropFilter:"blur(4px)" }}
          onClick={() => setModal(null)}
          role="dialog"
          aria-modal="true"
          aria-label={modal.title}
        >
          <div
            className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className={`h-48 bg-gradient-to-br ${modal.bg} flex items-center justify-center text-6xl rounded-t-2xl`}>{modal.emoji}</div>
            <div className="p-7">
              <div className="flex flex-wrap gap-1.5 mb-3">
                {modal.tags.map((t,i) => (
                  <span key={t} className={`text-xs font-bold px-2.5 py-1 rounded-full ${modal.tagColors[i]}`}>{t}</span>
                ))}
              </div>
              <h2 className="font-display text-2xl mb-3">{modal.title}</h2>
              <p className="text-gray-500 text-sm leading-relaxed mb-4">{modal.desc}</p>
              <div className="bg-gray-50 rounded-xl p-4 mb-5">
                <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">Highlights</h3>
                <ul className="flex flex-col gap-2">
                  {modal.highlights.map((h) => (
                    <li key={h} className="text-sm flex items-start gap-2">
                      <span className="text-accent font-bold flex-shrink-0">→</span>{h}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex gap-3 flex-wrap">
                {modal.live && <a href={modal.live} className="bg-ink text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-slate-800 transition-all no-underline">↗ Live Demo</a>}
                {modal.code && <a href={modal.code} className="border-2 border-gray-200 text-ink px-5 py-2.5 rounded-lg text-sm font-semibold hover:border-ink transition-all no-underline">⌥ View Code</a>}
                <button onClick={() => setModal(null)} className="ml-auto text-xs text-gray-400 hover:text-ink transition-colors">Close ✕</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
