// components/layout/Navbar.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { siteConfig } from "../../lib/seo";

const navLinks = [
  { href: "/",        label: "Home"     },
  { href: "/skills",  label: "Skills"   },
  { href: "/projects",label: "Projects" },
  { href: "/contact", label: "Contact"  },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="nav-glass fixed top-0 left-0 right-0 z-50">
      <nav
        className="flex items-center justify-between px-[5%] py-[1.1rem] max-w-7xl mx-auto"
        aria-label="Main navigation"
      >
        {/* Logo */}
        <Link
          href="/"
          className="font-display text-xl text-ink no-underline hover:opacity-80 transition-opacity"
          aria-label={`${siteConfig.name} - Home`}
        >
          {siteConfig.name}
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex gap-7 list-none m-0 p-0" role="list">
          {navLinks.map(({ href, label }) => {
            const isActive =
              href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={`nav-link${isActive ? " active" : ""}`}
                  aria-current={isActive ? "page" : undefined}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Hire Me CTA */}
        <Link
          href="/contact"
          className="hidden md:inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-ink px-4 py-2 rounded-full hover:bg-slate-800 transition-all hover:-translate-y-0.5 hover:shadow-lg no-underline"
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
            <polyline points="22,6 12,13 2,6"/>
          </svg>
          Hire Me
        </Link>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden text-2xl bg-transparent border-none cursor-pointer text-ink p-1"
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? "✕" : "☰"}
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="md:hidden flex flex-col gap-4 px-[5%] pb-5 pt-2 border-t border-white/30"
          role="navigation"
          aria-label="Mobile navigation"
        >
          {navLinks.map(({ href, label }) => {
            const isActive =
              href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={`nav-link text-sm${isActive ? " active" : ""}`}
                onClick={() => setMobileOpen(false)}
                aria-current={isActive ? "page" : undefined}
              >
                {label}
              </Link>
            );
          })}
          <Link
            href="/contact"
            onClick={() => setMobileOpen(false)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-white bg-accent px-4 py-2 rounded-full w-fit no-underline mt-1"
          >
            Contact Me
          </Link>
        </div>
      )}
    </header>
  );
}
