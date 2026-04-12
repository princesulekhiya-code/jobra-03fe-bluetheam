"use client";

import { useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Briefcase, MapPin, DollarSign, Clock, Bookmark, ExternalLink, TrendingUp, Target, CheckCircle, Search } from "lucide-react";

const STATS = [
  { label: "Total Matches", value: "47", icon: Target, color: "indigo" },
  { label: "High Match (90%+)", value: "12", icon: TrendingUp, color: "violet" },
  { label: "Saved Jobs", value: "8", icon: Bookmark, color: "slate" },
  { label: "Applied", value: "5", icon: CheckCircle, color: "emerald" },
];

const COLOR_MAP: Record<string, { bg: string; text: string; icon: string }> = {
  indigo: { bg: "bg-indigo-50 dark:bg-indigo-950", text: "text-indigo-600", icon: "text-indigo-500" },
  violet: { bg: "bg-violet-50 dark:bg-violet-950", text: "text-violet-600", icon: "text-violet-500" },
  slate: { bg: "bg-slate-100 dark:bg-slate-800", text: "text-slate-600 dark:text-slate-300", icon: "text-slate-400 dark:text-slate-500" },
  emerald: { bg: "bg-emerald-50 dark:bg-emerald-950", text: "text-emerald-600", icon: "text-emerald-500" },
};

const JOBS = [
  { title: "Senior Product Designer", company: "DesignFlow Systems", location: "San Francisco, CA", salary: "$120k – $160k", posted: "2 days ago", match: 94, remote: true, description: "Leading the design of our next-generation cloud platform with a focus on user experience.", skills: ["Figma", "Design Systems", "User Research", "Prototyping"] },
  { title: "Lead UX Designer", company: "TechCorp", location: "New York, NY", salary: "$130k – $170k", posted: "3 days ago", match: 89, remote: false, description: "Drive UX strategy across multiple product lines and mentor junior designers.", skills: ["Sketch", "UX Strategy", "A/B Testing", "Mentorship"] },
  { title: "Product Design Manager", company: "Innovate Labs", location: "Remote", salary: "$140k – $180k", posted: "5 days ago", match: 86, remote: true, description: "Build and lead a world-class product design team across 3 continents.", skills: ["Leadership", "Product Strategy", "Design Systems", "Figma"] },
  { title: "UI/UX Designer", company: "StartupXYZ", location: "Austin, TX", salary: "$100k – $130k", posted: "1 week ago", match: 82, remote: true, description: "Join our fast-growing startup to design beautiful, accessible interfaces.", skills: ["Figma", "React", "Animation", "Mobile Design"] },
];

const FILTERS = ["All Matches", "90%+ Match", "Remote Only", "Senior Level", "Recently Posted"];

function MatchBadge({ match }: { match: number }) {
  const color = match >= 90 ? "bg-emerald-50 dark:bg-emerald-950 text-emerald-600 border-emerald-200 dark:border-emerald-800" : match >= 85 ? "bg-indigo-50 dark:bg-indigo-950 text-indigo-600 border-indigo-200 dark:border-indigo-800" : "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-700";
  return <span className={`text-[11px] font-bold px-2.5 py-1 rounded-lg border ${color}`}>{match}% Match</span>;
}

export default function JobMatchesPage() {
  const [activeFilter, setActiveFilter] = useState("All Matches");
  const [saved, setSaved] = useState<Set<number>>(new Set());

  return (
    <DashboardLayout>
      <div className="p-8 max-w-5xl mx-auto">

        {/* Page Header */}
        <div className="mb-8">
          <p className="text-[11px] font-bold tracking-[0.3em] uppercase text-slate-400 dark:text-slate-500 mb-2">✦ AI Job Matching</p>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white leading-tight">
            Your Job{" "}
            <span style={{ background: "linear-gradient(135deg, #6352dc 0%, #8b5cf6 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              Matches
            </span>
          </h1>
          <p className="text-[13px] text-slate-400 dark:text-slate-500 mt-1">AI-curated opportunities that align with your skills and career goals.</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {STATS.map((stat) => {
            const c = COLOR_MAP[stat.color];
            return (
              <div key={stat.label} className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm dark:shadow-slate-950/20 p-5">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wide">{stat.label}</p>
                  <div className={`w-8 h-8 rounded-xl ${c.bg} flex items-center justify-center`}>
                    <stat.icon className={`w-4 h-4 ${c.icon}`} />
                  </div>
                </div>
                <p className={`text-3xl font-extrabold ${c.text} tabular-nums`}>{stat.value}</p>
              </div>
            );
          })}
        </div>

        {/* Filters + Search */}
        <div className="flex flex-wrap items-center gap-3 mb-6">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-4 py-2 rounded-xl text-[12px] font-semibold border transition-all duration-200 ${
                activeFilter === f
                  ? "bg-indigo-600 text-white border-indigo-600 shadow-[0_4px_12px_rgba(99,82,220,0.25)]"
                  : "bg-white dark:bg-slate-900 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 hover:text-slate-700 dark:hover:text-slate-200"
              }`}
            >
              {f}
            </button>
          ))}
          <div className="ml-auto relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300 dark:text-slate-500" />
            <input placeholder="Search jobs..." className="pl-9 pr-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-[12px] text-slate-700 dark:text-slate-200 placeholder:text-slate-300 dark:placeholder:text-slate-600 focus:outline-none focus:border-indigo-400 w-48" />
          </div>
        </div>

        {/* Job Cards */}
        <div className="space-y-4">
          {JOBS.map((job, index) => (
            <div key={index} className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm dark:shadow-slate-950/20 p-6 hover:border-slate-200 dark:hover:border-slate-700 hover:shadow-md transition-all duration-200 group">
              <div className="flex items-start gap-4">
                {/* Company Logo Placeholder */}
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-100 to-violet-100 dark:from-indigo-900 dark:to-violet-900 flex items-center justify-center shrink-0 font-bold text-indigo-600 text-[14px]">
                  {job.company[0]}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div>
                      <div className="flex items-center gap-2.5 mb-1 flex-wrap">
                        <h3 className="text-[15px] font-bold text-slate-900 dark:text-white">{job.title}</h3>
                        <MatchBadge match={job.match} />
                        {job.remote && <span className="text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700">Remote</span>}
                      </div>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] text-slate-400 dark:text-slate-500 font-medium mb-3">
                        <span className="flex items-center gap-1"><Briefcase className="w-3.5 h-3.5" />{job.company}</span>
                        <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{job.location}</span>
                        <span className="flex items-center gap-1"><DollarSign className="w-3.5 h-3.5" />{job.salary}</span>
                        <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{job.posted}</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-[12px] text-slate-500 dark:text-slate-400 leading-relaxed mb-3">{job.description}</p>

                  <div className="flex flex-wrap gap-2">
                    {job.skills.map((skill, i) => (
                      <span key={i} className="px-2.5 py-1 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[11px] font-semibold text-slate-500 dark:text-slate-400">{skill}</span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col gap-2 shrink-0">
                  <button className="px-5 py-2 rounded-xl bg-indigo-600 text-white text-[12px] font-bold shadow-[0_4px_12px_rgba(99,82,220,0.25)] hover:bg-indigo-700 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200">
                    Apply Now
                  </button>
                  <button
                    onClick={() => setSaved((prev) => { const n = new Set(prev); n.has(index) ? n.delete(index) : n.add(index); return n; })}
                    className={`px-5 py-2 rounded-xl text-[12px] font-semibold border transition-all duration-200 hover:scale-[1.02] ${saved.has(index) ? "bg-indigo-50 dark:bg-indigo-950 border-indigo-200 dark:border-indigo-800 text-indigo-600" : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-600"}`}
                  >
                    <span className="flex items-center gap-1.5">
                      <Bookmark className={`w-3.5 h-3.5 ${saved.has(index) ? "fill-indigo-600" : ""}`} />
                      {saved.has(index) ? "Saved" : "Save"}
                    </span>
                  </button>
                  <button className="px-5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-400 dark:text-slate-500 text-[12px] font-semibold hover:border-slate-300 dark:hover:border-slate-600 transition-all duration-200 flex items-center justify-center">
                    <ExternalLink className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </DashboardLayout>
  );
}
