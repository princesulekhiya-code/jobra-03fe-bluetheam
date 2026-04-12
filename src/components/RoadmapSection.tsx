"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  FileSearch, FileText, Briefcase, Send, Mic,
  CheckCircle2, ArrowRight, Sparkles, Clock,
} from "lucide-react";

const phases = [
  {
    num: "01",
    label: "Phase 1",
    title: "Resume Analysis",
    subtitle: "Instant ATS Score & Feedback",
    icon: FileSearch,
    color: "#6352dc",
    glowColor: "99, 82, 220",
    status: "Live",
    features: [
      "Upload resume with or without Job Description",
      "Select target Job Role for tailored analysis",
      "Extract resume text, skills & job history",
      "Compare against JD, Job Role or standalone",
      "Generate ATS score & improvement suggestions",
    ],
    href: "/resume-analysis",
    cta: "Try Now",
  },
  {
    num: "02",
    label: "Phase 2",
    title: "Resume Correction",
    subtitle: "AI-Powered Resume Rewriting",
    icon: FileText,
    color: "#0ea5e9",
    glowColor: "14, 165, 233",
    status: "Live",
    features: [
      "Improve grammar, structure & formatting",
      "Auto-suggest power words & better descriptions",
      "Provide ATS-friendly professional templates",
      "One-click AI resume upgrade",
      "Export as polished PDF",
    ],
    href: "/resume-builder",
    cta: "Build Resume",
  },
  {
    num: "03",
    label: "Phase 3",
    title: "Job Suggestions",
    subtitle: "Smart Job Matching Engine",
    icon: Briefcase,
    color: "#f59e0b",
    glowColor: "245, 158, 11",
    status: "Live",
    features: [
      "Suggest jobs based on skills & experience",
      "Compatibility score for each job role",
      "Redirect users to relevant job postings",
      "Filter by location, salary & industry",
      "Save and track applied positions",
    ],
    href: "/job-matches",
    cta: "Find Jobs",
  },
  {
    num: "04",
    label: "Phase 4",
    title: "Direct Job Apply",
    subtitle: "One-Click Apply & Auto-Fill",
    icon: Send,
    color: "#10b981",
    glowColor: "16, 185, 129",
    status: "Coming Soon",
    features: [
      "Allow one-click apply to jobs",
      "Auto-fill job applications from resume data",
      "Track application status in real-time",
      "Smart follow-up reminders",
      "Application history dashboard",
    ],
    href: "/job-matches",
    cta: "Explore",
  },
  {
    num: "05",
    label: "Phase 5",
    title: "Interview Prep",
    subtitle: "AI Interview Coach",
    icon: Mic,
    color: "#ec4899",
    glowColor: "236, 72, 153",
    status: "Coming Soon",
    features: [
      "AI voice assistant for interview preparation",
      "Role-specific question generation",
      "Real-time scoring on answers & delivery",
      "Generate performance reports with suggestions",
      "Interview question bank by experience level",
    ],
    href: "/interview",
    cta: "Practice",
  },
];

export function RoadmapSection() {
  const [activePhase, setActivePhase] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [progressWidth, setProgressWidth] = useState(0);

  const phase = phases[activePhase];
  const Icon = phase.icon;
  const isLive = phase.status === "Live";

  const goToPhase = useCallback((idx: number) => {
    if (idx === activePhase) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setActivePhase(idx);
      setProgressWidth(0);
      setTimeout(() => setIsTransitioning(false), 50);
    }, 250);
  }, [activePhase]);

  useEffect(() => {
    setProgressWidth(0);
    const t = setTimeout(() => setProgressWidth(100), 100);
    return () => clearTimeout(t);
  }, [activePhase]);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setActivePhase(prev => (prev + 1) % phases.length);
        setProgressWidth(0);
        setTimeout(() => setIsTransitioning(false), 50);
      }, 250);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-28 px-6 relative overflow-hidden" style={{ background: "linear-gradient(180deg, #06060c 0%, #0a0a16 50%, #06060c 100%)" }}>
      {/* BG effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-[0.15]"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(99,82,220,0.3) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
            maskImage: "radial-gradient(ellipse 70% 50% at 50% 50%, black 20%, transparent 70%)",
            WebkitMaskImage: "radial-gradient(ellipse 70% 50% at 50% 50%, black 20%, transparent 70%)",
          }}
        />
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full"
          style={{ background: `radial-gradient(circle, rgba(${phase.glowColor}, 0.06) 0%, transparent 70%)`, transition: "background 1s ease" }}
        />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full"
          style={{ background: `radial-gradient(circle, rgba(${phase.glowColor}, 0.04) 0%, transparent 70%)`, transition: "background 1s ease" }}
        />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">

        {/* Heading */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/[0.06] bg-white/[0.03] mb-6">
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-slate-400">Product Roadmap</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-5 leading-tight" style={{ fontFamily: "var(--font-abhaya)" }}>
            From resume to{" "}
            <span className="relative inline-block">
              <span style={{ background: "linear-gradient(135deg, #6352dc 0%, #a78bfa 50%, #6352dc 100%)", backgroundSize: "200% 200%", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}
                className="animate-[shimmerText_3s_ease_infinite]"
              >
                dream job
              </span>
              <span className="absolute -bottom-1 left-0 right-0 h-[2px] rounded-full" style={{ background: "linear-gradient(90deg, transparent, #6352dc, transparent)" }} />
            </span>
          </h2>
          <p className="text-[15px] text-slate-400 max-w-lg mx-auto leading-relaxed">
            5 powerful phases — from resume analysis to AI interview coaching — all in one platform.
          </p>
        </div>

        {/* Timeline stepper */}
        <div className="relative flex items-center justify-between max-w-3xl mx-auto mb-14 px-4">
          {/* Connecting line */}
          <div className="absolute top-1/2 left-[8%] right-[8%] h-[2px] -translate-y-1/2 bg-white/[0.06] rounded-full" />
          <div className="absolute top-1/2 left-[8%] h-[2px] -translate-y-1/2 rounded-full transition-all duration-700"
            style={{
              width: `${(activePhase / (phases.length - 1)) * 84}%`,
              background: `linear-gradient(90deg, #6352dc, ${phase.color})`,
              boxShadow: `0 0 12px rgba(${phase.glowColor}, 0.4)`,
            }}
          />

          {phases.map((p, i) => {
            const PIcon = p.icon;
            const isActive = i === activePhase;
            const isPast = i < activePhase;
            const isLivePhase = p.status === "Live";

            return (
              <button
                key={i}
                onClick={() => goToPhase(i)}
                className="relative z-10 flex flex-col items-center gap-2 group"
              >
                <div
                  className="w-11 h-11 md:w-12 md:h-12 rounded-2xl flex items-center justify-center transition-all duration-500 border"
                  style={{
                    background: isActive ? p.color : isPast ? `rgba(${p.glowColor}, 0.15)` : "rgba(255,255,255,0.03)",
                    borderColor: isActive ? p.color : isPast ? `rgba(${p.glowColor}, 0.3)` : "rgba(255,255,255,0.06)",
                    boxShadow: isActive ? `0 0 24px rgba(${p.glowColor}, 0.35), 0 0 8px rgba(${p.glowColor}, 0.2)` : "none",
                    transform: isActive ? "scale(1.1)" : "scale(1)",
                  }}
                >
                  <PIcon className="w-5 h-5 transition-colors duration-300" style={{ color: isActive ? "white" : isPast ? p.color : "rgba(255,255,255,0.3)" }} />
                </div>

                <div className="flex flex-col items-center">
                  <span className="text-[10px] font-bold tracking-wider transition-colors duration-300 hidden md:block"
                    style={{ color: isActive ? p.color : "rgba(255,255,255,0.25)" }}>
                    {p.num}
                  </span>
                  {isLivePhase && (
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 mt-1 md:hidden" style={{ boxShadow: "0 0 6px rgba(74,222,128,0.6)" }} />
                  )}
                </div>

                {isActive && (
                  <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[5px] border-r-[5px] border-b-[6px] border-l-transparent border-r-transparent"
                    style={{ borderBottomColor: `rgba(${phase.glowColor}, 0.15)` }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Main content card */}
        <div
          className={`relative rounded-3xl overflow-hidden transition-all duration-500 ${isTransitioning ? "opacity-0 translate-y-3" : "opacity-100 translate-y-0"}`}
          style={{
            background: "rgba(12, 12, 20, 0.6)",
            backdropFilter: "blur(20px)",
            border: `1px solid rgba(${phase.glowColor}, 0.15)`,
            boxShadow: `0 0 60px rgba(${phase.glowColor}, 0.05), 0 4px 30px rgba(0,0,0,0.3)`,
          }}
        >
          {/* Animated top border glow */}
          <div className="absolute top-0 left-0 right-0 h-[1px]"
            style={{ background: `linear-gradient(90deg, transparent, rgba(${phase.glowColor}, 0.6), transparent)` }}
          />

          <div className="p-8 md:p-10">
            <div className="grid md:grid-cols-2 gap-10 items-start">

              {/* Left — Phase details */}
              <div>
                <div className="flex items-center gap-4 mb-7">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center relative"
                    style={{
                      background: `linear-gradient(135deg, ${phase.color}, rgba(${phase.glowColor}, 0.7))`,
                      boxShadow: `0 8px 24px rgba(${phase.glowColor}, 0.3)`,
                    }}
                  >
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <span className="text-[11px] font-bold uppercase tracking-[0.15em]" style={{ color: phase.color }}>{phase.label}</span>
                      <span className={`inline-flex items-center gap-1.5 text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${
                        isLive
                          ? "bg-green-500/10 text-green-400 border-green-500/20"
                          : "bg-amber-500/10 text-amber-400 border-amber-500/20"
                      }`}>
                        {isLive ? <CheckCircle2 className="w-2.5 h-2.5" /> : <Clock className="w-2.5 h-2.5" />}
                        {phase.status}
                      </span>
                    </div>
                    <h3 className="text-2xl font-extrabold text-white leading-tight">{phase.title}</h3>
                    <p className="text-[13px] text-slate-400 mt-0.5">{phase.subtitle}</p>
                  </div>
                </div>

                <ul className="space-y-3.5 mb-8">
                  {phase.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-3 group/feat"
                      style={{ animationDelay: `${i * 80}ms` }}>
                      <div
                        className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 transition-all duration-300"
                        style={{ background: `rgba(${phase.glowColor}, 0.12)`, border: `1px solid rgba(${phase.glowColor}, 0.2)` }}
                      >
                        <CheckCircle2 className="w-3 h-3" style={{ color: phase.color }} />
                      </div>
                      <span className="text-[13.5px] text-slate-300 leading-snug group-hover/feat:text-white transition-colors duration-200">{feat}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href={phase.href}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl text-[13px] font-bold text-white transition-all duration-300 hover:scale-[1.04] hover:gap-3.5 group/cta"
                  style={{
                    background: `linear-gradient(135deg, ${phase.color}, rgba(${phase.glowColor}, 0.8))`,
                    boxShadow: `0 4px 20px rgba(${phase.glowColor}, 0.3), 0 0 40px rgba(${phase.glowColor}, 0.1)`,
                  }}
                >
                  {phase.cta}
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/cta:translate-x-0.5" />
                </Link>
              </div>

              {/* Right — Progress tracker + Stats */}
              <div className="space-y-4">
                <div className="rounded-2xl p-5 border border-white/[0.06] bg-white/[0.02]">
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-5">Platform Progress</p>

                  {phases.map((p, i) => {
                    const PIcon = p.icon;
                    const isSelected = i === activePhase;
                    const isDone = p.status === "Live";

                    return (
                      <button
                        key={i}
                        onClick={() => goToPhase(i)}
                        className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl mb-1.5 transition-all duration-300 text-left group/item ${
                          isSelected ? "" : "hover:bg-white/[0.03]"
                        }`}
                        style={isSelected ? {
                          background: `rgba(${p.glowColor}, 0.06)`,
                          border: `1px solid rgba(${p.glowColor}, 0.15)`,
                        } : { border: "1px solid transparent" }}
                      >
                        <div
                          className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300"
                          style={{
                            background: isSelected ? p.color : `rgba(${p.glowColor}, 0.08)`,
                            boxShadow: isSelected ? `0 4px 12px rgba(${p.glowColor}, 0.25)` : "none",
                          }}
                        >
                          <PIcon className="w-4 h-4" style={{ color: isSelected ? "white" : p.color }} />
                        </div>

                        <div className="flex-1 min-w-0">
                          <span className={`text-[12.5px] font-semibold block truncate transition-colors duration-300 ${
                            isSelected ? "text-white" : "text-slate-400 group-hover/item:text-slate-300"
                          }`}>
                            {p.title}
                          </span>
                          <div className="flex items-center gap-2 mt-1.5">
                            <div className="flex-1 h-1 rounded-full overflow-hidden" style={{ background: `rgba(${p.glowColor}, 0.1)` }}>
                              <div
                                className="h-full rounded-full transition-all duration-1000 ease-out"
                                style={{
                                  width: isDone
                                    ? (isSelected ? `${progressWidth}%` : "100%")
                                    : (isSelected ? `${progressWidth * 0.35}%` : "35%"),
                                  background: `linear-gradient(90deg, ${p.color}, rgba(${p.glowColor}, 0.6))`,
                                  boxShadow: isDone ? `0 0 8px rgba(${p.glowColor}, 0.4)` : "none",
                                }}
                              />
                            </div>
                            <span className="text-[9px] font-bold shrink-0" style={{ color: isDone ? p.color : "rgba(255,255,255,0.25)" }}>
                              {isDone ? "100%" : "Soon"}
                            </span>
                          </div>
                        </div>

                        <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                          isDone ? "" : ""
                        }`}
                          style={{
                            background: isDone ? `rgba(74, 222, 128, 0.1)` : "rgba(255,255,255,0.04)",
                            border: isDone ? "1px solid rgba(74, 222, 128, 0.2)" : "1px solid rgba(255,255,255,0.06)",
                          }}
                        >
                          {isDone
                            ? <CheckCircle2 className="w-3.5 h-3.5 text-green-400" />
                            : <Clock className="w-3 h-3 text-slate-600" />
                          }
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { val: "3/5", label: "Phases Live", icon: "🚀" },
                    { val: "12K+", label: "Users", icon: "👥" },
                    { val: "Free", label: "To Start", icon: "✨" },
                  ].map((s, i) => (
                    <div key={i}
                      className="rounded-xl p-3.5 text-center border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/[0.1] transition-all duration-300 group/stat"
                    >
                      <div className="text-sm mb-1">{s.icon}</div>
                      <div className="text-lg font-extrabold text-white group-hover/stat:scale-105 transition-transform duration-300">{s.val}</div>
                      <div className="text-[9px] text-slate-500 font-medium mt-0.5 uppercase tracking-wider">{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom dots */}
        <div className="flex items-center justify-center gap-2 mt-8">
          {phases.map((p, i) => (
            <button
              key={i}
              onClick={() => goToPhase(i)}
              className="rounded-full transition-all duration-500 hover:opacity-80"
              style={{
                width: i === activePhase ? "32px" : "8px",
                height: "8px",
                background: i === activePhase
                  ? `linear-gradient(90deg, ${p.color}, rgba(${p.glowColor}, 0.6))`
                  : i < activePhase ? `rgba(${p.glowColor}, 0.3)` : "rgba(255,255,255,0.08)",
                boxShadow: i === activePhase ? `0 0 10px rgba(${p.glowColor}, 0.4)` : "none",
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
