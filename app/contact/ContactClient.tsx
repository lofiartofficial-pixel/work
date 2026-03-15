// app/contact/ContactClient.tsx
"use client";

import { useState } from "react";
import { siteConfig } from "../lib/seo";

const faqs = [
  { q: "Are you available for freelance work?", a: "Yes! I'm open to freelance projects, especially web apps, APIs, and technical consulting. Reach out with your idea and let's talk." },
  { q: "What is your typical project timeline?", a: "It depends on scope. A simple feature takes 1–2 weeks; a full-stack web app typically 4–12 weeks. I provide detailed estimates during our initial call." },
  { q: "Are you open to full-time positions?", a: "Yes, actively considering senior/lead engineering roles at product-driven companies. Remote or San Francisco Bay Area preferred." },
  { q: "What technologies do you prefer?", a: "My sweet spot is React/Next.js on the frontend and Node.js or Go on the backend, with PostgreSQL or MongoDB for data." },
  { q: "Do you work with international clients?", a: "Absolutely! I've worked with clients across North America, Europe, and Asia. Flexible with time zones and async tools." },
];

export default function ContactClient() {
  const [form, setForm]       = useState({ name:"", email:"", subject:"", message:"" });
  const [errors, setErrors]   = useState<Record<string,string>>({});
  const [sending, setSending] = useState(false);
  const [sent, setSent]       = useState(false);
  const [openFaq, setOpenFaq] = useState<number|null>(null);

  function validate() {
    const e: Record<string,string> = {};
    if (!form.name.trim())                         e.name    = "Please enter your name.";
    if (!/^[^@]+@[^@]+\.[^@]+$/.test(form.email)) e.email   = "Please enter a valid email.";
    if (!form.subject)                             e.subject = "Please select a subject.";
    if (form.message.trim().length < 20)           e.message = "Message must be at least 20 characters.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setSending(true);
    setTimeout(() => { setSending(false); setSent(true); }, 1800);
  }

  const inputClass = (field: string) =>
    `w-full px-3.5 py-2.5 border-[1.5px] rounded-lg text-sm font-sans bg-paper/80 text-ink transition-all focus:outline-none focus:ring-2
    ${errors[field] ? "border-red-400 focus:ring-red-100" : "border-gray-200 focus:border-accent focus:ring-accent/10"}`;

  return (
    <div className="pt-28 px-[5%] pb-16">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

        {/* ── LEFT INFO ── */}
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-accent bg-indigo-50 px-3 py-1.5 rounded-full mb-5">✉️ Let&apos;s Connect</div>
          <h1 className="font-display text-4xl sm:text-5xl leading-tight mb-4">Get in touch</h1>
          <p className="text-gray-500 leading-relaxed mb-6 max-w-sm">
            Whether you have a project in mind, want to collaborate, or just want to say hello — my inbox is always open.
          </p>

          {/* Availability card */}
          <div className="glass rounded-2xl p-4 flex items-center gap-3 mb-6">
            <span className="text-3xl">🟢</span>
            <div>
              <p className="font-semibold text-sm">Currently Available</p>
              <p className="text-xs text-gray-400">Open to full-time &amp; freelance roles</p>
            </div>
            <span className="ml-auto text-xs font-bold text-green-700 bg-green-50 px-2.5 py-1 rounded-full">Active</span>
          </div>

          {/* Contact links */}
          <div className="flex flex-col gap-3 mb-6">
            {[
              { icon:"✉️", label:"Email", sub: siteConfig.email,          href:`mailto:${siteConfig.email}` },
              { icon:"💼", label:"LinkedIn", sub:"linkedin.com/in/alexchen", href: siteConfig.social.linkedin },
              { icon:"🐙", label:"GitHub",   sub:"github.com/alexchen",     href: siteConfig.social.github },
            ].map(({ icon, label, sub, href }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
                className="glass rounded-xl px-4 py-3 flex items-center gap-3 no-underline text-ink hover:shadow-md transition-all group"
              >
                <div className="w-10 h-10 rounded-lg bg-indigo-50 flex items-center justify-center text-lg flex-shrink-0">{icon}</div>
                <div>
                  <p className="font-semibold text-sm">{label}</p>
                  <p className="text-xs text-gray-400">{sub}</p>
                </div>
                <span className="ml-auto text-gray-300 group-hover:text-accent group-hover:translate-x-1 transition-all">→</span>
              </a>
            ))}
          </div>

          <div className="bg-gray-50 rounded-xl p-4 flex gap-3 items-start">
            <span className="text-xl flex-shrink-0">⏰</span>
            <p className="text-sm text-gray-500 leading-relaxed">
              <strong className="text-ink">Response time:</strong> I aim to reply within 24 hours on weekdays.
            </p>
          </div>
        </div>

        {/* ── RIGHT FORM ── */}
        <div className="glass rounded-2xl p-7">
          {!sent ? (
            <>
              <h2 className="font-display text-2xl mb-1">Send a message</h2>
              <p className="text-gray-400 text-sm mb-6">Fill out the form and I&apos;ll get back to you ASAP.</p>

              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1.5">
                      Name <span className="text-accent">*</span>
                    </label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => { setForm({...form, name:e.target.value}); setErrors({...errors,name:""}); }}
                      placeholder="Alex Johnson"
                      className={inputClass("name")}
                    />
                    {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1.5">
                      Email <span className="text-accent">*</span>
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => { setForm({...form, email:e.target.value}); setErrors({...errors,email:""}); }}
                      placeholder="alex@company.com"
                      className={inputClass("email")}
                    />
                    {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1.5">
                    Subject <span className="text-accent">*</span>
                  </label>
                  <select
                    value={form.subject}
                    onChange={(e) => { setForm({...form, subject:e.target.value}); setErrors({...errors,subject:""}); }}
                    className={inputClass("subject")}
                  >
                    <option value="">Select a topic…</option>
                    <option value="job">Job Opportunity / Hiring</option>
                    <option value="freelance">Freelance Project</option>
                    <option value="collab">Collaboration</option>
                    <option value="open">Open Source / GitHub</option>
                    <option value="other">Just saying hi 👋</option>
                  </select>
                  {errors.subject && <p className="text-xs text-red-500 mt-1">{errors.subject}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1.5">
                    Message <span className="text-accent">*</span>
                  </label>
                  <textarea
                    value={form.message}
                    onChange={(e) => { setForm({...form, message:e.target.value.slice(0,1000)}); setErrors({...errors,message:""}); }}
                    placeholder="Tell me about your project, timeline, or anything you'd like to discuss…"
                    rows={5}
                    className={inputClass("message")}
                  />
                  <div className="flex justify-between mt-1">
                    {errors.message
                      ? <p className="text-xs text-red-500">{errors.message}</p>
                      : <span />
                    }
                    <span className="text-xs text-gray-400">{form.message.length} / 1000</span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={sending}
                  className="w-full bg-ink text-white py-3 rounded-lg font-semibold text-sm hover:bg-slate-800 transition-all disabled:opacity-60 flex items-center justify-center gap-2"
                >
                  {sending ? (
                    <>
                      <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="white" strokeWidth="4"/>
                        <path className="opacity-75" fill="white" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                      </svg>
                      Sending…
                    </>
                  ) : "Send Message ✉️"}
                </button>

                <p className="text-xs text-gray-400 text-center">🔒 Your info is never shared. Usually replies within 24h.</p>
              </form>
            </>
          ) : (
            <div className="text-center py-8">
              <span className="text-5xl block mb-4">🎉</span>
              <h3 className="font-display text-2xl mb-2">Message sent!</h3>
              <p className="text-gray-400 text-sm mb-6">
                Thanks for reaching out! I&apos;ll reply to <strong className="text-ink">{form.email}</strong> within 24 hours.
              </p>
              <button
                onClick={() => { setSent(false); setForm({name:"",email:"",subject:"",message:""}); }}
                className="text-sm text-accent underline cursor-pointer bg-transparent border-none font-sans"
              >
                ← Send another message
              </button>
            </div>
          )}
        </div>
      </div>

      {/* ── FAQ ── */}
      <div className="max-w-2xl mx-auto mt-16">
        <h2 className="font-display text-3xl mb-6">Frequently Asked Questions</h2>
        <div className="flex flex-col gap-3">
          {faqs.map((faq, i) => (
            <div key={i} className="glass rounded-xl overflow-hidden">
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full flex items-center justify-between px-5 py-4 text-sm font-medium text-left hover:bg-white/50 transition-colors"
                aria-expanded={openFaq === i}
              >
                {faq.q}
                <span className={`text-gray-400 ml-4 flex-shrink-0 transition-transform ${openFaq === i ? "rotate-180" : ""}`}>▾</span>
              </button>
              {openFaq === i && (
                <div className="px-5 pb-4 text-sm text-gray-500 leading-relaxed border-t border-white/50 pt-3">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
