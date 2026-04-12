"use client";

import { useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { MessageSquare, Calendar, Star, Briefcase, CheckCircle, Clock, Search, MapPin } from "lucide-react";
import { ImageWithFallback } from "@/components/ImageWithFallback";

const MENTORS = [
  { name: "Sarah Chen", title: "Senior Product Designer", company: "Meta", experience: "12+ years", rating: 4.9, reviews: 47, expertise: ["Product Design", "Design Systems", "Mentorship"], sessions: 150, availability: "Available this week", availColor: "emerald", price: "$120/hr", image: "https://images.unsplash.com/photo-1655249493799-9cee4fe983bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMHBvcnRyYWl0JTIwaGVhZHNob3R8ZW58MXx8fHwxNzc0Nzc5NzE0fDA&ixlib=rb-4.1.0&q=80&w=1080" },
  { name: "Michael Rodriguez", title: "Design Director", company: "Google", experience: "15+ years", rating: 5.0, reviews: 63, expertise: ["Leadership", "Strategy", "Team Building"], sessions: 200, availability: "Limited spots", availColor: "amber", price: "$150/hr", image: "https://images.unsplash.com/photo-1672685667592-0392f458f46f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYW4lMjBwb3J0cmFpdCUyMGhlYWRzaG90fGVufDF8fHx8MTc3NDg2MjM0N3ww&ixlib=rb-4.1.0&q=80&w=1080" },
  { name: "Emily Watson", title: "Lead UX Researcher", company: "Apple", experience: "10+ years", rating: 4.8, reviews: 38, expertise: ["UX Research", "User Testing", "Data Analysis"], sessions: 95, availability: "Available next week", availColor: "emerald", price: "$110/hr", image: "https://images.unsplash.com/photo-1655249493799-9cee4fe983bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMHBvcnRyYWl0JTIwaGVhZHNob3R8ZW58MXx8fHwxNzc0Nzc5NzE0fDA&ixlib=rb-4.1.0&q=80&w=1080" },
  { name: "David Kim", title: "VP of Design", company: "Airbnb", experience: "18+ years", rating: 4.9, reviews: 52, expertise: ["Career Growth", "Portfolio Review", "Interview Prep"], sessions: 175, availability: "Book 2 weeks ahead", availColor: "slate", price: "$175/hr", image: "https://images.unsplash.com/photo-1672685667592-0392f458f46f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYW4lMjBwb3J0cmFpdCUyMGhlYWRzaG90fGVufDF8fHx8MTc3NDg2MjM0N3ww&ixlib=rb-4.1.0&q=80&w=1080" },
];

const AVAIL_COLOR: Record<string, string> = {
  emerald: "bg-emerald-50 dark:bg-emerald-950 text-emerald-600 border-emerald-200 dark:border-emerald-800",
  amber: "bg-amber-50 dark:bg-amber-950 text-amber-600 border-amber-200 dark:border-amber-800",
  slate: "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-700",
};

const FILTERS = ["All Mentors", "Product Design", "UX Research", "Leadership", "Career Transition"];

export default function MentorsPage() {
  const [activeFilter, setActiveFilter] = useState("All Mentors");

  return (
    <DashboardLayout>
      <div className="p-8 max-w-5xl mx-auto">

        {/* Page Header */}
        <div className="mb-8">
          <p className="text-[11px] font-bold tracking-[0.3em] uppercase text-slate-400 dark:text-slate-500 mb-2">✦ Expert Network</p>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white leading-tight">
            Career{" "}
            <span style={{ background: "linear-gradient(135deg, #6352dc 0%, #8b5cf6 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              Mentors
            </span>
          </h1>
          <p className="text-[13px] text-slate-400 dark:text-slate-500 mt-1">Connect with experienced professionals who can accelerate your career growth.</p>
        </div>

        {/* Filters + Search */}
        <div className="flex flex-wrap items-center gap-3 mb-8">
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
            <input placeholder="Search mentors..." className="pl-9 pr-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-[12px] text-slate-700 dark:text-slate-200 placeholder:text-slate-300 dark:placeholder:text-slate-600 focus:outline-none focus:border-indigo-400 w-48" />
          </div>
        </div>

        {/* Mentor Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {MENTORS.map((mentor, index) => (
            <div key={index} className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm dark:shadow-slate-950/20 p-6 hover:border-slate-200 dark:hover:border-slate-700 hover:shadow-md transition-all duration-200 group">

              {/* Top — Avatar + Info */}
              <div className="flex gap-4 mb-4">
                <div className="relative shrink-0">
                  <ImageWithFallback
                    src={mentor.image}
                    alt={mentor.name}
                    className="w-16 h-16 rounded-2xl object-cover"
                  />
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex items-center justify-center">
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-[15px] font-bold text-slate-900 dark:text-white mb-0.5">{mentor.name}</h3>
                  <p className="text-[12px] text-slate-400 dark:text-slate-500 mb-2 font-medium">{mentor.title} · {mentor.company}</p>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-400 dark:text-slate-500 font-medium">
                    <span className="flex items-center gap-1"><Briefcase className="w-3 h-3" />{mentor.experience}</span>
                    <span className="flex items-center gap-1 text-amber-500">
                      <Star className="w-3 h-3 fill-amber-400" />
                      <span className="font-bold text-slate-700 dark:text-slate-200">{mentor.rating}</span>
                      <span className="text-slate-400 dark:text-slate-500">({mentor.reviews})</span>
                    </span>
                    <span className="flex items-center gap-1"><CheckCircle className="w-3 h-3" />{mentor.sessions} sessions</span>
                  </div>
                </div>
              </div>

              {/* Expertise Tags */}
              <div className="flex flex-wrap gap-2 mb-4">
                {mentor.expertise.map((skill, i) => (
                  <span key={i} className="px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950 border border-indigo-100 dark:border-indigo-800 text-[11px] font-semibold text-indigo-600">{skill}</span>
                ))}
              </div>

              {/* Bottom — Availability + Price + Actions */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-700">
                <div>
                  <div className={`inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-lg border mb-1.5 ${AVAIL_COLOR[mentor.availColor]}`}>
                    <Clock className="w-3 h-3" /> {mentor.availability}
                  </div>
                  <div className="text-[16px] font-extrabold text-slate-900 dark:text-white">{mentor.price}</div>
                </div>
                <div className="flex gap-2">
                  <button className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 text-[12px] font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors duration-200">
                    <MessageSquare className="w-3.5 h-3.5" /> Message
                  </button>
                  <button className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 text-white text-[12px] font-bold shadow-[0_4px_12px_rgba(99,82,220,0.25)] hover:bg-indigo-700 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200">
                    <Calendar className="w-3.5 h-3.5" /> Book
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
