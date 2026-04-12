"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { DashboardLayout } from "@/components/DashboardLayout";
import {
  AlertCircle, CheckCircle, Zap, Sparkles, ArrowRight, Loader2,
  TrendingUp, Award, Target, BarChart3, CalendarDays, ArrowUpRight,
} from "lucide-react";
import { type AnalysisResponse, type ATSAnalysis, parseScore, toArray, improveResume } from "@/lib/api";

function StatCard({ icon: Icon, label, value, sub, color }: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  sub?: string;
  color: string;
}) {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 p-5 flex items-center gap-4 shadow-[0_1px_3px_rgba(0,0,0,0.05)] dark:shadow-slate-950/20 hover:shadow-[0_4px_12px_rgba(0,0,0,0.08)] hover:-translate-y-0.5 transition-all duration-200">
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${color}`}>
        <Icon className="w-5 h-5" />
      </div>
      <div>
        <p className="text-[11px] text-slate-400 dark:text-slate-500 font-medium">{label}</p>
        <p className="text-xl font-bold text-slate-800 dark:text-slate-100">{value}</p>
        {sub && <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5">{sub}</p>}
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const router = useRouter();
  const [data, setData] = useState<AnalysisResponse | null>(null);
  const [improving, setImproving] = useState(false);
  const [improveError, setImproveError] = useState<string | null>(null);

  useEffect(() => {
    const stored = sessionStorage.getItem("ats_analysis");
    if (stored) {
      try { setData(JSON.parse(stored)); } catch { /* ignore */ }
    }
  }, []);

  if (!data) {
    return (
      <DashboardLayout headerTitle="Dashboard">
        <div className="flex flex-col items-center justify-center h-full gap-5 p-8">
          {/* Welcome card */}
          <div className="w-full max-w-md bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl p-7 text-white shadow-[0_8px_32px_rgba(99,82,220,0.35)]">
            <p className="text-indigo-200 text-[12px] font-semibold mb-1">Hello 👋</p>
            <h2 className="text-2xl font-bold mb-2">No Analysis Found</h2>
            <p className="text-indigo-200 text-[13px]">Upload your resume to get started with AI-powered ATS analysis.</p>
          </div>
          <div className="grid grid-cols-2 gap-3 w-full max-w-md">
            <button
              onClick={() => router.push("/resume-analysis")}
              className="flex items-center justify-center gap-2 bg-indigo-600 text-white rounded-xl px-5 py-3 text-[13px] font-semibold hover:bg-indigo-700 transition-colors shadow-[0_2px_8px_rgba(99,82,220,0.3)]"
            >
              <Sparkles className="w-4 h-4" /> Analyze Resume
            </button>
            <button
              onClick={() => router.push("/resume-builder")}
              className="flex items-center justify-center gap-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 rounded-xl px-5 py-3 text-[13px] font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              <Zap className="w-4 h-4 text-indigo-500" /> Build Resume
            </button>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  const analysis: ATSAnalysis = data.analysis;
  const atsScore = analysis.ATS_Score || 0;
  const summary = toArray(analysis.Summary);
  const suggestions = toArray(analysis.Suggestions_for_Improvement);
  const keySkills = analysis.Key_Skills || [];
  const missingKw = analysis.Missing_Keywords || {};
  const strengths = toArray(analysis.Resume_Strength);
  const achievements = toArray(analysis.Achievements_or_Certifications);
  const breakdown = analysis.Score_Breakdown || {};

  const scoreItems = [
    { label: "Format", value: parseScore(breakdown.FORMAT), good: parseScore(breakdown.FORMAT) >= 70 },
    { label: "Skills", value: parseScore(breakdown.SKILLS), good: parseScore(breakdown.SKILLS) >= 70 },
    { label: "Experience", value: parseScore(breakdown.EXPERIENCE), good: parseScore(breakdown.EXPERIENCE) >= 70 },
    { label: "Education", value: parseScore(breakdown.EDUCATION), good: parseScore(breakdown.EDUCATION) >= 70 },
  ];

  const missingEntries = Object.entries(missingKw).filter(([, v]) => v);

  const radius = 48;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - atsScore / 100);

  const scoreColor = atsScore >= 80 ? "#22c55e" : atsScore >= 60 ? "#6352dc" : "#f59e0b";
  const scoreLabel = atsScore >= 80 ? "Excellent" : atsScore >= 60 ? "Good" : "Needs Work";

  const handleImprove = async () => {
    if (!data.analysis_id) return;
    setImproving(true);
    setImproveError(null);
    try {
      const result = await improveResume(data.analysis_id);
      sessionStorage.setItem("improved_resume", JSON.stringify(result.improved_resume));
      router.push("/resume-templates");
    } catch (err) {
      setImproveError(err instanceof Error ? err.message : "Improvement failed");
    } finally {
      setImproving(false);
    }
  };

  return (
    <DashboardLayout headerTitle="Dashboard">
      <div className="p-6 space-y-5">

        {/* Top summary banner */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-6 flex items-center gap-6 shadow-[0_4px_20px_rgba(99,82,220,0.3)]">
          <div className="relative w-28 h-28 shrink-0">
            <svg width="112" height="112" style={{ transform: "rotate(-90deg)" }}>
              <circle cx="56" cy="56" r={radius} stroke="rgba(255,255,255,0.2)" strokeWidth="8" fill="none" />
              <circle cx="56" cy="56" r={radius} stroke="white" strokeWidth="8" fill="none"
                strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={offset} />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-bold text-white">{atsScore}%</span>
              <span className="text-[10px] text-indigo-200 font-semibold uppercase tracking-wide">ATS Score</span>
            </div>
          </div>
          <div className="flex-1">
            <p className="text-indigo-200 text-[12px] font-semibold mb-1">Hello 👋</p>
            <h2 className="text-xl font-bold text-white mb-1">Your Resume Analysis</h2>
            <p className="text-indigo-200 text-[13px] mb-3 max-w-lg">{summary[0] || "AI-powered analysis complete."}</p>
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded-full bg-white/20 text-white text-[11px] font-semibold">{scoreLabel}</span>
              <button
                onClick={handleImprove}
                disabled={improving}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-white text-indigo-700 text-[12px] font-bold hover:bg-indigo-50 dark:hover:bg-indigo-950 transition-colors disabled:opacity-60"
              >
                {improving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
                {improving ? "Improving..." : "Upgrade Resume"}
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
            {improveError && <p className="text-red-200 text-[11px] mt-2">{improveError}</p>}
          </div>
        </div>

        {/* Stat cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard icon={Target} label="ATS Match Score" value={`${atsScore}%`} sub="vs industry average" color="text-indigo-600 bg-indigo-50 dark:bg-indigo-950" />
          <StatCard icon={TrendingUp} label="Skills Identified" value={`${keySkills.length}`} sub="key skills found" color="text-emerald-600 bg-emerald-50 dark:bg-emerald-950" />
          <StatCard icon={AlertCircle} label="Missing Keywords" value={`${missingEntries.length}`} sub="areas to improve" color="text-amber-600 bg-amber-50 dark:bg-amber-950" />
          <StatCard icon={Award} label="Achievements" value={`${achievements.length}`} sub="certifications & wins" color="text-blue-600 bg-blue-50 dark:bg-blue-950" />
        </div>

        {/* Score breakdown + Suggestions */}
        <div className="grid md:grid-cols-2 gap-5">
          {/* Score breakdown */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 p-5 shadow-[0_1px_3px_rgba(0,0,0,0.05)] dark:shadow-slate-950/20">
            <div className="flex items-center gap-2 mb-4">
              <BarChart3 className="w-4 h-4 text-indigo-500" />
              <h3 className="text-[13px] font-bold text-slate-800 dark:text-slate-100">Score Breakdown</h3>
            </div>
            <div className="space-y-4">
              {scoreItems.map((item) => (
                <div key={item.label}>
                  <div className="flex justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${item.good ? "bg-indigo-500" : "bg-amber-400"}`} />
                      <span className="text-[12px] text-slate-600 dark:text-slate-300 font-medium">{item.label}</span>
                    </div>
                    <span className="text-[12px] font-bold text-slate-800 dark:text-slate-100">{item.value}%</span>
                  </div>
                  <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-700 ${item.good ? "bg-indigo-500" : "bg-amber-400"}`}
                      style={{ width: `${item.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Suggestions */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 p-5 shadow-[0_1px_3px_rgba(0,0,0,0.05)] dark:shadow-slate-950/20">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-4 h-4 text-indigo-500" />
              <h3 className="text-[13px] font-bold text-slate-800 dark:text-slate-100">AI Suggestions</h3>
            </div>
            <div className="space-y-3">
              {suggestions.slice(0, 4).map((text, i) => (
                <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700">
                  <div className="w-5 h-5 rounded-full bg-indigo-100 dark:bg-indigo-900 flex items-center justify-center shrink-0 mt-0.5">
                    <span className="text-[9px] font-bold text-indigo-600">{i + 1}</span>
                  </div>
                  <p className="text-[11.5px] text-slate-500 dark:text-slate-400 leading-relaxed">{text}</p>
                </div>
              ))}
            </div>
            <button
              onClick={handleImprove}
              disabled={improving}
              className="mt-4 w-full flex items-center justify-between px-4 py-3 rounded-xl bg-indigo-50 dark:bg-indigo-950 border border-indigo-100 dark:border-indigo-800 hover:bg-indigo-100 dark:hover:bg-indigo-900 transition-colors group"
            >
              <div className="flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                <span className="text-[12px] font-semibold text-indigo-700">
                  AI Prediction: {atsScore}% Interview Chance
                </span>
              </div>
              <ArrowRight className="w-4 h-4 text-indigo-400 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </div>

        {/* Key Skills + Missing Keywords */}
        <div className="grid md:grid-cols-2 gap-5">
          {/* Key Skills */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 p-5 shadow-[0_1px_3px_rgba(0,0,0,0.05)] dark:shadow-slate-950/20">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-500" />
                <h3 className="text-[13px] font-bold text-slate-800 dark:text-slate-100">Key Skills</h3>
              </div>
              <span className="text-[10px] font-semibold px-2 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-700 border border-emerald-100 dark:border-emerald-800">{keySkills.length} found</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {keySkills.slice(0, 12).map((skill, i) => (
                <span key={i} className="text-[11px] font-semibold text-indigo-700 bg-indigo-50 dark:bg-indigo-950 border border-indigo-100 dark:border-indigo-800 px-3 py-1.5 rounded-full hover:bg-indigo-100 dark:hover:bg-indigo-900 transition-colors">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Missing Keywords */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 p-5 shadow-[0_1px_3px_rgba(0,0,0,0.05)] dark:shadow-slate-950/20">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-amber-500" />
                <h3 className="text-[13px] font-bold text-slate-800 dark:text-slate-100">Missing Keywords</h3>
              </div>
              <span className="text-[10px] font-semibold px-2 py-1 rounded-full bg-amber-50 dark:bg-amber-950 text-amber-700 border border-amber-100 dark:border-amber-800">+{missingEntries.length}</span>
            </div>
            {missingEntries.length > 0 ? (
              <div className="space-y-2.5">
                {missingEntries.map(([section, msg], i) => (
                  <div key={i} className="flex items-start gap-2 p-3 rounded-xl bg-amber-50/60 dark:bg-amber-950/60 border border-amber-100 dark:border-amber-800">
                    <div className="w-1 h-full rounded-full bg-amber-400 mt-1 shrink-0" />
                    <div>
                      <p className="text-[11px] font-bold text-amber-800">{section}</p>
                      <p className="text-[11px] text-amber-700/80 mt-0.5">{String(msg)}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex items-center gap-2 p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950 border border-emerald-100 dark:border-emerald-800">
                <CheckCircle className="w-4 h-4 text-emerald-500" />
                <p className="text-[12px] text-emerald-700 font-medium">No missing keywords — great job!</p>
              </div>
            )}
          </div>
        </div>

        {/* Strengths + Achievements */}
        <div className="grid md:grid-cols-2 gap-5">
          {/* Strengths */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 p-5 shadow-[0_1px_3px_rgba(0,0,0,0.05)] dark:shadow-slate-950/20">
            <div className="flex items-center gap-2 mb-4">
              <Zap className="w-4 h-4 text-indigo-500" />
              <h3 className="text-[13px] font-bold text-slate-800 dark:text-slate-100">Resume Strengths</h3>
            </div>
            <div className="space-y-2.5">
              {strengths.slice(0, 4).map((s, i) => (
                <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 group hover:border-indigo-200 dark:hover:border-indigo-800 hover:bg-indigo-50/40 dark:hover:bg-indigo-950/40 transition-all duration-200">
                  <div className="w-7 h-7 rounded-lg bg-indigo-100 dark:bg-indigo-900 flex items-center justify-center shrink-0">
                    <Zap className="w-3.5 h-3.5 text-indigo-600" />
                  </div>
                  <p className="text-[11.5px] text-slate-500 dark:text-slate-400 leading-relaxed">{s}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 p-5 shadow-[0_1px_3px_rgba(0,0,0,0.05)] dark:shadow-slate-950/20">
            <div className="flex items-center gap-2 mb-4">
              <CalendarDays className="w-4 h-4 text-blue-500" />
              <h3 className="text-[13px] font-bold text-slate-800 dark:text-slate-100">Achievements & Certifications</h3>
            </div>
            {achievements.length > 0 ? (
              <div className="space-y-2.5">
                {achievements.slice(0, 4).map((a, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 group hover:border-blue-200 dark:hover:border-blue-800 hover:bg-blue-50/40 dark:hover:bg-blue-950/40 transition-all duration-200">
                    <div className="w-7 h-7 rounded-lg bg-blue-100 dark:bg-blue-900 flex items-center justify-center shrink-0">
                      <Award className="w-3.5 h-3.5 text-blue-600" />
                    </div>
                    <p className="text-[11.5px] text-slate-500 dark:text-slate-400 leading-relaxed">{a}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700">
                <p className="text-[12px] text-slate-400 dark:text-slate-500">No specific achievements or certifications found.</p>
              </div>
            )}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="flex justify-center pb-4">
          <button
            onClick={handleImprove}
            disabled={improving}
            className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-2xl bg-indigo-600 text-white text-[13px] font-bold shadow-[0_4px_16px_rgba(99,82,220,0.35)] hover:bg-indigo-700 hover:shadow-[0_6px_24px_rgba(99,82,220,0.45)] transition-all duration-200 disabled:opacity-60"
          >
            {improving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
            {improving ? "Improving Resume..." : "Upgrade Your Resume with AI"}
            {!improving && <ArrowRight className="w-4 h-4" />}
          </button>
        </div>

      </div>
    </DashboardLayout>
  );
}
