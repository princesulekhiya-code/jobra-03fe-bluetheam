"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, Search, FileText, Briefcase, MessageSquare, Users,
  User, Settings, LogOut, Bell, ChevronRight, Moon, Sun,
} from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
  { icon: Search, label: "Resume Analysis", href: "/resume-analysis" },
  { icon: FileText, label: "Resume Builder", href: "/resume-builder" },
  { icon: Briefcase, label: "Job Matches", href: "/job-matches" },
  { icon: MessageSquare, label: "AI Interview", href: "/interview" },
  { icon: Users, label: "Mentors", href: "/mentors" },
];

const bottomMenuItems = [
  { icon: User, label: "Profile", href: "/profile" },
  { icon: Settings, label: "Settings", href: "/settings" },
  { icon: LogOut, label: "Logout", href: "/login", isLogout: true },
];

interface DashboardLayoutProps {
  children: React.ReactNode;
  userName?: string;
  headerTitle?: string;
  hideHeader?: boolean;
}

export function DashboardLayout({ children, userName = "Marcus Vane", headerTitle, hideHeader }: DashboardLayoutProps) {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="flex h-screen bg-[#f4f6fb] dark:bg-slate-950 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-[200px] bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col shrink-0 shadow-[1px_0_0_rgba(0,0,0,0.04)]">
        {/* Logo */}
        <div className="px-5 py-5 border-b border-slate-100 dark:border-slate-800">
          <Link href="/" className="flex items-center gap-2 group">
            <span className="text-[15px] font-bold text-indigo-600 tracking-tight">Jobra AI</span>
          </Link>
          <p className="text-[9px] text-slate-400 dark:text-slate-500 mt-0.5 ml-0.5 font-medium uppercase tracking-wider">AI Career Platform</p>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 flex flex-col gap-0.5 overflow-y-auto">
          {menuItems.map((item) => {
            const isActive = pathname === item.href || (item.href === "/resume-builder" && pathname?.startsWith("/resume-builder"));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-[12.5px] font-medium transition-all duration-150 group ${
                  isActive
                    ? "bg-indigo-600 text-white shadow-[0_2px_8px_rgba(99,82,220,0.3)]"
                    : "text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-800 dark:hover:text-slate-200"
                }`}
              >
                <item.icon className={`w-4 h-4 shrink-0 transition-colors ${isActive ? "text-white" : "text-slate-400 group-hover:text-slate-600 dark:text-slate-500 dark:group-hover:text-slate-300"}`} />
                <span className="flex-1">{item.label}</span>
                {isActive && <ChevronRight className="w-3 h-3 text-white/60" />}
              </Link>
            );
          })}
        </nav>

        {/* Admin section label */}
        <div className="px-5 pt-2 pb-1">
          <p className="text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Admin</p>
        </div>

        {/* Bottom */}
        <div className="px-3 pb-4 flex flex-col gap-0.5">
          {bottomMenuItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-[12.5px] font-medium transition-all duration-150 group ${
                item.isLogout
                  ? "text-red-400 hover:bg-red-50 dark:hover:bg-red-950 hover:text-red-600"
                  : "text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-800 dark:hover:text-slate-200"
              }`}
            >
              <item.icon className={`w-4 h-4 shrink-0 ${item.isLogout ? "text-red-400" : "text-slate-400 group-hover:text-slate-600 dark:text-slate-500 dark:group-hover:text-slate-300"}`} />
              {item.label}
            </Link>
          ))}
        </div>
      </aside>

      {/* Main area */}
      <div className="flex-1 flex flex-col overflow-hidden min-w-0">
        {/* Top header */}
        {!hideHeader && (
          <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-6 h-14 flex items-center justify-between shrink-0 shadow-[0_1px_0_rgba(0,0,0,0.04)]">
            <div className="flex items-center gap-2">
              <h2 className="text-[14px] font-semibold text-slate-800 dark:text-slate-100">
                {headerTitle || menuItems.find((item) => item.href === pathname)?.label || "Dashboard"}
              </h2>
            </div>

            <div className="flex items-center gap-3">
              {/* Search bar */}
              <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 w-52">
                <Search className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" />
                <input
                  placeholder="Search candidates or jobs..."
                  className="bg-transparent text-[12px] text-slate-500 dark:text-slate-400 outline-none w-full placeholder:text-slate-400 dark:placeholder:text-slate-500"
                />
              </div>

              {/* Theme toggle */}
              <button type="button" onClick={toggleTheme} className="relative p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                {theme === "dark" ? <Sun className="w-4 h-4 text-slate-400 dark:text-slate-300" /> : <Moon className="w-4 h-4 text-slate-500" />}
              </button>

              {/* Notification */}
              <button type="button" className="relative p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                <Bell className="w-4 h-4 text-slate-500 dark:text-slate-400" />
                <div className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-red-500" />
              </button>

              {/* Avatar */}
              <div className="flex items-center gap-2 pl-2 border-l border-slate-100 dark:border-slate-800">
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-[11px] font-bold text-white shadow-sm">
                  {userName.split(" ").map((n) => n[0]).join("")}
                </div>
                <div className="hidden md:block">
                  <p className="text-[12px] font-semibold text-slate-700 dark:text-slate-200">{userName}</p>
                  <p className="text-[10px] text-slate-400 dark:text-slate-500">hr@company.com</p>
                </div>
              </div>
            </div>
          </header>
        )}

        {/* Content */}
        <main className="flex-1 overflow-y-auto custom-scrollbar">{children}</main>

        {/* Footer */}
        <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-6 py-2.5 flex justify-between items-center shrink-0">
          <p className="text-[10px] text-slate-400 dark:text-slate-500">&copy; 2024 JOBRA Inc. All rights reserved.</p>
          <div className="flex gap-4 text-[10px] text-slate-400 dark:text-slate-500">
            <span className="hover:text-slate-600 dark:hover:text-slate-300 cursor-pointer transition-colors">Terms</span>
            <span className="hover:text-slate-600 dark:hover:text-slate-300 cursor-pointer transition-colors">Privacy</span>
            <span className="hover:text-slate-600 dark:hover:text-slate-300 cursor-pointer transition-colors">Status</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
