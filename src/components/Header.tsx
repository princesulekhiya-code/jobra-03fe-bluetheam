"use client";

import Link from "next/link";
import { Menu, X, ChevronDown, FileSearch, FileText, Mic, Briefcase, Zap, Crown, Building2, Users, Lightbulb, Award, ArrowRight } from "lucide-react";
import { useState, useEffect, useRef } from "react";

const SERVICE_ITEMS = [
  { label: "Resume Analysis", href: "/resume-analysis", desc: "AI-powered ATS score & optimization", icon: FileSearch },
  { label: "Resume Builder", href: "/resume-builder", desc: "Build ATS-friendly professional resumes", icon: FileText },
  { label: "Interview Prep", href: "/interview", desc: "AI mock interview simulator", icon: Mic },
  { label: "Job Matching", href: "/job-matches", desc: "Smart role compatibility scoring", icon: Briefcase },
];

const PRICE_ITEMS = [
  { label: "Free", href: "#pricing", desc: "Basic ATS analysis, 3 scans/month", icon: Zap, tag: "Current" },
  { label: "Pro", href: "#pricing", desc: "Unlimited scans, AI resume builder", icon: Crown, tag: "$19/mo" },
  { label: "Enterprise", href: "#pricing", desc: "Team analytics, priority support", icon: Building2, tag: "Custom" },
];

const ABOUT_ITEMS = [
  { label: "About Us", href: "#about", desc: "Our mission to revolutionize hiring", icon: Users },
  { label: "How It Works", href: "#features", desc: "See JOBRA's AI engine in action", icon: Lightbulb },
  { label: "Success Stories", href: "#testimonials", desc: "Real results from real professionals", icon: Award },
];

function NavDropdown({ trigger, children }: { trigger: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const timeout = useRef<NodeJS.Timeout>();

  const enter = () => { clearTimeout(timeout.current); setOpen(true); };
  const leave = () => { timeout.current = setTimeout(() => setOpen(false), 120); };

  useEffect(() => () => clearTimeout(timeout.current), []);

  return (
    <div className="relative" onMouseEnter={enter} onMouseLeave={leave}>
      <button
        className={`flex items-center gap-1 text-[14px] font-medium transition-colors duration-200 ${
          open ? "text-white" : "text-[#8a8f98] hover:text-white"
        }`}
      >
        {trigger}
        <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>

      <div
        className={`absolute top-full left-1/2 -translate-x-1/2 pt-3 z-50 transition-all duration-200 ${
          open ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-1 pointer-events-none"
        }`}
      >
        <div className="w-[300px] rounded-xl border border-white/[0.06] py-1.5" style={{ background: "#111116" }}>
          {children}
        </div>
      </div>
    </div>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (href: string) => {
    setMobileOpen(false);
    if (!href.startsWith("#")) return;
    document.getElementById(href.replace("#", ""))?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "border-b border-white/[0.04]" : "border-b border-transparent"
      }`}
      style={{ background: scrolled ? "rgba(4,4,8,0.92)" : "rgba(4,4,8,0.7)", backdropFilter: "blur(12px)" }}
    >
      <div className="w-full max-w-[1200px] mx-auto px-5 md:px-8 h-[56px] flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0 group">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="opacity-90 group-hover:opacity-100 transition-opacity">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15l-1-1 4-4-4-4 1-1 5 5-5 5z" fill="white" fillOpacity="0.85" />
          </svg>
        </Link>

        {/* Center nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {/* Services dropdown */}
          <NavDropdown trigger="Services">
            {SERVICE_ITEMS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="flex items-center gap-3 px-4 py-2.5 hover:bg-white/[0.04] transition-colors group"
              >
                <div className="w-7 h-7 rounded-lg bg-white/[0.04] flex items-center justify-center shrink-0">
                  <item.icon className="w-3.5 h-3.5 text-[#6a6f7a] group-hover:text-white transition-colors" />
                </div>
                <div>
                  <span className="text-[13px] font-medium text-[#c8cad0] group-hover:text-white transition-colors block">{item.label}</span>
                  <span className="text-[11px] text-[#52565e]">{item.desc}</span>
                </div>
              </Link>
            ))}
          </NavDropdown>

          {/* Price dropdown */}
          <NavDropdown trigger="Price">
            {PRICE_ITEMS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => scrollTo(item.href)}
                className="flex items-center gap-3 px-4 py-2.5 hover:bg-white/[0.04] transition-colors group"
              >
                <div className="w-7 h-7 rounded-lg bg-white/[0.04] flex items-center justify-center shrink-0">
                  <item.icon className="w-3.5 h-3.5 text-[#6a6f7a] group-hover:text-white transition-colors" />
                </div>
                <div className="flex-1">
                  <span className="text-[13px] font-medium text-[#c8cad0] group-hover:text-white transition-colors block">{item.label}</span>
                  <span className="text-[11px] text-[#52565e]">{item.desc}</span>
                </div>
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white/[0.04] text-[#8a8f98] border border-white/[0.06]">{item.tag}</span>
              </Link>
            ))}
          </NavDropdown>

          {/* About dropdown */}
          <NavDropdown trigger="About">
            {ABOUT_ITEMS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => scrollTo(item.href)}
                className="flex items-center gap-3 px-4 py-2.5 hover:bg-white/[0.04] transition-colors group"
              >
                <div className="w-7 h-7 rounded-lg bg-white/[0.04] flex items-center justify-center shrink-0">
                  <item.icon className="w-3.5 h-3.5 text-[#6a6f7a] group-hover:text-white transition-colors" />
                </div>
                <div>
                  <span className="text-[13px] font-medium text-[#c8cad0] group-hover:text-white transition-colors block">{item.label}</span>
                  <span className="text-[11px] text-[#52565e]">{item.desc}</span>
                </div>
              </Link>
            ))}
          </NavDropdown>
        </nav>

        {/* Right side: Login + Get Started */}
        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="/login"
            className="text-[13.5px] font-medium text-[#8a8f98] hover:text-white transition-colors duration-200"
          >
            Login
          </Link>
          <Link
            href="/login"
            className="flex items-center gap-1.5 px-5 py-[7px] rounded-full text-[13px] font-semibold text-[#0a0a0f] transition-all duration-200 hover:opacity-90"
            style={{ background: "#e8e8ec" }}
          >
            Get Started
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          className="lg:hidden text-[#8a8f98] hover:text-white p-2 rounded-lg transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`lg:hidden overflow-hidden transition-all duration-300 ${mobileOpen ? "max-h-[80vh] opacity-100" : "max-h-0 opacity-0"}`}>
        <div className="border-t border-white/[0.04] px-5 pb-5 pt-3" style={{ background: "#070710" }}>
          <MobileSection title="Services" items={SERVICE_ITEMS} onClose={() => setMobileOpen(false)} />
          <MobileSection title="Price" items={PRICE_ITEMS} onClose={() => setMobileOpen(false)} scrollTo={scrollTo} />
          <MobileSection title="About" items={ABOUT_ITEMS} onClose={() => setMobileOpen(false)} scrollTo={scrollTo} />
          <div className="flex gap-2 mt-4 pt-3 border-t border-white/[0.04]">
            <Link
              href="/login"
              className="flex-1 text-center text-[13.5px] font-medium text-[#c8cad0] py-2.5 rounded-full border border-white/[0.06] hover:bg-white/[0.04] transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              Login
            </Link>
            <Link
              href="/login"
              className="flex-1 text-center text-[13px] font-semibold py-2.5 rounded-full text-[#0a0a0f]"
              style={{ background: "#e8e8ec" }}
              onClick={() => setMobileOpen(false)}
            >
              Get Started
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}

function MobileSection({ title, items, onClose, scrollTo }: {
  title: string;
  items: { label: string; href: string; desc: string; icon: React.ComponentType<{ className?: string }> }[];
  onClose: () => void;
  scrollTo?: (href: string) => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-white/[0.04]">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full text-[14px] font-medium text-[#c8cad0] px-3 py-3 transition-colors"
      >
        {title}
        <ChevronDown className={`w-4 h-4 text-[#52565e] transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${open ? "max-h-[400px] opacity-100 pb-2" : "max-h-0 opacity-0"}`}>
        {items.map((child) => (
          <Link
            key={child.label}
            href={child.href}
            onClick={() => { onClose(); scrollTo?.(child.href); }}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-white/[0.04] transition-colors"
          >
            <child.icon className="w-4 h-4 text-[#6a6f7a]" />
            <div>
              <span className="text-[13px] font-medium text-[#c8cad0] block">{child.label}</span>
              <span className="text-[11px] text-[#52565e]">{child.desc}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
