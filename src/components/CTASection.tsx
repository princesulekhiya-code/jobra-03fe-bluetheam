"use client";

import Link from "next/link";
import { CheckCircle2, ArrowRight, Upload, BarChart3, Shield, Star } from "lucide-react";

export function CTASection() {
  return (
    <section className="py-20 px-6 relative overflow-hidden" style={{ background: "#040408" }}>
      <div className="absolute inset-0 pointer-events-none opacity-[0.12]"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(140,120,255,0.25) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          maskImage: "radial-gradient(ellipse 60% 50% at 50% 50%, black 20%, transparent 70%)",
          WebkitMaskImage: "radial-gradient(ellipse 60% 50% at 50% 50%, black 20%, transparent 70%)",
        }}
      />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] rounded-full pointer-events-none opacity-40"
        style={{ background: "radial-gradient(ellipse, rgba(124,94,240,0.06) 0%, transparent 70%)" }}
      />

      <div className="max-w-3xl mx-auto relative z-10 text-center">

        <p className="text-[11px] font-bold tracking-[0.3em] uppercase text-slate-400 mb-6">
          ✦ Start Free Today
        </p>

        <h2 className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-5" style={{ fontFamily: "var(--font-abhaya)" }}>
          Ready to Engineer Your
          <br />
          <span style={{ background: "linear-gradient(135deg, #6352dc 0%, #8b5cf6 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
            Next Career Move?
          </span>
        </h2>

        <p className="text-[15px] text-slate-400 max-w-[500px] mx-auto mb-10 leading-relaxed">
          Stop guessing and start performing. Upload your resume today and let JOBRA&apos;s AI Intelligence handle the rest.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center mb-12">
          <Link
            href="/resume-analysis"
            className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-white text-[14px] font-bold transition-all duration-200 hover:scale-[1.02]"
            style={{
              background: "linear-gradient(135deg, #7c5ef0, #6352dc)",
              boxShadow: "0 4px 20px rgba(124,94,240,0.35), 0 0 40px rgba(124,94,240,0.1)",
            }}
          >
            <Upload className="w-4 h-4" />
            Analyze My Resume Now
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
          <Link
            href="/dashboard"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-slate-200 text-[14px] font-semibold border border-white/10 hover:border-white/20 hover:bg-white/5 transition-all duration-200"
          >
            View Demo
          </Link>
        </div>

        <div className="grid grid-cols-3 gap-4 max-w-sm mx-auto pt-8 border-t border-white/10 mb-10">
          {[
            { value: "FORTUNE 500", label: "Companies" },
            { value: "TRUSTED", label: "AI Labs" },
            { value: "ISO", label: "Certified" },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-[11px] font-bold text-slate-300 tracking-wide">{stat.value}</div>
              <div className="text-[10px] text-slate-500 uppercase tracking-wider mt-0.5 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
