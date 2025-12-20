"use client";

import { useParams } from "next/navigation";
import { 
  Clock, FileText, Activity, PlayCircle, 
  FileCode, Image as ImageIcon 
} from "lucide-react";
import clsx from "clsx";
import DomainNavbar from "@/components/layout/DomainNavbar";

// --- MOCK DATA ---
const ACTIVE_PROJECTS = [
  { id: 1, name: "Neural Net V2", progress: 65, daysLeft: 4, color: "bg-blue-500" },
  { id: 2, name: "Docs Rewrite", progress: 30, daysLeft: 12, color: "bg-purple-500" },
  { id: 3, name: "Mobile App", progress: 90, daysLeft: 2, color: "bg-emerald-500" },
];

const RECENT_FILES = [
  { id: 1, name: "model_training.py", date: "2h ago", icon: <FileCode className="size-6 text-blue-400" /> },
  { id: 2, name: "Architecture.png", date: "5h ago", icon: <ImageIcon className="size-6 text-pink-400" /> },
  { id: 3, name: "Q4 Goals.md", date: "1d ago", icon: <FileText className="size-6 text-slate-400" /> },
  { id: 4, name: "Meeting Notes", date: "2d ago", icon: <FileText className="size-6 text-slate-400" /> },
];

const ACTIVITY_LOG = [
  { id: 1, user: "Alice", action: "pushed to", target: "Main Repo", time: "Just now" },
  { id: 2, user: "Bob", action: "commented on", target: "Design Review", time: "15m ago" },
  { id: 3, user: "You", action: "completed", target: "Setup DB", time: "2h ago" },
  { id: 4, user: "Charlie", action: "uploaded", target: "Asset_Bundle.zip", time: "5h ago" },
];

export default function WorkspaceHUD() {
  const params = useParams();
  
  // 1. Get Params
  const companyId = params.companyId as string;
  const rawDomain = params.domainId as string;
  const rawWorkspace = params.workspaceId as string;
  
  // 2. Format Names
  const domainName = rawDomain?.replace(/-/g, " ").replace(/\b\w/g, l => l.toUpperCase());
  const workspaceName = rawWorkspace?.replace(/-/g, " ").replace(/\b\w/g, l => l.toUpperCase());

  return (
    <div className="flex flex-col h-full bg-slate-50 dark:bg-black text-slate-900 dark:text-slate-100">
      
      {/* 1. NAVBAR */}
      <DomainNavbar 
        companyId={companyId}
        domainName={domainName} 
        workspaceName={workspaceName} 
      />

      {/* 2. MAIN HUD CONTENT */}
      <div className="flex-1 overflow-y-auto p-8">
        
        {/* HEADER GREETING */}
        <div className="flex items-end justify-between mb-10">
          <div>
            <h1 className="text-3xl font-bold mb-1">Welcome back, Traveler</h1>
            <p className="text-slate-500 text-sm">Here is what is happening in <span className="text-blue-500 font-bold">{workspaceName}</span></p>
          </div>
          <div className="flex items-center gap-4">
             <div className="text-right hidden md:block">
                <p className="text-2xl font-mono font-bold">12:45</p>
                <p className="text-xs text-slate-500 uppercase tracking-widest">Friday, Oct 24</p>
             </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-20">
          
          {/* --- LEFT COL: TIMELINE & FILES (Span 2) --- */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* A. MASTER TIMELINE */}
            <section>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <Clock className="size-4" /> Active Sprints
                </h2>
                <button className="text-xs text-blue-500 hover:underline">View Roadmap</button>
              </div>
              
              <div className="bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
                 <div className="flex justify-between text-xs text-slate-600 dark:text-slate-500 border-b border-slate-200 dark:border-slate-800 pb-2 mb-4 font-mono">
                    <span>OCT 21</span>
                    <span>OCT 28</span>
                    <span>NOV 04</span>
                    <span>NOV 11</span>
                 </div>
                 
                 <div className="space-y-6">
                   {ACTIVE_PROJECTS.map(proj => (
                     <div key={proj.id} className="group cursor-pointer">
                        <div className="flex justify-between text-xs mb-1">
                          <span className="font-bold group-hover:text-blue-400 transition-colors">{proj.name}</span>
                          <span className="text-slate-500">{proj.daysLeft} days left</span>
                        </div>
                        <div className="h-3 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden relative">
                          <div 
                            className={clsx("h-full rounded-full opacity-80 group-hover:opacity-100 transition-all shadow-[0_0_10px_rgba(0,0,0,0.2)]", proj.color)} 
                            style={{ width: `${proj.progress}%` }} 
                          />
                        </div>
                     </div>
                   ))}
                 </div>
              </div>
            </section>

            {/* B. RECENT FILES */}
            <section>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <FileText className="size-4" /> Jump Back In
                </h2>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                 {RECENT_FILES.map(file => (
                   <div key={file.id} className="bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 p-4 rounded-xl hover:border-blue-500/50 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all cursor-pointer group">
                      <div className="mb-3 group-hover:scale-110 transition-transform duration-300">{file.icon}</div>
                      <p className="font-bold text-sm truncate mb-1">{file.name}</p>
                      <p className="text-[10px] text-slate-500">{file.date}</p>
                   </div>
                 ))}
                 <div className="border-2 border-dashed border-slate-200 dark:border-slate-800 p-4 rounded-xl flex flex-col items-center justify-center text-slate-400 hover:text-slate-200 hover:border-slate-600 transition-colors cursor-pointer">
                    <PlayCircle className="size-6 mb-2 opacity-50" />
                    <span className="text-xs font-bold">New File</span>
                 </div>
              </div>
            </section>

          </div>

          {/* --- RIGHT COL: ACTIVITY PULSE (Span 1) --- */}
          <div className="lg:col-span-1">
             <section className="h-full flex flex-col">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                    <Activity className="size-4" /> Team Pulse
                  </h2>
                  <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                </div>

                <div className="flex-1 bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
                   <div className="relative border-l-2 border-slate-100 dark:border-slate-800 space-y-8 ml-2">
                      {ACTIVITY_LOG.map((log) => (
                        <div key={log.id} className="ml-6 relative">
                           <div className="absolute -left-[31px] top-1 h-3 w-3 rounded-full bg-slate-200 dark:bg-slate-700 ring-4 ring-white dark:ring-[#0B0B0F]" />
                           <p className="text-sm">
                             <span className="font-bold text-slate-800 dark:text-slate-200">{log.user}</span> 
                             <span className="text-slate-500 text-xs mx-1">{log.action}</span>
                             <span className="text-blue-500 font-medium cursor-pointer hover:underline">{log.target}</span>
                           </p>
                           <p className="text-[10px] text-slate-400 mt-1">{log.time}</p>
                        </div>
                      ))}
                   </div>
                   
                   <button className="w-full mt-8 py-2 text-xs font-bold text-slate-500 hover:text-slate-800 dark:hover:text-slate-300 border border-transparent hover:border-slate-200 dark:hover:border-slate-800 rounded-lg transition-colors">
                      View Full Audit Log
                   </button>
                </div>
             </section>
          </div>

        </div>
      </div>
    </div>
  );
}