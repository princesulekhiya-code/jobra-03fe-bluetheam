"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import Link from "next/link";
import { Upload, ArrowUp, CheckCircle, X } from "lucide-react";

/* ── 1. Scroll Progress Bar ── */
function ScrollProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const el = document.documentElement;
      const scrolled = el.scrollTop;
      const total = el.scrollHeight - el.clientHeight;
      setProgress(total > 0 ? (scrolled / total) * 100 : 0);
    };
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 z-[9999] h-[3px] bg-transparent pointer-events-none">
      <div
        className="h-full bg-gradient-to-r from-indigo-500 via-violet-500 to-purple-500 transition-all duration-100 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}

/* ── 2. Floating Action Button ── */
function FloatingActionButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <div className={`fixed bottom-6 right-6 z-[999] flex flex-col items-end gap-3 transition-all duration-300 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"}`}>
      {/* Analyze Resume FAB */}
      <Link
        href="/resume-analysis"
        className="group flex items-center gap-2 px-4 py-2.5 rounded-full bg-indigo-600 text-white text-[12px] font-bold shadow-[0_4px_20px_rgba(99,82,220,0.4)] hover:bg-indigo-700 hover:shadow-[0_6px_28px_rgba(99,82,220,0.5)] hover:scale-105 active:scale-95 transition-all duration-200"
      >
        <Upload className="w-3.5 h-3.5" />
        <span>Analyze Resume</span>
      </Link>
      {/* Back to top */}
      <button
        onClick={scrollTop}
        className="w-10 h-10 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-[0_2px_12px_rgba(0,0,0,0.1)] flex items-center justify-center hover:bg-slate-50 dark:hover:bg-slate-700 hover:scale-110 active:scale-95 transition-all duration-200"
        aria-label="Back to top"
      >
        <ArrowUp className="w-4 h-4 text-slate-500 dark:text-slate-400" />
      </button>
    </div>
  );
}

/* ── 3. Cursor Spotlight ── */
function CursorSpotlight() {
  const spotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      if (!spotRef.current) return;
      spotRef.current.style.left = `${e.clientX}px`;
      spotRef.current.style.top = `${e.clientY}px`;
      spotRef.current.style.opacity = "1";
    };
    const leave = () => { if (spotRef.current) spotRef.current.style.opacity = "0"; };
    window.addEventListener("mousemove", move, { passive: true });
    window.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseleave", leave);
    };
  }, []);

  return (
    <div
      ref={spotRef}
      className="fixed pointer-events-none z-[1] opacity-0 transition-opacity duration-300"
      style={{
        width: 400,
        height: 400,
        borderRadius: "50%",
        transform: "translate(-50%, -50%)",
        background: "radial-gradient(circle, rgba(99,82,220,0.06) 0%, transparent 70%)",
      }}
    />
  );
}

/* ── 4. Toast Notification ── */
const TOASTS = [
  { name: "Aryan S.", score: 91, role: "Software Engineer" },
  { name: "Priya M.", score: 87, role: "Data Analyst" },
  { name: "Rohan K.", score: 94, role: "Product Manager" },
  { name: "Neha T.", score: 89, role: "UX Designer" },
  { name: "Vikram P.", score: 96, role: "Cloud Architect" },
];

function ToastNotification() {
  const [toast, setToast] = useState<typeof TOASTS[0] | null>(null);
  const [show, setShow] = useState(false);
  const idxRef = useRef(0);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showNext = useCallback(() => {
    const t = TOASTS[idxRef.current % TOASTS.length];
    idxRef.current++;
    setToast(t);
    setShow(true);
    timeoutRef.current = setTimeout(() => {
      setShow(false);
      timeoutRef.current = setTimeout(showNext, 5000);
    }, 4000);
  }, []);

  useEffect(() => {
    timeoutRef.current = setTimeout(showNext, 6000);
    return () => { if (timeoutRef.current) clearTimeout(timeoutRef.current); };
  }, [showNext]);

  const dismiss = () => {
    setShow(false);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(showNext, 8000);
  };

  if (!toast) return null;

  return (
    <div
      className={`fixed bottom-6 left-6 z-[999] transition-all duration-500 ${
        show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
      }`}
    >
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.12)] px-4 py-3 flex items-center gap-3 min-w-[240px] max-w-[280px]">
        <div className="w-9 h-9 rounded-xl bg-green-50 dark:bg-green-950 border border-green-100 dark:border-green-800 flex items-center justify-center shrink-0">
          <CheckCircle className="w-4.5 h-4.5 text-green-500 dark:text-green-400" style={{ width: 18, height: 18 }} />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[12px] font-bold text-slate-800 dark:text-slate-100 truncate">{toast.name} got score <span className="text-indigo-600 dark:text-indigo-400">{toast.score}/100</span></p>
          <p className="text-[10.5px] text-slate-400 dark:text-slate-500 font-medium">{toast.role} · just now</p>
        </div>
        <button onClick={dismiss} className="text-slate-300 dark:text-slate-600 hover:text-slate-500 dark:hover:text-slate-400 transition-colors shrink-0">
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}

/* ── Export all effects ── */
export function InteractiveEffects() {
  return (
    <>
      <ScrollProgressBar />
      <CursorSpotlight />
      <FloatingActionButton />
      <ToastNotification />
    </>
  );
}
