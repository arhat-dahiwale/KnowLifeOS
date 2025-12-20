"use client";

import { useState, useEffect } from "react";
import { 
  Plus, 
  Calendar as CalendarIcon, 
  Clock,
  Zap,
  Layout,
  User,       
  Trash2,     
  Edit2,
  Github, 
  Figma, 
  Globe, 
  Cpu,   
  Search,
  MoreHorizontal
} from "lucide-react";
import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css"; 
import clsx from "clsx";
import Link from "next/link";
import {useParams} from "next/navigation";

// --- MOCK DATA ---

const domains = [
  { 
    id: 1, 
    name: "AI/ML", 
    icon: "🧠", 
    color: "bg-purple-500", 
    banner: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1000&auto=format&fit=crop", 
    items: ["Neural Nets", "Python"] 
  },
  { 
    id: 2, 
    name: "Web Dev", 
    icon: "🌐", 
    color: "bg-blue-500", 
    banner: "https://images.unsplash.com/photo-1555099962-4199c345e5dd?q=80&w=1000&auto=format&fit=crop", 
    items: ["Portfolio", "SaaS"] 
  },
  { 
    id: 3, 
    name: "Finance", 
    icon: "💰", 
    color: "bg-emerald-500", 
    banner: "https://images.unsplash.com/photo-1611974765270-ca12586343bb?q=80&w=1000&auto=format&fit=crop", 
    items: ["Tax 2024", "Stocks"] 
  },
  { 
    id: 4, 
    name: "Music", 
    icon: "🎵", 
    color: "bg-pink-500", 
    banner: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?q=80&w=1000&auto=format&fit=crop", 
    items: ["Production", "Piano"] 
  },
];

const team = [
  { id: 1, name: "You", status: "online", img: "https://github.com/shadcn.png" },
  { id: 2, name: "Alice", status: "busy", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop" },
];

const events = [
  { id: 1, title: "Submit AI Project", domain: "AI/ML", date: "Today", color: "text-purple-400" },
  { id: 2, title: "Client Meeting", domain: "Web Dev", date: "Tomorrow", color: "text-blue-400" },
  { id: 3, title: "Monthly Review", domain: "Finance", date: "Fri, 12th", color: "text-emerald-400" },
];

export default function CompanyDashboard() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [heatmapData, setHeatmapData] = useState<number[]>([]);
  const params = useParams();
  const companyId = params.companyId as string;

  // UPDATED: Generate 60 items (3 rows * 20 columns)
  useEffect(() => {
    const randomLevels = Array.from({ length: 60 }).map(() => Math.random());
    setHeatmapData(randomLevels);
  }, []);

  return (
    <div className="flex-1 bg-white dark:bg-black p-8 overflow-y-auto font-sans">
      
      {/* --- HEADER ROW: Heatmap | Center Dock | Pulse --- */}
      <div className="flex flex-col md:flex-row gap-8 mb-10 items-end justify-between">
        
        {/* 1. Heatmap (3 Rows x 20 Cols) */}
        <div className="flex flex-col gap-2 shrink-0">
          <div className="flex items-center gap-2 text-slate-900 dark:text-white font-bold text-lg">
             <Zap className="size-5 text-yellow-500" /> 
             Activity
          </div>
          
          <div className="grid grid-rows-3 grid-flow-col gap-1 w-max">
            {heatmapData.length > 0 ? (
              heatmapData.map((level, i) => (
                <div 
                  key={i} 
                  className={clsx(
                    "size-3 rounded-[2px] transition-colors",
                    level > 0.7 ? "bg-emerald-500" 
                    : level > 0.4 ? "bg-emerald-500/50"
                    : "bg-slate-200 dark:bg-slate-800"
                  )}
                  title={`Activity Level ${level.toFixed(1)}`}
                />
              ))
            ) : (
               // Loading Skeleton (60 items)
               Array.from({ length: 60 }).map((_, i) => (
                 <div key={i} className="size-3 rounded-[2px] bg-slate-200 dark:bg-slate-800" />
               ))
            )}
          </div>
        </div>

        {/* 2. CENTER: Command Deck (Lowered & With Labels) */}
        {/* translate-y-3: Pushes the whole dock DOWN to fix the "lifted" look */}
        <div className="flex-1 px-4 flex items-center justify-end min-w-0 translate-y-3"> 
          
          <div className="flex items-center justify-end gap-3 w-full lg:w-auto">
            
            {/* SCROLLABLE BOOKMARKS AREA 
               - pb-5: Extra bottom padding to make room for the text labels
            */}
            <div className="max-w-[400px] overflow-x-auto flex items-center justify-start gap-2 px-2 pt-1 pb-5 no-scrollbar mask-gradient">
              {[
                { icon: <Github className="size-5" />, label: "GitHub" },
                { icon: <Figma className="size-5" />, label: "Figma" },
                { icon: <Globe className="size-5" />, label: "Vercel" },
                { icon: <Cpu className="size-5" />, label: "System" },
                { icon: <Zap className="size-5" />, label: "Analytics" },
                { icon: <Layout className="size-5" />, label: "Board" },
                { icon: <Clock className="size-5" />, label: "Time" },
                { icon: <User className="size-5" />, label: "Admin" }, 
                { icon: <MoreHorizontal className="size-5" />, label: "More" },
              ].map((item, idx) => (
                <button 
                  key={idx}
                  className="shrink-0 group relative size-11 mr-1 rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-500 hover:bg-slate-800 dark:hover:bg-slate-800 transition-all shadow-sm "
                >
                  {item.icon}
                  
                  {/* LABEL (Always Visible Below) */}
                  <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 text-[9px] font-medium text-slate-500 dark:text-slate-400 group-hover:text-slate-200 transition-colors whitespace-nowrap">
                    {item.label}
                  </span>
                </button>
              ))}
            </div>

            {/* FIXED DIVIDER & SEARCH */}
            {/* mb-4: Pushes this section up slightly to align with icons since it doesn't have text below */}
            <div className="flex items-center gap-3 shrink-0 mb-4">
               <div className="h-8 w-px bg-slate-200 dark:bg-slate-800" />

               <button className="group relative flex items-center gap-2 h-11 px-5 rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-slate-500 hover:text-white text-slate-400 transition-all shadow-sm">
                  <Search className="size-4 group-hover:text-emerald-400 transition-colors" />
                  <span className="text-sm font-medium group-hover:text-slate-200 transition-colors">Search...</span>
                  <span className="ml-2 text-[10px] px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-slate-500 border border-slate-300 dark:border-slate-700">⌘K</span>
               </button>
            </div>

          </div>
        </div>

        {/* 3. Team Pulse & User Profile */}
        <div className="flex items-center gap-6 shrink-0">
          
          <div className="flex flex-col items-end">
            <span className="text-xs font-medium text-slate-500 mb-1 flex items-center gap-1">
              <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Team Pulse
            </span>
            <div className="flex -space-x-2">
              {team.map((member) => (
                <div key={member.id} className="relative hover:z-10 hover:scale-105 transition-transform">
                  <img 
                    src={member.img} 
                    alt={member.name} 
                    className="size-11 rounded-full border-2 border-white dark:border-black object-cover" 
                  />
                  <div className={clsx(
                    "absolute bottom-0 right-0 size-2 rounded-full border border-white dark:border-black",
                    member.status === 'online' ? "bg-emerald-500" : "bg-slate-500"
                  )} />
                </div>
              ))}
              <button className="size-11 rounded-full border-2 border-white dark:border-black bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                <Plus className="size-3" />
              </button>
            </div>
          </div>

          <div className="h-10 w-px bg-slate-200 dark:bg-slate-800" />
          
          <button className="group relative">
            <div className="size-11 mt-4 rounded-full bg-slate-100 dark:bg-slate-900 flex items-center justify-center text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-600 transition-all">
               <User className="size-5" />
            </div>
            <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-[10px] font-medium bg-slate-800 text-white px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
              My Profile
            </span>
          </button>

        </div>
      </div>

      {/* --- MAIN CONTENT --- */}
      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* LEFT: Domains */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-6">
             <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
               <Layout className="size-6 text-blue-500" />
               Domains
             </h2>
             <button className="flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-full border border-slate-900 dark:border-white bg-slate-900 dark:bg-black text-white dark:text-white hover:opacity-90 dark:hover:opacity-90 transition-all">
               <Plus className="size-4" /> New Domain
             </button>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            {domains.map((domain) => (
              <Link 
                key={domain.id} 
                href={`/${companyId}/${domain.name.toLowerCase().replace("/", "-").replace(/\s+/g, "-")}`}
              >    
              <div 
                key={domain.id} 
                className="group relative flex flex-col rounded-xl overflow-hidden bg-white dark:bg-black border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition-all cursor-pointer"
              >
                <div className="h-28 w-full bg-slate-800 relative">
                  <img src={domain.banner} alt="banner" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="p-2 rounded-full bg-black/50 hover:bg-black/80 text-white backdrop-blur-md transition-colors" title="Edit Domain">
                      <Edit2 className="size-3.5" />
                    </button>
                    <button className="p-2 rounded-full bg-black/50 hover:bg-red-900/80 text-white hover:text-red-200 backdrop-blur-md transition-colors" title="Delete Domain">
                      <Trash2 className="size-3.5" />
                    </button>
                  </div>
                </div>
                <div className="px-5 pb-5 relative">
                  <div className={`absolute -top-10 left-5 size-20 rounded-full border-4 border-white dark:border-black ${domain.color} flex items-center justify-center text-3xl shadow-sm z-10`}>
                    {domain.icon}
                  </div>
                  <div className="pt-12">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white leading-tight">{domain.name}</h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{domain.items.length} Active Workspaces</p>
                    <div className="flex gap-2 mt-4 flex-wrap">
                       {domain.items.map((item, idx) => (
                         <span key={idx} className="text-[10px] font-medium uppercase tracking-wider px-2 py-1 rounded bg-slate-100 dark:bg-slate-900 text-slate-500 border border-slate-200 dark:border-slate-800">{item}</span>
                       ))}
                    </div>
                  </div>
                </div>
              </div>
              </Link>
            ))}
          </div>
        </div>

        {/* RIGHT: Calendar & Events */}
        <div className="w-full lg:w-[320px] flex flex-col gap-6">
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-black border border-slate-200 dark:border-slate-800">
             <DayPicker
               mode="single"
               selected={date}
               onSelect={setDate}
               className="!m-0 flex justify-center"
               modifiersClassNames={{
                 selected: "bg-blue-600 text-white rounded-full hover:bg-blue-500",
                 today: "text-blue-400 font-bold"
               }}
               styles={{
                 head_cell: { color: "#64748b" },
                 day: { color: "#94a3b8" },
                 caption: { color: "#f8fafc" },
               }}
             />
          </div>

          <div className="flex-1 rounded-2xl bg-slate-50 dark:bg-black border border-slate-200 dark:border-slate-800 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <CalendarIcon className="size-4 text-slate-400" />
                Up Next
              </h3>
              <span className="text-xs font-medium text-slate-500 bg-slate-200 dark:bg-slate-800 px-2 py-1 rounded-full">7 Days</span>
            </div>

            <div className="space-y-6">
              {events.map((event) => (
                <div key={event.id} className="flex gap-4 group cursor-pointer">
                  <div className="flex flex-col items-center mt-1">
                    <div className="size-2 rounded-full bg-slate-600 group-hover:bg-blue-500 transition-colors" />
                    <div className="w-px h-full bg-slate-800 my-1 group-last:hidden" />
                  </div>
                  <div className="pb-2">
                    <p className={`text-xs font-bold ${event.color} mb-0.5`}>{event.domain}</p>
                    <h4 className="text-sm font-medium text-slate-200 group-hover:text-white transition-colors">{event.title}</h4>
                    <p className="text-xs text-slate-500 flex items-center gap-1 mt-1"><Clock className="size-3" /> {event.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}