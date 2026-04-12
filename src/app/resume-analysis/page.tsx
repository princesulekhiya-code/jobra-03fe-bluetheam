"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Header } from "@/components/Header";
import {
  FileText, CheckCircle, Search, Briefcase, Upload,
  BarChart3, Target, Sparkles, AlertCircle, Loader2, ChevronDown, X,
  Brain, Zap, ShieldCheck, Star,
} from "lucide-react";
import { analyzeGeneral, analyzeWithRole, analyzeWithJD, fetchRoles, type RoleItem } from "@/lib/api";

const analyzeSteps = [
  { icon: FileText,   label: "Parsing your resume",         sub: "Extracting text, structure & sections…" },
  { icon: Brain,      label: "Running AI analysis",          sub: "Matching keywords and checking ATS rules…" },
  { icon: BarChart3,  label: "Calculating ATS score",        sub: "Scoring format, skills & experience…" },
  { icon: ShieldCheck,label: "Generating recommendations",   sub: "Building your personalised action plan…" },
  { icon: Star,       label: "Finalising report",            sub: "Almost there — wrapping up insights…" },
];

function AnalyzingOverlay({ fileName }: { fileName: string }) {
  const [step, setStep] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const stepInterval = setInterval(() => {
      setStep((s) => (s < analyzeSteps.length - 1 ? s + 1 : s));
    }, 2200);
    return () => clearInterval(stepInterval);
  }, []);

  useEffect(() => {
    const target = Math.min(((step + 1) / analyzeSteps.length) * 92, 92);
    const timer = setTimeout(() => setProgress(target), 100);
    return () => clearTimeout(timer);
  }, [step]);

  const current = analyzeSteps[step];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm">
      {/* Soft radial glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-indigo-100/60 dark:bg-indigo-900/40 blur-[100px]" />
      </div>

      <div className="relative w-full max-w-md mx-auto px-6">

        {/* Animated icon ring */}
        <div className="flex justify-center mb-10">
          <div className="relative w-24 h-24">
            {/* Outer spinning ring */}
            <svg className="absolute inset-0 w-full h-full animate-spin" style={{ animationDuration: "3s" }} viewBox="0 0 96 96">
              <circle cx="48" cy="48" r="44" fill="none" stroke="#e0e7ff" strokeWidth="2" />
              <circle cx="48" cy="48" r="44" fill="none" stroke="#6352dc" strokeWidth="2"
                strokeDasharray="60 216" strokeLinecap="round" strokeDashoffset="0" />
            </svg>
            {/* Inner pulse ring */}
            <div className="absolute inset-2 rounded-full bg-indigo-50 dark:bg-indigo-950 border border-indigo-100 dark:border-indigo-800 animate-pulse" />
            {/* Icon center */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-12 h-12 rounded-2xl bg-indigo-600 flex items-center justify-center shadow-[0_4px_20px_rgba(99,82,220,0.4)]">
                <current.icon className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Step text */}
        <div className="text-center mb-8">
          <h2 className="text-[22px] font-extrabold text-slate-900 dark:text-white mb-2 tracking-tight">{current.label}</h2>
          <p className="text-[13px] text-slate-400 dark:text-slate-500 font-medium">{current.sub}</p>
        </div>

        {/* Progress bar */}
        <div className="mb-6">
          <div className="flex justify-between text-[11px] font-semibold text-slate-400 dark:text-slate-500 mb-2">
            <span>Analyzing</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full transition-all duration-700 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Steps list */}
        <div className="space-y-2">
          {analyzeSteps.map((s, i) => {
            const done = i < step;
            const active = i === step;
            return (
              <div key={i} className={`flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-300 ${active ? "bg-indigo-50 dark:bg-indigo-950 border border-indigo-100 dark:border-indigo-800" : "opacity-40"}`}>
                <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${done ? "bg-indigo-600" : active ? "bg-indigo-100 dark:bg-indigo-900 border-2 border-indigo-400" : "bg-slate-100 dark:bg-slate-800"}`}>
                  {done
                    ? <CheckCircle className="w-3.5 h-3.5 text-white" />
                    : active
                    ? <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
                    : <div className="w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-500" />
                  }
                </div>
                <span className={`text-[12px] font-semibold ${active ? "text-slate-800 dark:text-slate-100" : done ? "text-slate-500 dark:text-slate-400" : "text-slate-400 dark:text-slate-500"}`}>{s.label}</span>
                {active && <Zap className="w-3 h-3 text-indigo-400 ml-auto animate-pulse" />}
              </div>
            );
          })}
        </div>

        {/* File name */}
        <div className="mt-8 flex items-center justify-center gap-2 text-[11px] text-slate-400 dark:text-slate-500">
          <FileText className="w-3.5 h-3.5" />
          <span className="truncate max-w-[240px]">{fileName}</span>
        </div>
      </div>
    </div>
  );
}

export default function ResumeAnalysisPage() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [selectedType, setSelectedType] = useState("general");

  const [roles, setRoles] = useState<RoleItem[]>([]);
  const [selectedRoleId, setSelectedRoleId] = useState<number | null>(null);
  const [roleSearch, setRoleSearch] = useState("");
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);
  const roleDropdownRef = useRef<HTMLDivElement>(null);
  const [jdText, setJdText] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (roleDropdownRef.current && !roleDropdownRef.current.contains(e.target as Node)) {
        setRoleDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    fetchRoles()
      .then((data) => setRoles([...data.roles].sort((a, b) => a.title.localeCompare(b.title))))
      .catch(() => {});

    const pendingName = sessionStorage.getItem("pending_resume_name");
    const pendingData = sessionStorage.getItem("pending_resume_data");
    if (pendingName && pendingData) {
      try {
        // Convert base64 data URL to File without fetch() — avoids CSP issues
        const [meta, base64] = pendingData.split(",");
        const mime = meta.match(/:(.*?);/)?.[1] || "application/octet-stream";
        const binary = atob(base64);
        const bytes = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
        const blob = new Blob([bytes], { type: mime });
        const restored = new File([blob], pendingName, { type: mime });
        setFile(restored);
      } catch {
        // ignore restore errors
      } finally {
        sessionStorage.removeItem("pending_resume_name");
        sessionStorage.removeItem("pending_resume_data");
      }
    }
  }, []);

  const handleFile = (f: File) => {
    const ext = f.name.toLowerCase();
    if (!ext.endsWith(".pdf") && !ext.endsWith(".docx") && !ext.endsWith(".doc")) {
      setError("Only PDF or DOCX files are accepted");
      return;
    }
    setError(null);
    setFile(f);
  };

  const handleAnalyze = async () => {
    if (!file) { setError("Please upload a resume first"); return; }
    if (selectedType === "role" && selectedRoleId === null) { setError("Please select a job role"); return; }
    if (selectedType === "jd" && !jdText.trim()) { setError("Please paste a job description"); return; }

    setLoading(true);
    setError(null);
    try {
      let result;
      if (selectedType === "general") {
        result = await analyzeGeneral(file);
      } else if (selectedType === "role") {
        result = await analyzeWithRole(file, selectedRoleId!);
      } else {
        result = await analyzeWithJD(file, jdText);
      }
      sessionStorage.setItem("ats_analysis", JSON.stringify(result));
      router.push("/dashboard");
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") {
        setError("Request timed out. The server took too long to respond. Please try again.");
      } else {
        setError(err instanceof Error ? err.message : "Analysis failed. Please check if the backend is running.");
      }
    } finally {
      setLoading(false);
    }
  };

  const filteredRoles = roles.filter((r) => r.title.toLowerCase().includes(roleSearch.toLowerCase()));

  return (
    <div className="min-h-screen bg-background text-foreground">
      {loading && <AnalyzingOverlay fileName={file?.name ?? "resume"} />}
      <Header />

      <main className="pt-28 pb-20 px-6">
        <div className="max-w-[580px] mx-auto">
          {/* Header */}
          <div className="text-center mb-14">
            <p className="text-[11px] font-bold tracking-[0.3em] uppercase text-slate-400 dark:text-slate-500 mb-8">✦ AI-Powered Analysis</p>
            <h1 className="text-4xl md:text-5xl font-extrabold text-foreground leading-[1.1] mb-4 tracking-tight" style={{ fontFamily: "var(--font-abhaya)" }}>
              Optimize Your Resume for
              <br />
              <span className="text-primary">Success.</span>
            </h1>
            <p className="text-[15px] text-muted-foreground max-w-md mx-auto leading-relaxed">
              Upload your resume and let our AI analyze your compatibility with modern ATS systems and specific job roles.
            </p>
          </div>

          {/* Step 1 - Upload */}
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-6 h-6 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center">
                <span className="text-[10px] font-bold text-primary">1</span>
              </div>
              <span className="text-sm font-semibold text-foreground">Upload Resume</span>
            </div>

            <input ref={fileInputRef} type="file" accept=".pdf,.doc,.docx" className="hidden"
              onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f); }}
            />

            <div
              className={`glow-border-hover relative rounded-2xl p-10 cursor-pointer text-center transition-all duration-300 border-2 border-dashed ${
                isDragging
                  ? "border-primary bg-primary/[0.05]"
                  : file
                  ? "border-primary/30 bg-primary/[0.03]"
                  : "border-border hover:border-muted-foreground/30 hover:bg-card/50"
              }`}
              onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(e) => { e.preventDefault(); setIsDragging(false); const f = e.dataTransfer.files[0]; if (f) handleFile(f); }}
              onClick={() => { if (!file) fileInputRef.current?.click(); }}
            >
              {file ? (
                <>
                  <div className="w-14 h-14 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-7 h-7 text-primary" />
                  </div>
                  <p className="text-[15px] font-semibold text-foreground mb-3">Upload Complete!</p>
                  <div className="inline-flex items-center gap-2 bg-secondary border border-border rounded-lg px-4 py-2">
                    <FileText className="w-4 h-4 text-primary" />
                    <span className="text-[13px] text-foreground">{file.name}</span>
                    <button
                      className="text-muted-foreground hover:text-foreground ml-2 transition-colors"
                      onClick={(e) => { e.stopPropagation(); setFile(null); setError(null); }}
                    >
                      ✕
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <div className={`w-14 h-14 rounded-full border flex items-center justify-center mx-auto mb-5 transition-all duration-300 ${
                    isDragging ? "border-primary bg-primary/10" : "border-border bg-secondary"
                  }`}>
                    <Upload className={`w-5 h-5 transition-colors duration-300 ${isDragging ? "text-primary" : "text-muted-foreground"}`} />
                  </div>
                  <p className="text-[15px] font-semibold text-foreground mb-1">Click to upload or drag and drop</p>
                  <p className="text-[13px] text-muted-foreground/60">PDF, DOC, DOCX (max 5MB)</p>
                </>
              )}
            </div>
          </div>

          {/* Step 2 - Analysis Type */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-6 h-6 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center">
                <span className="text-[10px] font-bold text-primary">2</span>
              </div>
              <span className="text-sm font-semibold text-foreground">Choose Analysis Type</span>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {[
                { id: "general", icon: FileText, title: "General ATS", desc: "Standard scan for keyword density and formatting errors." },
                { id: "role", icon: Briefcase, title: "With Role", desc: "Analyze compatibility for a specific target job title." },
                { id: "jd", icon: Search, title: "With JD", desc: "Deep-dive match against a specific job description." },
              ].map((type) => {
                const isActive = selectedType === type.id;
                return (
                  <button
                    key={type.id}
                    className={`text-left p-4 rounded-xl transition-all duration-300 border-2 ${
                      isActive
                        ? "border-primary/40 bg-primary/[0.06] shadow-[0_0_20px_rgba(152,168,246,0.06)]"
                        : "border-border bg-card/50 hover:border-muted-foreground/20 hover:bg-card/80"
                    }`}
                    onClick={() => setSelectedType(type.id)}
                  >
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 transition-all duration-300 ${
                      isActive ? "bg-primary/15 border border-primary/30" : "bg-secondary border border-border"
                    }`}>
                      <type.icon className={`w-4 h-4 transition-colors duration-300 ${isActive ? "text-primary" : "text-muted-foreground"}`} />
                    </div>
                    <p className={`text-[13px] font-bold mb-1 transition-colors duration-300 ${isActive ? "text-primary" : "text-foreground"}`}>
                      {type.title}
                    </p>
                    <p className="text-[11px] text-muted-foreground leading-relaxed">{type.desc}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Role Selector */}
          {selectedType === "role" && (
            <div className="mb-6" ref={roleDropdownRef}>
              <label className="text-[12px] font-semibold text-muted-foreground mb-2 block tracking-wide uppercase">
                Select Job Role
              </label>
              <div className="relative">
                <div
                  className={`flex items-center gap-2 w-full px-4 py-3 rounded-xl bg-card/50 border text-[13px] cursor-pointer transition-colors ${
                    roleDropdownOpen ? "border-primary/40" : "border-border"
                  }`}
                  onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
                >
                  <Search className="w-4 h-4 text-muted-foreground shrink-0" />
                  {roleDropdownOpen ? (
                    <input
                      autoFocus
                      value={roleSearch}
                      onChange={(e) => setRoleSearch(e.target.value)}
                      onClick={(e) => e.stopPropagation()}
                      placeholder="Search roles..."
                      className="flex-1 bg-transparent text-foreground outline-none placeholder:text-muted-foreground/40 text-[13px]"
                    />
                  ) : (
                    <span className={selectedRoleId !== null ? "text-foreground flex-1" : "text-muted-foreground flex-1"}>
                      {selectedRoleId !== null
                        ? roles.find((r) => r.id === selectedRoleId)?.title ?? "Select role"
                        : "Search & select a role..."}
                    </span>
                  )}
                  {selectedRoleId !== null && !roleDropdownOpen ? (
                    <button
                      onClick={(e) => { e.stopPropagation(); setSelectedRoleId(null); setRoleSearch(""); }}
                      className="text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  ) : (
                    <ChevronDown className={`w-4 h-4 text-muted-foreground shrink-0 transition-transform duration-200 ${roleDropdownOpen ? "rotate-180" : ""}`} />
                  )}
                </div>

                {roleDropdownOpen && (
                  <div className="absolute z-50 top-full left-0 right-0 mt-2 max-h-64 overflow-y-auto rounded-xl bg-card border border-border shadow-[0_8px_30px_rgba(0,0,0,0.5)] custom-scrollbar">
                    {filteredRoles.map((r) => (
                      <button
                        key={r.id}
                        className={`w-full text-left px-4 py-2.5 text-[13px] transition-colors ${
                          selectedRoleId === r.id
                            ? "bg-primary/10 text-primary"
                            : "text-foreground/80 hover:bg-primary/5 hover:text-foreground"
                        }`}
                        onClick={() => {
                          setSelectedRoleId(r.id);
                          setRoleSearch("");
                          setRoleDropdownOpen(false);
                        }}
                      >
                        {r.title}
                      </button>
                    ))}
                    {filteredRoles.length === 0 && (
                      <div className="px-4 py-6 text-center text-[13px] text-muted-foreground">
                        No roles found for &ldquo;{roleSearch}&rdquo;
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* JD Text Area */}
          {selectedType === "jd" && (
            <div className="mb-6">
              <label className="text-[12px] font-semibold text-muted-foreground mb-2 block tracking-wide uppercase">
                Paste Job Description
              </label>
              <textarea
                value={jdText}
                onChange={(e) => setJdText(e.target.value)}
                rows={6}
                placeholder="Paste the job description here..."
                className="w-full px-4 py-3 rounded-xl bg-card/50 border border-border text-foreground text-[13px] outline-none resize-y leading-relaxed placeholder:text-muted-foreground/40 focus:border-primary/40 transition-colors"
              />
            </div>
          )}

          {/* Error */}
          {error && (
            <div className="mb-4 px-4 py-3 rounded-xl bg-destructive/[0.08] border border-destructive/20 text-destructive text-[13px] text-center flex items-center justify-center gap-2">
              <AlertCircle className="w-4 h-4" />
              {error}
            </div>
          )}

          <div className="h-[1px] bg-gradient-to-r from-transparent via-border to-transparent mb-7" />

          {/* Analyze Button */}
          <div className="text-center mb-4">
            <button
              onClick={handleAnalyze}
              disabled={loading || !file}
              className={`inline-flex items-center gap-2.5 px-12 py-3.5 rounded-xl text-sm font-bold transition-all duration-200 ${
                loading
                  ? "bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-not-allowed"
                  : "bg-indigo-600 text-white shadow-[0_4px_16px_rgba(99,82,220,0.35)] hover:bg-indigo-700 hover:shadow-[0_6px_24px_rgba(99,82,220,0.45)] hover:scale-[1.02] active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed"
              }`}
            >
              {loading && <Loader2 className="w-4 h-4 animate-spin" />}
              {loading ? "Analyzing..." : "Start Analysis →"}
            </button>
          </div>

          <p className="text-center text-[12px] text-muted-foreground/60 flex items-center justify-center gap-1.5">
            <AlertCircle className="w-3.5 h-3.5" />
            Login required to save progress and access historical scans.
          </p>
        </div>

        {/* Bottom Features */}
        <div className="max-w-3xl mx-auto mt-20">
          <div className="h-[1px] bg-gradient-to-r from-transparent via-border to-transparent mb-12" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Search, title: "Keyword Analysis", desc: "Find missing industry terms and professional buzzwords." },
              { icon: BarChart3, title: "ATS Compatibility", desc: "Verify if your resume format is readable by top systems." },
              { icon: Target, title: "Role Matching", desc: "Score your experience against specific market demands." },
              { icon: Sparkles, title: "Smart Suggestions", desc: "AI-driven bullet point improvements and formatting tips." },
            ].map((f, i) => (
              <div key={i} className="text-center group">
                <div className="w-11 h-11 rounded-full bg-primary/[0.07] border border-primary/10 flex items-center justify-center mx-auto mb-3 group-hover:bg-primary/[0.12] group-hover:border-primary/20 transition-all duration-300">
                  <f.icon className="w-5 h-5 text-primary" />
                </div>
                <p className="text-[12px] font-bold text-foreground mb-1.5">{f.title}</p>
                <p className="text-[11px] text-muted-foreground leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </main>

      <footer className="border-t border-border px-6 py-5">
        <div className="max-w-3xl mx-auto flex justify-between items-center flex-wrap gap-3">
          <div className="flex items-center gap-5 text-[11px] text-muted-foreground/60">
            <span>© 2025 JOBRA Intelligence</span>
            <Link href="#" className="hover:text-muted-foreground transition-colors">Privacy</Link>
            <Link href="#" className="hover:text-muted-foreground transition-colors">Terms</Link>
          </div>
          <span className="text-[11px] text-muted-foreground/40 font-mono">v2.43</span>
        </div>
      </footer>
    </div>
  );
}
