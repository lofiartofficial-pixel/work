# Alex Chen — Portfolio (Next.js 15 + Tailwind CSS v4)

## 🚀 CodeSandbox ලේසියෙන් Run කරන විදිහ

### Option 1: GitHub → CodeSandbox (Recommended)
1. මේ project folder එක ZIP කරන්න
2. GitHub repo එකක් හදන්න (free)
3. [codesandbox.io](https://codesandbox.io) → **"Import from GitHub"**
4. Repo URL paste කරන්න → Done! ✅

### Option 2: StackBlitz (Fastest)
1. [stackblitz.com](https://stackblitz.com) → **"Import from ZIP"**
2. Project ZIP upload කරන්න
3. Auto-detects Next.js, installs deps, starts dev server ✅

### Option 3: Local Development
```bash
# 1. Dependencies install
npm install

# 2. Dev server start
npm run dev

# 3. Open http://localhost:3000
```

---

## 📁 Project Structure

```
portfolio-next/
├── app/
│   ├── layout.tsx          ← Root layout + SEO metadata
│   ├── page.tsx            ← Home page
│   ├── globals.css         ← Tailwind v4 + glassmorphism styles
│   ├── sitemap.ts          ← Auto-generated sitemap.xml ✅ SEO
│   ├── robots.ts           ← Auto-generated robots.txt ✅ SEO
│   ├── skills/
│   │   ├── page.tsx        ← Skills page (SSR metadata)
│   │   └── SkillsClient.tsx← Interactive search + filter + bars
│   ├── projects/
│   │   ├── page.tsx        ← Projects page (SSR metadata)
│   │   └── ProjectsClient.tsx ← Filter + modal
│   └── contact/
│       ├── page.tsx        ← Contact page (SSR metadata)
│       └── ContactClient.tsx ← Form + FAQ
├── components/
│   └── layout/
│       ├── Navbar.tsx      ← Active link detection
│       └── Footer.tsx      ← Contact button + social links
├── lib/
│   └── seo.ts             ← ✅ Central SEO config (ALL meta here)
├── next.config.ts
├── postcss.config.mjs      ← Tailwind v4 PostCSS
├── tsconfig.json
└── package.json
```

---

## ✅ SEO Features Implemented

| Feature | File | Notes |
|---------|------|-------|
| Meta title & description | `lib/seo.ts` | Per-page |
| Open Graph (FB/LinkedIn) | `lib/seo.ts` | 1200×630 OG image |
| Twitter Cards | `lib/seo.ts` | summary_large_image |
| sitemap.xml | `app/sitemap.ts` | Auto-generated |
| robots.txt | `app/robots.ts` | Auto-generated |
| JSON-LD Person | `app/layout.tsx` | Schema.org |
| JSON-LD WebSite | `app/layout.tsx` | Schema.org |
| JSON-LD Breadcrumbs | Each page | Schema.org |
| Canonical URLs | `lib/seo.ts` | Prevents duplicates |
| Security Headers | `next.config.ts` | XSS, X-Frame |

---

## 🔧 ඔයාගේ Info Replace කරන්න

`lib/seo.ts` file එකේ මේ values update කරන්න:

```typescript
export const siteConfig = {
  name: "ඔයාගේ Name",           // ← Replace
  url: "https://yoursite.com",   // ← Replace  
  email: "you@email.com",        // ← Replace
  social: {
    github:   "...",             // ← Replace
    linkedin: "...",             // ← Replace
    twitter:  "...",             // ← Replace
  },
};
```

---

## 🎨 Design Features

- **Glassmorphism** — `backdrop-blur(18px)` + semi-transparent cards
- **Skill bar animations** — Intersection Observer + CSS transitions
- **Hover glow** — `box-shadow` glow on bar hover
- **Mesh gradient** — Layered radial gradients background
- **Responsive** — Mobile-first, `sm:` `md:` `lg:` breakpoints
- **Active nav** — `usePathname()` from Next.js

---

## 📦 Tech Stack

- **Next.js 15** — App Router, Server Components, Metadata API
- **React 19** — Latest with concurrent features
- **Tailwind CSS v4** — New CSS-first configuration
- **TypeScript** — Full type safety
