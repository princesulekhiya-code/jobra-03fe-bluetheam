"use client";

import { useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Bell, Moon, Lock, Download, Trash2, Shield, Globe, Database } from "lucide-react";

function SectionCard({ title, icon: Icon, danger, children }: { title: string; icon: React.ElementType; danger?: boolean; children: React.ReactNode }) {
  return (
    <div className={`rounded-2xl border shadow-sm dark:shadow-slate-950/20 p-6 mb-5 ${danger ? "bg-red-50 dark:bg-red-950 border-red-100 dark:border-red-800" : "bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-700"}`}>
      <div className={`flex items-center gap-2.5 mb-5 pb-4 border-b ${danger ? "border-red-100 dark:border-red-800" : "border-slate-100 dark:border-slate-700"}`}>
        <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${danger ? "bg-red-100 dark:bg-red-950" : "bg-indigo-50 dark:bg-indigo-950"}`}>
          <Icon className={`w-4 h-4 ${danger ? "text-red-500" : "text-indigo-600"}`} />
        </div>
        <h2 className="text-[14px] font-bold text-slate-900 dark:text-white">{title}</h2>
      </div>
      {children}
    </div>
  );
}

function Toggle({ defaultOn = false }: { defaultOn?: boolean }) {
  const [on, setOn] = useState(defaultOn);
  return (
    <button
      onClick={() => setOn(!on)}
      className={`relative w-11 h-6 rounded-full transition-colors duration-300 ${on ? "bg-indigo-600" : "bg-slate-200 dark:bg-slate-700"}`}
    >
      <div className={`absolute top-1 w-4 h-4 rounded-full bg-white dark:bg-slate-900 shadow-sm dark:shadow-slate-950/20 transition-transform duration-300 ${on ? "translate-x-6" : "translate-x-1"}`} />
    </button>
  );
}

function SettingRow({ label, desc, action }: { label: string; desc: string; action: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between py-3.5 border-b border-slate-100 dark:border-slate-700 last:border-0">
      <div>
        <div className="text-[13px] font-semibold text-slate-800 dark:text-slate-100">{label}</div>
        <div className="text-[11px] text-slate-400 dark:text-slate-500 mt-0.5">{desc}</div>
      </div>
      {action}
    </div>
  );
}

function ActionBtn({ label, danger }: { label: string; danger?: boolean }) {
  return (
    <button className={`px-4 py-1.5 rounded-xl text-[12px] font-semibold border transition-all duration-200 hover:scale-[1.02] ${danger ? "border-red-200 dark:border-red-800 text-red-500 hover:bg-red-50 dark:hover:bg-red-950" : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"}`}>
      {label}
    </button>
  );
}

export default function SettingsPage() {
  return (
    <DashboardLayout>
      <div className="p-8 max-w-3xl mx-auto">

        {/* Page Header */}
        <div className="mb-8">
          <p className="text-[11px] font-bold tracking-[0.3em] uppercase text-slate-400 dark:text-slate-500 mb-2">✦ Account</p>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white leading-tight">
            Account{" "}
            <span style={{ background: "linear-gradient(135deg, #6352dc 0%, #8b5cf6 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              Settings
            </span>
          </h1>
          <p className="text-[13px] text-slate-400 dark:text-slate-500 mt-1">Manage your preferences, security and privacy</p>
        </div>

        {/* Notifications */}
        <SectionCard title="Notifications" icon={Bell}>
          <div className="divide-y divide-slate-100 dark:divide-slate-700">
            {[
              { label: "Email notifications", desc: "Receive updates and alerts via email", on: true },
              { label: "Push notifications", desc: "Get real-time alerts on your device", on: true },
              { label: "Job match alerts", desc: "Notify when new matches are found", on: true },
              { label: "Interview reminders", desc: "Get reminded about scheduled interviews", on: false },
              { label: "Weekly summary", desc: "Receive a weekly digest of your activity", on: false },
            ].map((item) => (
              <SettingRow key={item.label} label={item.label} desc={item.desc} action={<Toggle defaultOn={item.on} />} />
            ))}
          </div>
        </SectionCard>

        {/* Appearance */}
        <SectionCard title="Appearance" icon={Moon}>
          <div className="mb-5">
            <p className="text-[11px] font-bold text-slate-400 dark:text-slate-500 mb-3 uppercase tracking-wider">Theme</p>
            <div className="grid grid-cols-3 gap-3">
              {[
                { name: "Light", preview: "bg-white border-indigo-400 ring-2 ring-indigo-100" },
                { name: "Dark", preview: "bg-slate-900 border-slate-700" },
                { name: "Auto", preview: "bg-gradient-to-r from-white to-slate-900 border-slate-300" },
              ].map(({ name, preview }) => (
                <button key={name} className={`p-3 rounded-xl border-2 transition-all duration-200 ${name === "Light" ? "border-indigo-400 ring-2 ring-indigo-100 dark:ring-indigo-900" : "border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600"}`}>
                  <div className={`h-8 rounded-lg mb-2 ${preview.includes("bg-") ? preview.split(" ")[0] : "bg-white dark:bg-slate-900"}`} />
                  <div className="text-[12px] font-semibold text-slate-700 dark:text-slate-200">{name}</div>
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="text-[11px] font-bold text-slate-400 dark:text-slate-500 mb-2 uppercase tracking-wider">Language</p>
            <select className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-800 dark:text-slate-100 text-[13px] focus:outline-none focus:border-indigo-400">
              <option>English (US)</option>
              <option>Spanish</option>
              <option>French</option>
              <option>German</option>
            </select>
          </div>
        </SectionCard>

        {/* Privacy & Security */}
        <SectionCard title="Privacy & Security" icon={Lock}>
          <SettingRow
            label="Profile visibility"
            desc="Control who can see your profile"
            action={
              <select className="px-3 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-[12px] font-semibold text-slate-700 dark:text-slate-200 focus:outline-none focus:border-indigo-400">
                <option>Public</option>
                <option>Private</option>
                <option>Connections only</option>
              </select>
            }
          />
          <SettingRow label="Two-factor authentication" desc="Add an extra layer of security to your account" action={<ActionBtn label="Enable" />} />
          <SettingRow label="Change password" desc="Last changed 3 months ago" action={<ActionBtn label="Update" />} />
          <SettingRow label="Active sessions" desc="Manage your active login sessions" action={<ActionBtn label="View All" />} />
        </SectionCard>

        {/* Data & Storage */}
        <SectionCard title="Data & Storage" icon={Database}>
          <SettingRow
            label="Download your data"
            desc="Get a complete copy of all your JOBRA data"
            action={
              <button className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[12px] font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors duration-200">
                <Download className="w-3.5 h-3.5" /> Export
              </button>
            }
          />
          <SettingRow
            label="Storage used"
            desc="127 MB of 5 GB used"
            action={
              <div className="flex items-center gap-3">
                <div className="w-24 h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div className="w-[2.5%] h-full bg-indigo-500 rounded-full" />
                </div>
                <span className="text-[12px] font-bold text-indigo-600">2.5%</span>
              </div>
            }
          />
        </SectionCard>

        {/* Danger Zone */}
        <SectionCard title="Danger Zone" icon={Trash2} danger>
          <SettingRow
            label="Delete account"
            desc="Permanently delete your account and all associated data — this cannot be undone"
            action={<ActionBtn label="Delete Account" danger />}
          />
        </SectionCard>

      </div>
    </DashboardLayout>
  );
}
