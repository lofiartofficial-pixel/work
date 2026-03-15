// app/skills/SkillsClient.tsx
"use client";

import { useState, useEffect, useRef } from "react";

/* ── Data ─────────────────────────────────────────────────────────────────── */
const categories = [
  {
    id: "frontend",
    label: "Frontend",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3b5bdb" strokeWidth="2" aria-hidden="true">
        <polygon points="12 2 2 7 12 12 22 7 12 2"/>
        <polyline points="2 17 12 22 22 17"/>
        <polyline points="2 12 12 17 22 12"/>
      </svg>
    ),
    iconBg: "bg-blue-50",
    badgeClass: "text-blue-700 bg-blue-50",
    barClass: "bar-blue",
    skills: [
      { name: "React / Next.js",  pct: 92, level: "expert",     tip: "Expert · 5+ years",       keywords: "react next.js nextjs" },
      { name: "TypeScript",       pct: 88, level: "expert",     tip: "Expert · 4 years",         keywords: "typescript ts" },
      { name: "Vue.js / Nuxt",    pct: 74, level: "proficient", tip: "Proficient · 3 years",     keywords: "vue vuejs nuxt" },
      { name: "Tailwind CSS",     pct: 90, level: "expert",     tip: "Expert · daily use",       keywords: "tailwind css styling" },
      { name: "HTML / CSS",       pct: 95, level: "expert",     tip: "Expert · 6+ years",        keywords: "html css web" },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0f9e4e" strokeWidth="2" aria-hidden="true">
        <rect x="2" y="3" width="20" height="14" rx="2"/>
        <line x1="8" y1="21" x2="16" y2="21"/>
        <line x1="12" y1="17" x2="12" y2="21"/>
      </svg>
    ),
    iconBg: "bg-green-50",
    badgeClass: "text-green-700 bg-green-50",
    barClass: "bar-green",
    skills: [
      { name: "Node.js / Express", pct: 90, level: "expert",     tip: "Expert · 5 years",         keywords: "node nodejs express" },
      { name: "Python / FastAPI",  pct: 78, level: "proficient", tip: "Proficient · 3 years",     keywords: "python fastapi django" },
      { name: "Go (Golang)",       pct: 58, level: "familiar",   tip: "Familiar · 2 years",       keywords: "go golang" },
      { name: "GraphQL",           pct: 80, level: "proficient", tip: "Proficient · 3 years",     keywords: "graphql api" },
      { name: "REST API Design",   pct: 93, level: "expert",     tip: "Expert · core specialty",  keywords: "rest api design" },
    ],
  },
  {
    id: "database",
    label: "Database",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#7048e8" strokeWidth="2" aria-hidden="true">
        <ellipse cx="12" cy="5" rx="9" ry="3"/>
        <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/>
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>
      </svg>
    ),
    iconBg: "bg-purple-50",
    badgeClass: "text-purple-700 bg-purple-50",
    barClass: "bar-purple",
    skills: [
      { name: "PostgreSQL",  pct: 88, level: "expert",     tip: "Expert · 4 years",     keywords: "postgresql postgres sql" },
      { name: "MongoDB",     pct: 76, level: "proficient", tip: "Proficient · 3 years", keywords: "mongodb nosql" },
      { name: "Redis",       pct: 72, level: "proficient", tip: "Proficient · 2 years", keywords: "redis cache" },
      { name: "Prisma / ORM",pct: 85, level: "expert",     tip: "Expert · daily use",   keywords: "prisma orm" },
      { name: "MySQL",       pct: 70, level: "proficient", tip: "Proficient · 3 years", keywords: "mysql sql" },
    ],
  },
  {
    id: "devops",
    label: "DevOps",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#d9480f" strokeWidth="2" aria-hidden="true">
        <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>
      </svg>
    ),
    iconBg: "bg-orange-50",
    badgeClass: "text-orange-700 bg-orange-50",
    barClass: "bar-orange",
    skills: [
      { name: "AWS (EC2, S3, Lambda)", pct: 80, level: "proficient", tip: "Proficient · 3 years", keywords: "aws amazon cloud" },
      { name: "Docker",                pct: 87, level: "expert",     tip: "Expert · 4 years",     keywords: "docker container" },
      { name: "Kubernetes",            pct: 60, level: "familiar",   tip: "Familiar · 1 year",    keywords: "kubernetes k8s" },
      { name: "CI/CD (GitHub Actions)",pct: 88, level: "expert",     tip: "Expert · daily use",   keywords: "ci cd github actions" },
      { name: "Terraform",             pct: 55, level: "familiar",   tip: "Familiar · learning",  keywords: "terraform iac" },
    ],
  },
  {
    id: "mobile",
    label: "Mobile",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#e03131" strokeWidth="2" aria-hidden="true">
        <rect x="5" y="2" width="14" height="20" rx="2"/>
        <line x1="12" y1="18" x2="12.01" y2="18"/>
      </svg>
    ),
    iconBg: "bg-red-50",
    badgeClass: "text-red-700 bg-red-50",
    barClass: "bar-red",
    skills: [
      { name: "React Native", pct: 75, level: "proficient", tip: "Proficient · 2 years", keywords: "react native mobile" },
      { name: "Expo",         pct: 72, level: "proficient", tip: "Proficient · 2 years", keywords: "expo mobile" },
      { name: "Flutter",      pct: 35, level: "learning",   tip: "Learning · 6 months",  keywords: "flutter dart" },
      { name: "PWA",          pct: 85, level: "expert",     tip: "Expert · 4 years",     keywords: "pwa progressive web app" },
    ],
  },
  {
    id: "testing",
    label: "Testing",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0c8599" strokeWidth="2" aria-hidden="true">
        <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/>
        <polyline points="14 2 14 8 20 8"/>
        <line x1="9" y1="13" x2="15" y2="13"/>
        <line x1="9" y1="17" x2="12" y2="17"/>
      </svg>
    ),
    iconBg: "bg-teal-50",
    badgeClass: "text-teal-700 bg-teal-50",
    barClass: "bar-teal",
    skills: [
      { name: "Jest / Vitest",          pct: 88, level: "expert",     tip: "Expert · 4 years",     keywords: "jest vitest unit" },
      { name: "React Testing Library",  pct: 80, level: "proficient", tip: "Proficient · 3 years", keywords: "rtl testing library" },
      { name: "Cypress / Playwright",   pct: 74, level: "proficient", tip: "Proficient · 2 years", keywords: "cypress playwright e2e" },
      { name: "TDD / BDD",              pct: 78, level: "proficient", tip: "Proficient · ongoing",  keywords: "tdd bdd methodology" },
    ],
  },
];

const tools = [
  "🔧 Git / GitHub","📦 pnpm / npm","🎨 Figma","📝 VS Code","⚡ Vite",
  "🧠 OpenAI API","💳 Stripe","📧 SendGrid","📊 Sentry","📈 Datadog",
  "🔐 JWT / OAuth","🔒 Auth0","📡 Socket.io","📚 Storybook","🔗 tRPC",
  "📦 Zod","🗺️ Mapbox","📷 Cloudinary","🐙 GitHub Actions","🔄 Webpack",
];

const levelDotClass: Record<string, string> = {
  expert:     "lv-dot lv-expert",
  proficient: "lv-dot lv-proficient",
  familiar:   "lv-dot lv-familiar",
  learning:   "lv-dot lv-learning",
};

/* ── Component ────────────────────────────────────────────────────────────── */
export default function SkillsClient() {
  const [filter, setFilter]   = useState("all");
  const [query,  setQuery]    = useState("");
  const [animated, setAnimated] = useState<Set<string>>(new Set());
  const cardRefs = useRef<Map<string, HTMLDivElement>>(new Map());

  // Intersection Observer → animate bars on enter
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = (entry.target as HTMLDivElement).dataset.catId!;
            setAnimated((prev) => new Set([...prev, id]));
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    cardRefs.current.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  // Derived visible categories
  const visible = categories.filter((cat) => {
    if (filter !== "all" && cat.id !== filter) return false;
    if (!query) return true;
    const q = query.toLowerCase();
    return cat.skills.some(
      (s) => s.name.toLowerCase().includes(q) || s.keywords.includes(q)
    );
  });

  const resultLabel = (() => {
    if (!query && filter === "all") return `Showing all ${categories.length} categories`;
    if (!query) return `Showing ${filter}`;
    const count = visible.reduce((acc, c) => {
      return acc + c.skills.filter(
        (s) => s.name.toLowerCase().includes(query.toLowerCase()) || s.keywords.includes(query.toLowerCase())
      ).length;
    }, 0);
    return query && filter !== "all"
      ? `Found ${count} skill${count !== 1 ? "s" : ""} matching "${query}" in ${filter}`
      : `Found ${count} skill${count !== 1 ? "s" : ""} matching "${query}"`;
  })();

  return (
    <>
      {/* ── HERO ── */}
      <section className="pt-32 pb-10 px-[5%] border-b border-white/50">
        <div className="flex flex-wrap items-end justify-between gap-6 max-w-7xl mx-auto">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-accent bg-indigo-50 px-3 py-1.5 rounded-full mb-4">
              <span className="relative flex w-2 h-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-60"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
              </span>
              Technical Profile
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-tight mb-3">
              Skills &amp; <em className="text-accent not-italic">Expertise</em>
            </h1>
            <p className="text-gray-500 text-base max-w-md leading-relaxed">
              My full tech stack — filter by domain, search by name, hover bars for details.
            </p>
          </div>
          <div className="hidden sm:flex gap-3">
            {[["6","Domains"],["25+","Technologies"],["5yr","Experience"]].map(([n,l]) => (
              <div key={l} className="glass rounded-2xl px-5 py-4 text-center min-w-[80px]">
                <span className="font-display text-3xl text-ink block">{n}</span>
                <span className="text-[.65rem] uppercase tracking-widest text-gray-400">{l}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SEARCH + FILTER (sticky) ── */}
      <div className="sticky top-[64px] z-30 px-[5%] py-4 border-b border-white/40"
        style={{ background:"rgba(244,242,237,0.92)", backdropFilter:"blur(16px)" }}>
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-3 items-center">
            {/* Search */}
            <div className="relative flex-1 min-w-[200px]">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                  <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
                </svg>
              </span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search skills (React, AWS, Python…)"
                className="w-full pl-10 pr-4 py-2.5 border-[1.5px] border-gray-200 rounded-lg text-sm bg-white/80 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/10 transition-all"
                aria-label="Search skills"
              />
            </div>
            {/* Filters */}
            <div className="flex gap-2 flex-wrap" role="group" aria-label="Filter by category">
              {["all", ...categories.map((c) => c.id)].map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-4 py-1.5 rounded-full border-[1.5px] text-xs font-semibold transition-all capitalize
                    ${filter === f
                      ? "bg-ink text-white border-ink"
                      : "bg-white/70 text-gray-500 border-gray-200 hover:border-accent hover:text-accent"
                    }`}
                  aria-pressed={filter === f}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
          {/* Results + legend */}
          <div className="flex flex-wrap items-center justify-between mt-3 gap-3">
            <p className="text-xs text-gray-400" aria-live="polite">{resultLabel}</p>
            <div className="flex items-center gap-4 flex-wrap">
              <span className="text-xs font-semibold text-gray-400">Proficiency:</span>
              {[["expert","#1e3a8a","Expert"],["proficient","#3b5bdb","Proficient"],["familiar","#748ffc","Familiar"],["learning","#cbd5e1","Learning"]].map(([,color,label]) => (
                <span key={label} className="flex items-center gap-1.5 text-xs text-gray-400">
                  <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: color as string }}></span>
                  {label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── SKILLS GRID ── */}
      <main className="px-[5%] py-8 max-w-7xl mx-auto">
        {visible.length === 0 ? (
          <div className="col-span-full text-center py-20 text-gray-400" role="status">
            <div className="text-5xl mb-4">🔍</div>
            <p className="font-semibold text-ink mb-1">No skills found</p>
            <p className="text-sm mb-4">Try a different term or reset filters.</p>
            <button
              onClick={() => { setQuery(""); setFilter("all"); }}
              className="px-5 py-2 bg-ink text-white text-sm font-semibold rounded-full hover:bg-slate-800 transition-all"
            >
              Reset Search
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {visible.map((cat) => {
              const isAnimated = animated.has(cat.id);
              const filteredSkills = !query
                ? cat.skills
                : cat.skills.filter(
                    (s) =>
                      s.name.toLowerCase().includes(query.toLowerCase()) ||
                      s.keywords.includes(query.toLowerCase())
                  );

              return (
                <article
                  key={cat.id}
                  className="glass rounded-2xl p-7"
                  ref={(el) => { if (el) cardRefs.current.set(cat.id, el); }}
                  data-cat-id={cat.id}
                  aria-label={`${cat.label} skills`}
                >
                  {/* Card header */}
                  <div className="flex items-center gap-3 mb-6 pb-5 border-b border-white/60">
                    <div className={`${cat.iconBg} w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0`}>
                      {cat.icon}
                    </div>
                    <div>
                      <h2 className="text-sm font-semibold text-ink">{cat.label}</h2>
                      <span className="text-xs text-gray-400">{filteredSkills.length} skills</span>
                    </div>
                    <span className={`ml-auto text-xs font-bold px-2.5 py-0.5 rounded-full ${cat.badgeClass}`}>
                      {filteredSkills.length} skills
                    </span>
                  </div>

                  {/* Skill bars */}
                  <div className="flex flex-col gap-4">
                    {filteredSkills.map((skill) => (
                      <div key={skill.name}>
                        <div className="flex justify-between items-center mb-1.5">
                          <span className="text-sm font-medium flex items-center gap-1.5">
                            <span className={levelDotClass[skill.level]}></span>
                            {skill.name}
                          </span>
                          <span className="text-xs font-semibold text-gray-400">{skill.pct}%</span>
                        </div>
                        <div className="tip-wrap">
                          <div className="tip">{skill.tip}</div>
                          <div
                            className="bar-track"
                            role="progressbar"
                            aria-valuenow={skill.pct}
                            aria-valuemin={0}
                            aria-valuemax={100}
                            aria-label={`${skill.name} proficiency`}
                          >
                            <div
                              className={`bar-inner ${cat.barClass}`}
                              style={{ width: isAnimated ? `${skill.pct}%` : "0%" }}
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>

      {/* ── TOOLS SECTION ── */}
      <section className="px-[5%] pb-12 max-w-7xl mx-auto" aria-labelledby="tools-heading">
        <div className="glass rounded-2xl p-8">
          <h2 id="tools-heading" className="font-display text-2xl mb-1">Tools &amp; Libraries</h2>
          <p className="text-gray-400 text-sm mb-5">Other technologies I use regularly across projects</p>
          <div className="flex flex-wrap gap-2">
            {tools.map((t) => (
              <span
                key={t}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border-[1.5px] border-gray-200 bg-white/65 text-xs font-medium hover:border-accent hover:text-accent hover:-translate-y-0.5 transition-all cursor-default"
                style={{ backdropFilter: "blur(8px)" }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
