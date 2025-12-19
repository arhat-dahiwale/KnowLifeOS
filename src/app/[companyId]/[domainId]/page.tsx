"use client";

import { useParams } from "next/navigation";
import { Plus, Layout, Box } from "lucide-react";
import DomainNavbar from "@/components/layout/DomainNavbar";

// --- MOCK STATE CONTROLLER ---
// 0 = No Workspace (The Void)
// 1 = Workspace Exists, No Collections (The Vault)
// 2 = Full Content (The Flow)
const MOCK_VIEW_STATE = 1; 

export default function DomainPage() {
  const params = useParams();
  
  // 1. Get Company ID from URL (e.g., "personal")
  const companyId = params.companyId as string;
  
  // 2. Get Domain Name (e.g., "ai-ml" -> "Ai Ml")
  const domainName = (params.domainId as string)?.replace(/-/g, " ");

  const hasWorkspace = MOCK_VIEW_STATE > 0;
  const hasCollections = MOCK_VIEW_STATE > 1;

  // We only show a workspace name in the navbar if one actually exists
  const activeWorkspaceName = hasWorkspace ? "Neural Networks" : undefined;

  return (
    <div className="flex flex-col h-full bg-slate-50 dark:bg-black">
      
      {/* 1. NAVBAR */}
      <DomainNavbar 
        companyId={companyId}
        domainName={domainName} 
        workspaceName={activeWorkspaceName} 
      />

      {/* 2. MAIN STAGE CONTENT */}
      <div className="flex-1 flex flex-col items-center justify-center p-8 overflow-hidden relative">
        
        {/* --- STATE 0: THE VOID (No Workspaces) --- */}
        {!hasWorkspace && (
          <div className="text-center max-w-md animate-in fade-in zoom-in duration-500">
             <div className="size-20 bg-slate-100 dark:bg-slate-900 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-sm border border-slate-200 dark:border-slate-800">
               <Box className="size-10 text-slate-400" />
             </div>
             <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
               Welcome to {domainName}
             </h2>
             <p className="text-slate-500 mb-8">
               This domain is a blank canvas. Initialize your first workspace to start organizing your projects.
             </p>
             <button className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl flex items-center gap-2 mx-auto transition-all shadow-lg shadow-blue-500/20">
               <Plus className="size-5" />
               Create Workspace
             </button>
          </div>
        )}

        {/* --- STATE 1: THE VAULT (No Collections) --- */}
        {hasWorkspace && !hasCollections && (
           <div className="text-center max-w-md animate-in fade-in slide-in-from-bottom-4 duration-500">
             <div className="size-20 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-purple-500/20">
               <Layout className="size-10 text-white" />
             </div>
             <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
               Workspace Ready
             </h2>
             <p className="text-slate-500 mb-8">
               "{activeWorkspaceName}" is active but empty. Create your first collection to house your resources, tasks, and notes.
             </p>
             <button className="px-6 py-3 bg-white dark:bg-slate-900 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 font-semibold rounded-xl flex items-center gap-2 mx-auto hover:bg-slate-50 dark:hover:bg-slate-800 transition-all">
               <Plus className="size-5" />
               Create Collection
             </button>
           </div>
        )}

        {/* --- STATE 2: THE FLOW (Actual Content) --- */}
        {hasCollections && (
           <div className="w-full h-full border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl flex items-center justify-center bg-slate-50/50 dark:bg-slate-900/20">
              <p className="text-slate-400 font-medium">
                Here is where your Kanban / Canvas / Notes will render.
              </p>
           </div>
        )}

      </div>
    </div>
  );
}