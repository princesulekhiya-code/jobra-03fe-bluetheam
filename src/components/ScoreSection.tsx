"use client";

import { useRouter } from "next/navigation";
import { Upload, CheckCircle, FileText, Shield, Clock, BarChart3, Lock } from "lucide-react";
import { useState, useRef } from "react";

const STEPS = [
  { num: 1, label: "Upload", desc: "Drop your resume" },
  { num: 2, label: "Analyze", desc: "AI scans your file" },
  { num: 3, label: "Optimize", desc: "Get actionable tips" },
];

export function ScoreSection() {
  const router = useRouter();
  const [isDragging, setIsDragging] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const currentStep = file ? 1 : 0;

  const handleFile = (f: File) => {
    const ext = f.name.toLowerCase();
    if (!ext.endsWith(".pdf") && !ext.endsWith(".docx") && !ext.endsWith(".doc")) {
      setError("Only PDF or DOCX files are accepted");
      return;
    }
    if (f.size > 5 * 1024 * 1024) {
      setError("File size must not exceed 5MB");
      return;
    }
    setError(null);
    setFile(f);
  };

  const handleGoToAnalysis = () => {
    if (!file) return;
    sessionStorage.setItem("pending_resume_name", file.name);
    const reader = new FileReader();
    reader.onload = () => {
      const base64 = reader.result as string;
      sessionStorage.setItem("pending_resume_data", base64);
      router.push("/resume-analysis");
    };
    reader.readAsDataURL(file);
  };

  return (
    <section className="py-24 px-6 relative overflow-hidden" style={{ background: "#040408" }}>
      {/* Wave background — same as hero */}
      <img
        src="/images/hero-bg.png"
        alt=""
        className="absolute left-0 bottom-0 w-[45%] h-[90%] object-contain opacity-30 pointer-events-none select-none rotate-180"
        style={{ objectPosition: "left bottom" }}
      />
      <div className="absolute inset-0 pointer-events-none" style={{ background: "linear-gradient(90deg, rgba(4,4,8,0.3) 0%, rgba(4,4,8,0.7) 40%, rgba(4,4,8,0.9) 100%)" }} />
      <div className="absolute inset-0 pointer-events-none" style={{ background: "linear-gradient(180deg, rgba(4,4,8,0.8) 0%, transparent 30%, transparent 70%, rgba(4,4,8,0.8) 100%)" }} />

      {/* Dot grid */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.12]"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(140,120,255,0.25) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
          maskImage: "radial-gradient(ellipse 60% 50% at 50% 50%, black 20%, transparent 70%)",
          WebkitMaskImage: "radial-gradient(ellipse 60% 50% at 50% 50%, black 20%, transparent 70%)",
        }}
      />

      <div className="max-w-[620px] mx-auto relative z-10">

        {/* Heading */}
        <div className="text-center mb-10">
          <p className="text-[11px] font-bold tracking-[0.3em] uppercase text-slate-400 mb-5">✦ AI-Powered Analysis</p>
          <h2 className="text-3xl md:text-[2.5rem] font-extrabold text-white mb-4 leading-tight" style={{ fontFamily: "var(--font-abhaya)" }}>
            Get your resume score{" "}
            <span style={{ background: "linear-gradient(135deg, #a78bfa, #c4b5fd)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              now!
            </span>
          </h2>
          <p className="text-[14px] text-slate-400 max-w-sm mx-auto leading-relaxed">
            Upload your resume and get an instant ATS compatibility report powered by AI.
          </p>
        </div>

        {/* Steps */}
        <div className="flex items-center justify-center mb-10">
          {STEPS.map((step, i) => (
            <div key={i} className="flex items-center">
              <div className="flex flex-col items-center gap-2">
                <div className={`w-11 h-11 rounded-full flex items-center justify-center text-[13px] font-bold transition-all duration-500`}
                  style={i <= currentStep ? {
                    background: "linear-gradient(135deg, #7c5ef0, #6352dc)",
                    boxShadow: "0 4px 16px rgba(124,94,240,0.35), 0 0 30px rgba(124,94,240,0.1)",
                    color: "white",
                  } : {
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    color: "rgba(255,255,255,0.35)",
                  }}>
                  {i < currentStep ? <CheckCircle className="w-4 h-4" /> : step.num}
                </div>
                <span className={`text-[11px] font-semibold transition-colors duration-300 ${i <= currentStep ? "text-purple-300" : "text-slate-500"}`}>
                  {step.label}
                </span>
                <span className={`text-[10px] hidden sm:block transition-colors duration-300 ${i <= currentStep ? "text-slate-400" : "text-slate-600"}`}>
                  {step.desc}
                </span>
              </div>
              {i < STEPS.length - 1 && (
                <div className="w-20 sm:w-28 h-[2px] mx-3 mb-10 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.06)" }}>
                  <div className={`h-full rounded-full transition-all duration-700 ${i < currentStep ? "w-full" : "w-0"}`}
                    style={{ background: "linear-gradient(90deg, #a78bfa, #7c5ef0)", boxShadow: "0 0 8px rgba(167,139,250,0.4)" }} />
                </div>
              )}
            </div>
          ))}
        </div>

        <input ref={fileInputRef} type="file" accept=".pdf,.doc,.docx" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f); }} />

        {/* Glassmorphic card */}
        <div className="rounded-2xl overflow-hidden mb-5"
          style={{
            background: "rgba(12,12,20,0.6)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(140,120,255,0.1)",
            boxShadow: "0 8px 40px rgba(0,0,0,0.4), 0 0 60px rgba(124,94,240,0.04)",
          }}>
          <div className="absolute top-0 left-0 right-0 h-[1px]" style={{ background: "linear-gradient(90deg, transparent, rgba(167,139,250,0.3), transparent)" }} />

          <div className="p-6">
            {/* Drop zone */}
            <div
              className={`relative rounded-xl border-2 border-dashed p-8 cursor-pointer text-center transition-all duration-300 ${
                isDragging
                  ? "border-purple-400 scale-[1.01]"
                  : file
                  ? "border-purple-500/30"
                  : "border-white/10 hover:border-purple-400/30"
              }`}
              style={{
                background: isDragging
                  ? "rgba(124,94,240,0.08)"
                  : file
                  ? "rgba(124,94,240,0.04)"
                  : "rgba(255,255,255,0.015)",
              }}
              onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(e) => { e.preventDefault(); setIsDragging(false); const f = e.dataTransfer.files[0]; if (f) handleFile(f); }}
              onClick={() => { if (!file) fileInputRef.current?.click(); }}
            >
              {file ? (
                <div>
                  <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4"
                    style={{ background: "rgba(124,94,240,0.12)", border: "1px solid rgba(167,139,250,0.2)" }}>
                    <CheckCircle className="w-7 h-7 text-purple-300" />
                  </div>
                  <p className="text-[16px] font-bold text-white mb-1">Upload Complete!</p>
                  <p className="text-[12px] text-slate-400 mb-4">Your resume is ready for analysis</p>
                  <div className="inline-flex items-center gap-2.5 rounded-xl px-5 py-2.5"
                    style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
                    <FileText className="w-4 h-4 text-purple-300" />
                    <span className="text-[13px] text-slate-200 font-medium">{file.name}</span>
                    <button
                      className="text-slate-500 hover:text-red-400 ml-2 text-xs transition-colors"
                      onClick={(e) => { e.stopPropagation(); setFile(null); setError(null); }}
                    >✕</button>
                  </div>
                </div>
              ) : (
                <>
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5 transition-all duration-300 ${
                    isDragging ? "scale-110" : ""
                  }`}
                    style={{
                      background: isDragging ? "rgba(124,94,240,0.15)" : "rgba(255,255,255,0.04)",
                      border: isDragging ? "1px solid rgba(167,139,250,0.3)" : "1px solid rgba(255,255,255,0.08)",
                    }}>
                    <Upload className={`w-6 h-6 transition-all duration-300 ${isDragging ? "text-purple-300 -translate-y-1" : "text-slate-400"}`} />
                  </div>
                  <p className="text-[15px] font-bold text-white mb-1.5">
                    {isDragging ? "Drop it here!" : "Drop your resume or click to browse"}
                  </p>
                  <p className="text-[12px] text-slate-400">Supports PDF, DOCX up to 5MB</p>
                </>
              )}
            </div>
          </div>

          {/* Privacy + Upload button inside card */}
          <div className="px-6 pb-6">
            {/* Upload button */}
            <button
              onClick={file ? handleGoToAnalysis : () => fileInputRef.current?.click()}
              className="w-full group flex items-center justify-center gap-2 py-3.5 rounded-xl text-[14px] font-bold text-white transition-all duration-200 hover:scale-[1.02] mb-3"
              style={{
                background: "linear-gradient(135deg, #7c5ef0, #6352dc)",
                boxShadow: "0 4px 20px rgba(124,94,240,0.35), 0 0 40px rgba(124,94,240,0.1)",
              }}
            >
              {file ? "Start Analysis →" : "Upload Resume"}
            </button>

            {!file && (
              <div className="flex items-center justify-center gap-1.5">
                <Lock className="w-3 h-3 text-slate-500" />
                <span className="text-[11px] text-slate-500 font-medium">Privacy guaranteed</span>
              </div>
            )}
          </div>
        </div>

        {error && (
          <div className="text-center mb-4 px-4 py-2.5 rounded-xl text-red-300 text-[13px]"
            style={{ background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.15)" }}>
            {error}
          </div>
        )}

        {/* Trust badges */}
        <div className="flex items-center justify-center gap-8 pt-6" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
          {[
            { icon: BarChart3, text: "ATS Compatible" },
            { icon: Shield, text: "256-bit Encrypted" },
            { icon: Clock, text: "Auto-deleted in 24h" },
          ].map(({ icon: Icon, text }, i) => (
            <div key={i} className="flex items-center gap-1.5 text-[11px] text-slate-400 hover:text-slate-300 transition-colors cursor-default">
              <Icon className="w-3.5 h-3.5 text-purple-300" />
              <span>{text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
