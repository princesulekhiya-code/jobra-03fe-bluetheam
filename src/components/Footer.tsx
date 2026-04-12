"use client";

import Link from "next/link";
import { Twitter, Linkedin, Instagram, Github, ArrowUp } from "lucide-react";

export function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative border-t border-white/5" style={{ background: "#040408" }}>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent" />

      <div className="container mx-auto max-w-6xl px-6 pt-14 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-12">

          {/* Brand */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-2.5 mb-4">
              <span className="text-xl font-bold tracking-tight text-white">JOBRA</span>
            </div>
            <p className="text-[13px] text-slate-500 leading-relaxed mb-6 max-w-xs">
              Advancing the most powerful AI-fuelled career intelligence. Your AI bridge from today&apos;s resume to tomorrow&apos;s career.
            </p>
            <div className="flex gap-2">
              {[
                { icon: Twitter, label: "Twitter" },
                { icon: Linkedin, label: "LinkedIn" },
                { icon: Instagram, label: "Instagram" },
                { icon: Github, label: "GitHub" },
              ].map(({ icon: Icon, label }) => (
                <Link
                  key={label}
                  href="#"
                  className="w-9 h-9 rounded-lg flex items-center justify-center border border-white/8 hover:border-indigo-500/40 transition-all duration-200 group"
                  style={{ background: "rgba(255,255,255,0.03)" }}
                  aria-label={label}
                >
                  <Icon className="w-4 h-4 text-slate-500 group-hover:text-indigo-400 transition-colors" />
                </Link>
              ))}
            </div>
          </div>

          {/* Intelligence */}
          <div className="md:col-span-2">
            <h3 className="text-[10.5px] font-bold text-slate-500 mb-4 uppercase tracking-widest">Intelligence</h3>
            <ul className="space-y-2.5">
              {[
                { label: "Resume Analysis", href: "/resume-analysis" },
                { label: "ATS Scoring", href: "#" },
                { label: "Interview Prep", href: "/interview" },
                { label: "Skill Mapping", href: "#" },
              ].map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-[13px] text-slate-500 hover:text-white transition-colors duration-200">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="md:col-span-2">
            <h3 className="text-[10.5px] font-bold text-slate-500 mb-4 uppercase tracking-widest">Company</h3>
            <ul className="space-y-2.5">
              {[
                { label: "About Us", href: "#" },
                { label: "Research", href: "#" },
                { label: "Privacy Policy", href: "#" },
                { label: "Terms of Service", href: "#" },
              ].map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-[13px] text-slate-500 hover:text-white transition-colors duration-200">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div className="md:col-span-2">
            <h3 className="text-[10.5px] font-bold text-slate-500 mb-4 uppercase tracking-widest">Resources</h3>
            <ul className="space-y-2.5">
              {[
                { label: "Documentation", href: "#" },
                { label: "API Access", href: "#" },
                { label: "Help Center", href: "#" },
                { label: "Status", href: "#" },
              ].map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-[13px] text-slate-500 hover:text-white transition-colors duration-200">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[12px] text-slate-600">© 2025 JOBRA. CAREER INTELLIGENCE. ALL RIGHTS RESERVED.</p>
          <div className="flex items-center gap-6">
            <div className="flex gap-4 text-[12px] text-slate-600">
              <span>AI SAFETY COMPLIANT</span>
              <span>·</span>
              <span>DATA PROTECTION 256-BIT</span>
            </div>
            <button
              onClick={scrollToTop}
              className="w-9 h-9 rounded-lg border border-white/8 hover:border-indigo-500/40 flex items-center justify-center transition-all duration-200 group"
              style={{ background: "rgba(255,255,255,0.03)" }}
              aria-label="Back to top"
            >
              <ArrowUp className="w-4 h-4 text-slate-500 group-hover:text-white transition-colors" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
