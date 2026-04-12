"use client";

import { DashboardLayout } from "@/components/DashboardLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Mail, Phone, MapPin, Briefcase, Save, Camera, User, Target, Link2 } from "lucide-react";

function SectionCard({ title, icon: Icon, children }: { title: string; icon: React.ElementType; children: React.ReactNode }) {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm dark:shadow-slate-950/20 p-6 mb-5">
      <div className="flex items-center gap-2.5 mb-5 pb-4 border-b border-slate-100 dark:border-slate-700">
        <div className="w-8 h-8 rounded-xl bg-indigo-50 dark:bg-indigo-950 flex items-center justify-center">
          <Icon className="w-4 h-4 text-indigo-600" />
        </div>
        <h2 className="text-[14px] font-bold text-slate-900 dark:text-white">{title}</h2>
      </div>
      {children}
    </div>
  );
}

function FieldInput({ id, label, icon: Icon, type = "text", defaultValue }: { id: string; label: string; icon?: React.ElementType; type?: string; defaultValue?: string }) {
  return (
    <div>
      <Label htmlFor={id} className="text-[11px] font-bold text-slate-400 dark:text-slate-500 mb-1.5 block uppercase tracking-wider">{label}</Label>
      <div className="relative">
        {Icon && <Icon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300 dark:text-slate-500" />}
        <Input
          id={id}
          type={type}
          defaultValue={defaultValue}
          className={`${Icon ? "pl-10" : ""} bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 placeholder:text-slate-300 dark:placeholder:text-slate-600 focus:border-indigo-400 focus:ring-indigo-100 dark:focus:ring-indigo-900 rounded-xl text-[13px] h-10`}
        />
      </div>
    </div>
  );
}

export default function ProfilePage() {
  return (
    <DashboardLayout>
      <div className="p-8 max-w-3xl mx-auto">

        {/* Page Header */}
        <div className="mb-8 flex items-start justify-between">
          <div>
            <p className="text-[11px] font-bold tracking-[0.3em] uppercase text-slate-400 dark:text-slate-500 mb-2">✦ Account</p>
            <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white leading-tight">
              Profile{" "}
              <span style={{ background: "linear-gradient(135deg, #6352dc 0%, #8b5cf6 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                Settings
              </span>
            </h1>
            <p className="text-[13px] text-slate-400 dark:text-slate-500 mt-1">Manage your personal information and career goals</p>
          </div>
          <button className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-[13px] font-bold shadow-[0_4px_16px_rgba(99,82,220,0.3)] hover:bg-indigo-700 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200">
            <Save className="w-4 h-4" />
            Save Changes
          </button>
        </div>

        {/* Avatar */}
        <SectionCard title="Profile Photo" icon={Camera}>
          <div className="flex items-center gap-5">
            <div className="relative group">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center text-white text-2xl font-bold shadow-[0_4px_16px_rgba(99,82,220,0.3)]">
                MV
              </div>
              <div className="absolute inset-0 rounded-2xl bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center cursor-pointer">
                <Camera className="w-5 h-5 text-white" />
              </div>
            </div>
            <div>
              <button className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 text-[12px] font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors duration-200 mb-1.5">
                <Camera className="w-3.5 h-3.5" /> Change Photo
              </button>
              <p className="text-[11px] text-slate-400 dark:text-slate-500">JPG, PNG or GIF. Max size 2MB.</p>
            </div>
          </div>
        </SectionCard>

        {/* Personal Info */}
        <SectionCard title="Personal Information" icon={User}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FieldInput id="firstName" label="First Name" defaultValue="Marcus" />
            <FieldInput id="lastName" label="Last Name" defaultValue="Vane" />
            <div className="md:col-span-2">
              <FieldInput id="email" label="Email" icon={Mail} type="email" defaultValue="marcus.vane@email.com" />
            </div>
            <FieldInput id="phone" label="Phone" icon={Phone} type="tel" defaultValue="+1 (555) 123-4567" />
            <FieldInput id="location" label="Location" icon={MapPin} defaultValue="San Francisco, CA" />
          </div>
        </SectionCard>

        {/* Professional Info */}
        <SectionCard title="Professional Information" icon={Briefcase}>
          <div className="grid grid-cols-1 gap-4">
            <FieldInput id="title" label="Current Title" icon={Briefcase} defaultValue="Lead Product Designer" />
            <FieldInput id="company" label="Company" defaultValue="DesignFlow Systems" />
            <div className="grid grid-cols-2 gap-4">
              <FieldInput id="experience" label="Years of Experience" type="number" defaultValue="8" />
              <div>
                <Label htmlFor="industry" className="text-[11px] font-bold text-slate-400 dark:text-slate-500 mb-1.5 block uppercase tracking-wider">Industry</Label>
                <select id="industry" className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-800 dark:text-slate-100 text-[13px] focus:outline-none focus:border-indigo-400">
                  <option>Technology</option>
                  <option>Design</option>
                  <option>Finance</option>
                  <option>Healthcare</option>
                </select>
              </div>
            </div>
            <FieldInput id="linkedin" label="LinkedIn Profile" icon={Link2} defaultValue="linkedin.com/in/marcusvane" />
            <FieldInput id="portfolio" label="Portfolio URL" icon={Link2} defaultValue="marcusvane.design" />
          </div>
        </SectionCard>

        {/* Career Goals */}
        <SectionCard title="Career Goals" icon={Target}>
          <div className="space-y-4">
            <FieldInput id="targetRole" label="Target Role" defaultValue="Design Director" />
            <FieldInput id="targetCompanies" label="Target Companies" defaultValue="Apple, Meta, Google, Airbnb" />
            <div>
              <Label htmlFor="timeline" className="text-[11px] font-bold text-slate-400 dark:text-slate-500 mb-1.5 block uppercase tracking-wider">Timeline</Label>
              <select id="timeline" className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-800 dark:text-slate-100 text-[13px] focus:outline-none focus:border-indigo-400">
                <option>Within 3 months</option>
                <option>3-6 months</option>
                <option>6-12 months</option>
                <option>1+ years</option>
              </select>
            </div>
          </div>
        </SectionCard>

      </div>
    </DashboardLayout>
  );
}

