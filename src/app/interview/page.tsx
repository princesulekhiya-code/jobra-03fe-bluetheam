"use client";

import { DashboardLayout } from "@/components/DashboardLayout";
import { MessageSquare, Video, Mic, Play, Clock, CheckCircle, TrendingUp, Target, Zap, ArrowRight } from "lucide-react";

const MODES = [
  {
    icon: MessageSquare,
    title: "Behavioral Questions",
    desc: "Master the STAR method with common behavioral questions asked at top companies.",
    color: "indigo",
    count: "50+ questions",
  },
  {
    icon: Target,
    title: "Technical Interview",
    desc: "Prepare for role-specific technical questions tailored to your target job.",
    color: "violet",
    count: "200+ questions",
  },
  {
    icon: Video,
    title: "Video Interview",
    desc: "Practice with video recording and get AI analysis on delivery and confidence.",
    color: "purple",
    count: "AI feedback",
  },
];

const COLOR_MAP: Record<string, { bg: string; icon: string; btn: string; border: string }> = {
  indigo: {
    bg: "bg-indigo-50 dark:bg-indigo-950",
    icon: "bg-indigo-600",
    btn: "bg-indigo-600 hover:bg-indigo-700 shadow-[0_4px_16px_rgba(99,82,220,0.3)]",
    border: "hover:border-indigo-200 dark:hover:border-indigo-800",
  },
  violet: {
    bg: "bg-violet-50 dark:bg-violet-950",
    icon: "bg-violet-600",
    btn: "bg-violet-600 hover:bg-violet-700 shadow-[0_4px_16px_rgba(124,58,237,0.3)]",
    border: "hover:border-violet-200 dark:hover:border-violet-800",
  },
  purple: {
    bg: "bg-purple-50 dark:bg-purple-950",
    icon: "bg-purple-600",
    btn: "bg-purple-600 hover:bg-purple-700 shadow-[0_4px_16px_rgba(147,51,234,0.3)]",
    border: "hover:border-purple-200 dark:hover:border-purple-800",
  },
};

const SESSIONS = [
  { type: "Behavioral", date: "2 days ago", duration: "25 min", score: 87, questions: 8 },
  { type: "Technical — Product Design", date: "5 days ago", duration: "35 min", score: 92, questions: 12 },
  { type: "Video Interview", date: "1 week ago", duration: "20 min", score: 79, questions: 6 },
];

function ScoreBadge({ score }: { score: number }) {
  const color = score >= 90 ? "text-emerald-600 bg-emerald-50 dark:bg-emerald-950 border-emerald-200 dark:border-emerald-800" : score >= 80 ? "text-indigo-600 bg-indigo-50 dark:bg-indigo-950 border-indigo-200 dark:border-indigo-800" : "text-amber-600 bg-amber-50 dark:bg-amber-950 border-amber-200 dark:border-amber-800";
  return (
    <div className={`text-center px-4 py-2 rounded-xl border ${color}`}>
      <div className="text-xl font-extrabold tabular-nums">{score}</div>
      <div className="text-[10px] font-semibold uppercase tracking-wide opacity-70">Score</div>
    </div>
  );
}

export default function InterviewPage() {
  return (
    <DashboardLayout>
      <div className="p-8 max-w-5xl mx-auto">

        {/* Page Header */}
        <div className="mb-10">
          <p className="text-[11px] font-bold tracking-[0.3em] uppercase text-slate-400 dark:text-slate-500 mb-2">✦ AI Interview Prep</p>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white leading-tight">
            Practice &amp;{" "}
            <span style={{ background: "linear-gradient(135deg, #6352dc 0%, #8b5cf6 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              Ace Your Interview
            </span>
          </h1>
          <p className="text-[13px] text-slate-400 dark:text-slate-500 mt-1 max-w-lg">AI-powered mock interviews with instant feedback on content, communication and confidence.</p>
        </div>

        {/* Practice Modes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
          {MODES.map((mode) => {
            const c = COLOR_MAP[mode.color];
            return (
              <div key={mode.title} className={`bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm dark:shadow-slate-950/20 p-6 transition-all duration-200 ${c.border} hover:shadow-md group cursor-pointer`}>
                <div className={`w-12 h-12 rounded-2xl ${c.icon} flex items-center justify-center mb-4 shadow-sm dark:shadow-slate-950/20`}>
                  <mode.icon className="w-6 h-6 text-white" />
                </div>
                <span className={`inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg ${c.bg} text-slate-500 dark:text-slate-400 mb-3`}>{mode.count}</span>
                <h3 className="text-[15px] font-bold text-slate-900 dark:text-white mb-2">{mode.title}</h3>
                <p className="text-[12px] text-slate-400 dark:text-slate-500 leading-relaxed mb-5">{mode.desc}</p>
                <button className={`w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl text-[12px] font-bold text-white transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] ${c.btn}`}>
                  <Play className="w-3.5 h-3.5" /> Start Practice
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform duration-200" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Recent Sessions */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-[15px] font-bold text-slate-900 dark:text-white">Recent Practice Sessions</h2>
            <button className="text-[12px] font-semibold text-indigo-600 hover:text-indigo-700 transition-colors">View all →</button>
          </div>
          <div className="space-y-3">
            {SESSIONS.map((session, index) => (
              <div key={index} className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm dark:shadow-slate-950/20 p-5 flex items-center gap-5 hover:border-slate-200 dark:hover:border-slate-700 transition-all duration-200">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950 flex items-center justify-center shrink-0">
                  <Mic className="w-5 h-5 text-indigo-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-[14px] font-bold text-slate-900 dark:text-white mb-1">{session.type}</h3>
                  <div className="flex items-center gap-4 text-[11px] text-slate-400 dark:text-slate-500 font-medium">
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{session.date}</span>
                    <span className="flex items-center gap-1"><Mic className="w-3.5 h-3.5" />{session.duration}</span>
                    <span className="flex items-center gap-1"><CheckCircle className="w-3.5 h-3.5" />{session.questions} questions</span>
                  </div>
                </div>
                <ScoreBadge score={session.score} />
                <button className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-[12px] font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors duration-200 shrink-0">
                  View Report
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Pro Tip */}
        <div className="bg-gradient-to-br from-indigo-50 to-violet-50 dark:from-indigo-950 dark:to-violet-950 rounded-2xl border border-indigo-100 dark:border-indigo-800 p-6 flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center shrink-0 shadow-[0_4px_12px_rgba(99,82,220,0.3)]">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-2">
              <h3 className="text-[14px] font-bold text-slate-900 dark:text-white">Pro Tip</h3>
              <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 bg-indigo-100 dark:bg-indigo-900 px-2 py-0.5 rounded-lg">AI Insight</span>
            </div>
            <p className="text-[13px] text-slate-500 dark:text-slate-400 leading-relaxed">
              Practice regularly to build confidence. Our AI analyzes your responses for content quality, communication style, and delivery. Focus on the <span className="font-semibold text-slate-700 dark:text-slate-200">STAR method</span> (Situation, Task, Action, Result) for behavioral questions.
            </p>
            <div className="flex items-center gap-4 mt-4">
              <div className="flex items-center gap-1.5 text-[12px] font-semibold text-indigo-600">
                <TrendingUp className="w-3.5 h-3.5" /> 87% avg improvement after 5 sessions
              </div>
            </div>
          </div>
        </div>

      </div>
    </DashboardLayout>
  );
}
