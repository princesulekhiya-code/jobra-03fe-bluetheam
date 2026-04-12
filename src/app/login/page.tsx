"use client";

import Link from "next/link";
import { useState } from "react";
import { X, Mail, ChevronDown, ArrowRight, Eye, EyeOff, Lock, Sparkles } from "lucide-react";

export default function LoginPage() {
  const [activeTab, setActiveTab] = useState<"signup" | "signin">("signup");
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50/30 dark:from-slate-950 dark:via-slate-900 dark:to-indigo-950/30 flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background orbs */}
      <div className="absolute top-1/4 left-1/5 w-72 h-72 rounded-full bg-indigo-200/25 dark:bg-indigo-900/25 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/5 w-60 h-60 rounded-full bg-purple-200/20 dark:bg-purple-900/20 blur-[100px] pointer-events-none" />

      {/* Dot grid */}
      <div className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(99,82,220,0.2) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Card */}
      <div className="relative w-full max-w-[400px] bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-[0_4px_32px_rgba(0,0,0,0.08),0_1px_4px_rgba(0,0,0,0.04)] p-7">
        {/* Close */}
        <Link href="/" className="absolute top-5 right-5 w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 flex items-center justify-center transition-colors">
          <X className="w-4 h-4 text-slate-500 dark:text-slate-400" />
        </Link>

        {/* Logo */}
        <div className="flex items-center gap-2 mb-6">
          <span className="text-[18px] font-bold text-indigo-600 tracking-tight">Jobra AI</span>
        </div>

        {/* Tabs */}
        <div className="flex bg-slate-100 dark:bg-slate-800 rounded-xl p-1 mb-6 gap-1">
          {(["signup", "signin"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2 rounded-lg text-[13px] font-semibold transition-all duration-200 ${
                activeTab === tab
                  ? "bg-white dark:bg-slate-700 text-indigo-700 dark:text-indigo-400 shadow-[0_1px_3px_rgba(0,0,0,0.08)]"
                  : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
              }`}
            >
              {tab === "signup" ? "Sign up" : "Sign in"}
            </button>
          ))}
        </div>

        {/* Title */}
        <h1 className="text-[22px] font-bold text-slate-800 dark:text-slate-100 mb-5">
          {activeTab === "signup" ? "Create an account" : "Welcome back"}
        </h1>

        {activeTab === "signup" ? (
          <>
            <div className="grid grid-cols-2 gap-2.5 mb-3">
              <input
                type="text"
                placeholder="First name"
                defaultValue="John"
                className="px-3.5 py-3 text-[13px] rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 dark:focus:ring-indigo-900 transition-all w-full"
              />
              <input
                type="text"
                placeholder="Last name"
                className="px-3.5 py-3 text-[13px] rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 dark:focus:ring-indigo-900 transition-all w-full"
              />
            </div>

            <div className="relative mb-3">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 dark:text-slate-500" />
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full pl-10 pr-4 py-3 text-[13px] rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 dark:focus:ring-indigo-900 transition-all"
              />
            </div>

            <div className="flex mb-6 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 overflow-hidden focus-within:border-indigo-400 focus-within:ring-2 focus-within:ring-indigo-100 dark:focus-within:ring-indigo-900 transition-all">
              <button className="flex items-center gap-1.5 px-3.5 border-r border-slate-200 dark:border-slate-700 text-[14px] bg-transparent shrink-0">
                <span>🇺🇸</span>
                <ChevronDown className="w-3 h-3 text-slate-400 dark:text-slate-500" />
              </button>
              <input
                type="tel"
                placeholder="(775) 351-6501"
                className="flex-1 px-3.5 py-3 text-[13px] bg-transparent text-slate-800 dark:text-slate-100 outline-none"
              />
            </div>

            <Link href="/dashboard">
              <button className="w-full py-3 rounded-xl bg-indigo-600 text-white text-[14px] font-bold hover:bg-indigo-700 transition-colors shadow-[0_2px_8px_rgba(99,82,220,0.3)] mb-5 flex items-center justify-center gap-2">
                <Sparkles className="w-4 h-4" /> Create Account
              </button>
            </Link>
          </>
        ) : (
          <>
            <div className="relative mb-3">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 dark:text-slate-500" />
              <input
                type="email"
                placeholder="name@company.com"
                className="w-full pl-10 pr-4 py-3 text-[13px] rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 dark:focus:ring-indigo-900 transition-all"
              />
            </div>

            <div className="relative mb-6">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 dark:text-slate-500" />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                className="w-full pl-10 pr-10 py-3 text-[13px] rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 dark:focus:ring-indigo-900 transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            <Link href="/dashboard">
              <button className="w-full py-3 rounded-xl bg-indigo-600 text-white text-[14px] font-bold hover:bg-indigo-700 transition-colors shadow-[0_2px_8px_rgba(99,82,220,0.3)] mb-5 flex items-center justify-center gap-2">
                Sign In to JOBRA <ArrowRight className="w-4 h-4" />
              </button>
            </Link>
          </>
        )}

        {/* Divider */}
        <div className="relative mb-4">
          <div className="absolute top-1/2 inset-x-0 h-px bg-slate-200 dark:bg-slate-700" />
          <div className="relative flex justify-center">
            <span className="bg-white dark:bg-slate-900 px-3 text-[11px] text-slate-400 dark:text-slate-500 uppercase tracking-widest">or continue with</span>
          </div>
        </div>

        {/* Social */}
        <div className="grid grid-cols-2 gap-2.5 mb-5">
          <button className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
            <svg width="18" height="18" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            <span className="text-[12px] font-medium text-slate-600 dark:text-slate-300">Google</span>
          </button>
          <button className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
            <svg width="18" height="18" viewBox="0 0 24 24" className="fill-[#1d1d1f] dark:fill-slate-200">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
            </svg>
            <span className="text-[12px] font-medium text-slate-600 dark:text-slate-300">Apple</span>
          </button>
        </div>

        {/* Terms */}
        <p className="text-[11.5px] text-slate-400 dark:text-slate-500 text-center">
          By {activeTab === "signup" ? "creating" : "signing into"} an account, you agree to our{" "}
          <Link href="#" className="text-indigo-600 hover:underline">Terms & Service</Link>
        </p>
      </div>
    </div>
  );
}
