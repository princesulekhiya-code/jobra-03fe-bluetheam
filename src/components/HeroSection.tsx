"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Upload, ArrowRight, FileText, CloudUpload, CheckCircle2, File, X, Star, Shield } from "lucide-react";

function HeroBackground() {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 bg-[#040408]" />

      {/* Wave image — right side, flowing from center to bottom-right */}
      <img
        src="/images/hero-bg.png"
        alt=""
        className="absolute right-0 top-[10%] w-[50%] h-[100%] object-contain opacity-70 pointer-events-none select-none"
        style={{ objectPosition: "right center" }}
      />

      {/* Fade overlay — darken left for text readability */}
      <div className="absolute inset-0 pointer-events-none" style={{ background: "linear-gradient(90deg, rgba(4,4,8,0.9) 0%, rgba(4,4,8,0.6) 35%, rgba(4,4,8,0.15) 65%, rgba(4,4,8,0.3) 100%)" }} />
      <div className="absolute inset-0 pointer-events-none" style={{ background: "linear-gradient(180deg, rgba(4,4,8,0.5) 0%, transparent 30%, transparent 70%, rgba(4,4,8,0.85) 100%)" }} />

      {/* Dot grid */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.15]"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(140,120,255,0.25) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
          maskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 80%)",
        }} />
    </div>
  );
}

const JOB_TITLES = [
  "Frontend Developer",
  "Data Scientist",
  "Product Manager",
  "UX Designer",
  "Cloud Architect",
  "DevOps Engineer",
  "Machine Learning Engineer",
  "Full Stack Developer",
];

function TypingText() {
  const [titleIdx, setTitleIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [pause, setPause] = useState(false);

  useEffect(() => {
    if (pause) {
      const t = setTimeout(() => { setDeleting(true); setPause(false); }, 1800);
      return () => clearTimeout(t);
    }
    const target = JOB_TITLES[titleIdx];
    if (!deleting) {
      if (displayed.length < target.length) {
        const t = setTimeout(() => setDisplayed(target.slice(0, displayed.length + 1)), 60);
        return () => clearTimeout(t);
      } else {
        setPause(true);
      }
    } else {
      if (displayed.length > 0) {
        const t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 35);
        return () => clearTimeout(t);
      } else {
        setDeleting(false);
        setTitleIdx((i) => (i + 1) % JOB_TITLES.length);
      }
    }
  }, [displayed, deleting, pause, titleIdx]);

  return (
    <span className="relative inline-block">
      <span style={{ background: "linear-gradient(135deg, #a78bfa 0%, #c4b5fd 40%, #818cf8 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
        {displayed}
      </span>
      <span className="inline-block w-[2px] h-[0.85em] bg-purple-300 ml-0.5 align-middle animate-pulse" />
    </span>
  );
}

function AnimatedCounter({ target, suffix = "", label }: { target: number; suffix?: string; label: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        let start = 0;
        const step = Math.ceil(target / 40);
        const timer = setInterval(() => {
          start += step;
          if (start >= target) { setCount(target); clearInterval(timer); }
          else setCount(start);
        }, 30);
        observer.disconnect();
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div ref={ref} className="text-center">
      <div className="text-2xl font-bold text-white tabular-nums">{count.toLocaleString()}{suffix}</div>
      <div className="text-[11px] text-slate-400 mt-0.5 font-medium">{label}</div>
    </div>
  );
}

function ResumeDropZone({ visible }: { visible: boolean }) {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploaded, setIsUploaded] = useState(false);

  const ACCEPTED = ".pdf,.doc,.docx";
  const MAX_SIZE = 10 * 1024 * 1024;

  const handleFile = useCallback((f: File) => {
    const ext = f.name.split(".").pop()?.toLowerCase() || "";
    if (!["pdf", "doc", "docx"].includes(ext)) return;
    if (f.size > MAX_SIZE) return;
    setFile(f);
    setUploadProgress(0);
    setIsUploaded(false);

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result as string;
      sessionStorage.setItem("pending_resume_name", f.name);
      try {
        sessionStorage.setItem("pending_resume_data", dataUrl);
      } catch {
        console.warn("SessionStorage quota exceeded, storing name only");
      }
    };
    reader.readAsDataURL(f);

    let prog = 0;
    const interval = setInterval(() => {
      prog += Math.random() * 25 + 10;
      if (prog >= 100) {
        prog = 100;
        clearInterval(interval);
        setIsUploaded(true);
        setTimeout(() => router.push("/resume-analysis"), 1200);
      }
      setUploadProgress(Math.min(prog, 100));
    }, 200);
  }, [router]);

  const onDragOver = useCallback((e: React.DragEvent) => { e.preventDefault(); setIsDragging(true); }, []);
  const onDragLeave = useCallback((e: React.DragEvent) => { e.preventDefault(); setIsDragging(false); }, []);
  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault(); setIsDragging(false);
    const f = e.dataTransfer.files?.[0];
    if (f) handleFile(f);
  }, [handleFile]);
  const onFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) handleFile(f);
  }, [handleFile]);
  const removeFile = useCallback(() => {
    setFile(null); setUploadProgress(0); setIsUploaded(false);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }, []);

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(1) + " MB";
  };

  return (
    <div className={`transition-all duration-700 delay-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
      <div className="rounded-2xl overflow-hidden"
        style={{
          background: "linear-gradient(135deg, rgba(15,15,25,0.95), rgba(12,12,20,0.98))",
          boxShadow: "0 8px 40px rgba(0,0,0,0.5), 0 0 80px rgba(99,82,220,0.06)",
          border: "1px solid rgba(140,120,255,0.12)",
        }}>
        <div className="px-5 py-3 flex items-center justify-between" style={{ borderBottom: "1px solid rgba(140,120,255,0.08)" }}>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, #7c5ef0, #6352dc)", boxShadow: "0 4px 14px rgba(124,94,240,0.35)" }}>
              <FileText className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="text-[13.5px] font-bold text-white">AI Resume Analyzer</p>
              <p className="text-[11px] text-slate-400 font-medium">Instant ATS score & feedback</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-emerald-400" style={{ boxShadow: "0 0 8px rgba(52,211,153,0.6)" }} />
            <span className="text-[10px] font-semibold text-emerald-400 uppercase tracking-wide">Live</span>
          </div>
        </div>

        <div className="p-4">
          <div
            onDragOver={onDragOver}
            onDragLeave={onDragLeave}
            onDrop={onDrop}
            onClick={() => !file && fileInputRef.current?.click()}
            className={`relative group cursor-pointer rounded-2xl border-2 border-dashed p-5 transition-all duration-300 ${
              isDragging
                ? "border-purple-400 scale-[1.02]"
                : file
                ? "border-purple-500/30"
                : "border-white/10 hover:border-purple-400/40"
            }`}
            style={{
              background: isDragging
                ? "rgba(124,94,240,0.08)"
                : file
                ? "rgba(124,94,240,0.05)"
                : "rgba(255,255,255,0.015)",
            }}
          >
            <input ref={fileInputRef} type="file" accept={ACCEPTED} onChange={onFileSelect} className="hidden" />

            {!file ? (
              <div className="flex flex-col items-center text-center">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-4 transition-all duration-300 ${
                  isDragging ? "scale-110" : ""
                }`}
                  style={{
                    background: isDragging ? "rgba(124,94,240,0.15)" : "rgba(255,255,255,0.04)",
                    border: isDragging ? "1px solid rgba(167,139,250,0.4)" : "1px solid rgba(255,255,255,0.08)",
                  }}>
                  <CloudUpload className={`w-6 h-6 transition-all duration-300 ${
                    isDragging ? "text-purple-300" : "text-slate-400 group-hover:text-purple-300"
                  }`} />
                </div>
                <p className="text-[14px] font-semibold text-white mb-1">
                  {isDragging ? "Drop your resume here" : "Drag & drop your resume"}
                </p>
                <p className="text-[12px] text-slate-400 mb-4">or click to browse files</p>
                <div className="flex items-center gap-3 text-[10px] text-slate-400">
                  <span className="flex items-center gap-1"><File className="w-3 h-3" /> PDF, DOC, DOCX</span>
                  <span className="h-3 w-px bg-white/10" />
                  <span>Max 10MB</span>
                </div>
                <div className="mt-4 flex items-center gap-2">
                  {["ATS Score", "AI Analysis", "Instant"].map((t, i) => (
                    <div key={i} className="flex items-center gap-1 px-2.5 py-1 rounded-full"
                      style={{
                        background: "rgba(124,94,240,0.1)",
                        border: "1px solid rgba(167,139,250,0.2)",
                      }}>
                      <CheckCircle2 className="w-2.5 h-2.5 text-purple-300" />
                      <span className="text-[9px] font-semibold text-purple-300">{t}</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: "rgba(124,94,240,0.12)", border: "1px solid rgba(167,139,250,0.2)" }}>
                    <FileText className="w-5 h-5 text-purple-300" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-semibold text-white truncate">{file.name}</p>
                    <p className="text-[11px] text-slate-400 mt-0.5">{formatSize(file.size)}</p>
                  </div>
                  {!isUploaded && (
                    <button
                      onClick={(e) => { e.stopPropagation(); removeFile(); }}
                      className="w-7 h-7 rounded-lg flex items-center justify-center transition-colors"
                      style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
                    >
                      <X className="w-3.5 h-3.5 text-slate-400 hover:text-red-400" />
                    </button>
                  )}
                </div>
                <div className="space-y-1.5">
                  <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.06)" }}>
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${uploadProgress}%`,
                        background: isUploaded
                          ? "linear-gradient(90deg, #34d399, #10b981)"
                          : "linear-gradient(90deg, #a78bfa, #7c5ef0)",
                        boxShadow: isUploaded
                          ? "0 0 12px rgba(52,211,153,0.4)"
                          : "0 0 12px rgba(167,139,250,0.4)",
                      }}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className={`text-[11px] font-medium ${isUploaded ? "text-emerald-300" : "text-purple-300"}`}>
                      {isUploaded ? "Ready! Redirecting..." : `Analyzing ${Math.round(uploadProgress)}%`}
                    </span>
                    {isUploaded && <CheckCircle2 className="w-4 h-4 text-emerald-300" />}
                  </div>
                </div>
                {isUploaded && (
                  <div className="grid grid-cols-3 gap-2">
                    {["ATS Score", "Keywords", "Format"].map((label, i) => (
                      <div key={i} className="rounded-xl py-2 text-center"
                        style={{ background: "rgba(52,211,153,0.08)", border: "1px solid rgba(52,211,153,0.15)" }}>
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300 mx-auto mb-1" />
                        <span className="text-[9px] text-emerald-200 font-semibold">{label}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="px-5 pb-4 flex items-center justify-center gap-4">
          <span className="flex items-center gap-1 text-[10px] text-slate-400"><Shield className="w-3 h-3 text-slate-400" /> 256-bit encrypted</span>
          <span className="h-3 w-px bg-white/8" />
          <span className="flex items-center gap-1 text-[10px] text-slate-400"><CheckCircle2 className="w-3 h-3 text-slate-400" /> Auto-deleted in 24h</span>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-center gap-2">
        {[1,2,3,4,5].map(i => <Star key={i} className="w-3.5 h-3.5 text-amber-300 fill-amber-300" />)}
        <span className="text-[11px] text-slate-300 ml-1">4.9 · Trusted by 12K+ professionals</span>
      </div>
    </div>
  );
}

export function HeroSection() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="hero" className="relative overflow-hidden min-h-screen">
      <HeroBackground />

      <div className="relative z-10 flex flex-col min-h-screen">
        <div className="flex-1 flex items-center px-4 md:px-8 pt-28 pb-16">
          <div className="w-full max-w-[1100px] mx-auto">
            <div className="grid lg:grid-cols-[1fr_380px] gap-10 items-center">

              <div className="max-w-lg">
                <p className={`text-[11px] font-bold tracking-[0.3em] uppercase text-slate-400 mb-6 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
                  ✦ AI Career Platform
                </p>

                <h1
                  className={`text-4xl md:text-5xl lg:text-[3.5rem] font-extrabold text-white leading-[1.1] mb-5 tracking-tight transition-all duration-700 delay-100 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
                  style={{ fontFamily: "var(--font-abhaya)" }}
                >
                  Land your job as a
                  <br />
                  <TypingText />
                </h1>

                <p className={`text-[15px] text-slate-300 leading-[1.8] mb-8 transition-all duration-700 delay-200 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
                  Upload your resume and let AI analyze your ATS score, rebuild it for maximum impact, prepare you for interviews, and match you with the perfect job — all in one platform.
                </p>

                <div className={`flex flex-wrap items-center gap-3 transition-all duration-700 delay-300 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
                  <Link
                    href="/resume-analysis"
                    className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-white text-[14px] font-bold hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
                    style={{
                      background: "linear-gradient(135deg, #7c5ef0, #6352dc)",
                      boxShadow: "0 4px 20px rgba(124,94,240,0.35), 0 0 40px rgba(124,94,240,0.1)",
                    }}
                  >
                    <Upload className="w-4 h-4" />
                    <span>Analyze Resume</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform duration-200" />
                  </Link>
                  <Link
                    href="/dashboard"
                    className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-slate-200 text-[14px] font-semibold hover:text-white transition-all duration-200"
                    style={{
                      border: "1px solid rgba(167,139,250,0.2)",
                      background: "rgba(124,94,240,0.05)",
                    }}
                  >
                    Explore Platform
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform duration-200" />
                  </Link>
                </div>
              </div>

              <ResumeDropZone visible={visible} />
            </div>

            <div className={`mt-16 transition-all duration-700 delay-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
              <div className="flex items-center justify-center gap-10 md:gap-12 flex-wrap">
                {[
                  { value: 12000, suffix: "+", label: "Resumes Analyzed" },
                  { value: 99, suffix: "%", label: "ATS Accuracy" },
                  { value: 47, suffix: "+", label: "Job Categories" },
                  { value: 500, suffix: "+", label: "Partner Companies" },
                ].map((stat, i) => (
                  <AnimatedCounter key={i} target={stat.value} suffix={stat.suffix} label={stat.label} />
                ))}
              </div>
              <div className="mt-4 mx-auto max-w-2xl h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(167,139,250,0.15), transparent)" }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
