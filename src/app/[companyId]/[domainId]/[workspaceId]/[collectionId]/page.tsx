"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { 
  KanbanSquare, 
  Layout, 
  Table as TableIcon, 
  Play, 
  Pause, 
  SkipForward, 
  Quote as QuoteIcon,
  MoreHorizontal,
  Plus,
  FolderOpen,
  FileText
} from "lucide-react";
import DomainNavbar from "@/components/layout/DomainNavbar";
import clsx from "clsx";
import SwimlaneBoard from "@/components/kanban/SwimlaneBoard";
import FileGrid from "@/components/files/FileGrid";

// --- MOCK DATA ---
const QUOTE = { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" };
const DAYS_LEFT = 14;
const PROGRESS = 68;

export default function CollectionPage() {
  const params = useParams();
  
  // 1. Get Params & Format Names
  const companyId = params.companyId as string;
  const domainName = (params.domainId as string)?.replace(/-/g, " ").replace(/\b\w/g, l => l.toUpperCase());
  const workspaceName = (params.workspaceId as string)?.replace(/-/g, " ").replace(/\b\w/g, l => l.toUpperCase());
  const collectionName = (params.collectionId as string)?.replace(/-/g, " ").replace(/\b\w/g, l => l.toUpperCase());

  // 2. Local State
  const [isPlaying, setIsPlaying] = useState(false);
  const [view, setView] = useState<"board" | "canvas" | "table" | "files" |"notes" >("board");

  return (
    <div className="flex flex-col h-full bg-slate-50 dark:bg-black text-slate-900 dark:text-slate-100">
      
      {/* 1. NAVIGATION */}
      <DomainNavbar 
        companyId={companyId}
        domainName={domainName} 
        workspaceName={workspaceName} 
        collectionName={collectionName}
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        
        {/* 2. THE CYBER HEADER (Widgets) */}
        <div className="shrink-0 px-8 py-6 border-b border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-black backdrop-blur-sm">
           
           <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                 <h1 className="text-3xl font-bold tracking-tight">{collectionName}</h1>
                 
                 {/* VIEW SWITCHER */}
                 {/* VIEW SWITCHER */}
               <div className="flex bg-slate-100 dark:bg-slate-800 rounded-lg p-1">
                  <button 
                  onClick={() => setView("board")}
                  className={clsx("p-1.5 rounded-md transition-all", view === "board" ? "bg-white dark:bg-black shadow-sm" : "text-slate-400 hover:text-slate-600")}
                  title="Kanban Board"
                  >
                     <KanbanSquare className="size-4" />
                  </button>
                  <button 
                  onClick={() => setView("canvas")}
                  className={clsx("p-1.5 rounded-md transition-all", view === "canvas" ? "bg-white dark:bg-black shadow-sm" : "text-slate-400 hover:text-slate-600")}
                  title="Infinite Canvas"
                  >
                     <Layout className="size-4" />
                  </button>
                  <button 
                  onClick={() => setView("table")}
                  className={clsx("p-1.5 rounded-md transition-all", view === "table" ? "bg-white dark:bg-black shadow-sm" : "text-slate-400 hover:text-slate-600")}
                  title="Data Table"
                  >
                     <TableIcon className="size-4" />
                  </button>
                  {/* NEW TABS */}
                  <div className="w-px h-4 bg-slate-300 dark:bg-slate-700 mx-1 self-center" />
                  <button 
                  onClick={() => setView("files")}
                  className={clsx("p-1.5 rounded-md transition-all", view === "files" ? "bg-white dark:bg-black shadow-sm" : "text-slate-400 hover:text-slate-600")}
                  title="Files & Assets"
                  >
                     <FolderOpen className="size-4" /> {/* Import FolderOpen from lucide-react */}
                  </button>
                  <button 
                  onClick={() => setView("notes")}
                  className={clsx("p-1.5 rounded-md transition-all", view === "notes" ? "bg-white dark:bg-black shadow-sm" : "text-slate-400 hover:text-slate-600")}
                  title="Notes & Docs"
                  >
                     <FileText className="size-4" /> {/* Import FileText from lucide-react */}
                  </button>
               </div>
              </div>

              {/* ACTION BUTTONS */}
              <div className="flex gap-3">
                 {/* --- NEW CYBER BUTTON --- */}
                 <button className="flex items-center gap-2 px-5 py-2 bg-black text-blue-400 border border-blue-500/50 rounded-xl text-sm font-bold shadow-[0_0_15px_rgba(59,130,246,0.4)] hover:shadow-[0_0_25px_rgba(59,130,246,0.6)] hover:text-blue-300 hover:border-blue-400 transition-all">
                    <Plus className="size-4" /> New Task
                 </button>

                 <button className="p-2 border border-slate-200 dark:border-slate-800 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                    <MoreHorizontal className="size-5 text-slate-500" />
                 </button>
              </div>
           </div>

           {/* WIDGET ROW */}
           <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
              
              {/* WIDGET 1: QUOTE */}
              <div className="col-span-1 lg:col-span-2 p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-black flex gap-4 items-start relative overflow-hidden group">
                 <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
                    <QuoteIcon className="size-12" />
                 </div>
                 <div className="h-full w-1 bg-purple-500 rounded-full shrink-0" />
                 <div>
                    <p className="text-sm font-medium italic text-slate-700 dark:text-slate-300">"{QUOTE.text}"</p>
                    <p className="text-xs text-slate-500 mt-2">— {QUOTE.author}</p>
                 </div>
              </div>

              {/* WIDGET 2: PROGRESS & DAYS LEFT */}
              <div className="col-span-1 p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-black flex flex-col justify-between">
                 <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-bold uppercase text-slate-500">Sprint Progress</span>
                    <span className="text-xs font-mono font-bold text-emerald-500">{DAYS_LEFT} days left</span>
                 </div>
                 <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden mb-1">
                    <div className="bg-emerald-500 h-full rounded-full transition-all duration-1000" style={{ width: `${PROGRESS}%` }} />
                 </div>
                 <div className="flex justify-between text-[10px] text-slate-400">
                    <span>0%</span>
                    <span>{PROGRESS}%</span>
                 </div>
              </div>

              {/* WIDGET 3: MUSIC PLAYER */}
              <div className="col-span-1 p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-black flex items-center gap-4">
                 <div className="size-12 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center shrink-0 shadow-lg shadow-indigo-500/20">
                    <div className="flex gap-0.5 items-end h-4">
                       <div className={`w-1 bg-white rounded-full ${isPlaying ? 'animate-music-bar-1' : 'h-2'}`} />
                       <div className={`w-1 bg-white rounded-full ${isPlaying ? 'animate-music-bar-2' : 'h-4'}`} />
                       <div className={`w-1 bg-white rounded-full ${isPlaying ? 'animate-music-bar-3' : 'h-1'}`} />
                    </div>
                 </div>
                 <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold truncate">LoFi Study Beats</p>
                    <p className="text-[10px] text-slate-500 truncate">Chill Hop Music</p>
                 </div>
                 <div className="flex gap-1">
                    <button 
                       onClick={() => setIsPlaying(!isPlaying)}
                       className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                    >
                       {isPlaying ? <Pause className="size-4" /> : <Play className="size-4" />}
                    </button>
                    <button className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                       <SkipForward className="size-4" />
                    </button>
                 </div>
              </div>

           </div>
        </div>

        {/* 3. THE WORKSPACE (BOARD/CANVAS) */}
        <div className="flex-1 overflow-x-auto overflow-y-hidden p-8 bg-slate-50/50 dark:bg-black">
           {view === "board" && (
             <SwimlaneBoard />
           )}
           {view === "canvas" && (
             <div className="h-full flex items-center justify-center border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl">
                <p className="text-slate-400">Infinite Canvas will render here</p>
             </div>
           )}
           {view === "table" && (
             <div className="h-full flex items-center justify-center border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl">
                <p className="text-slate-400">Data Table will render here</p>
             </div>
           )}
           {view === "files" && (
            <FileGrid />
           )}
        </div>

      </div>
    </div>
  );
}