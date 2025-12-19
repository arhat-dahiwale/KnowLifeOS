"use client";

import { useState } from "react";
import { 
  ChevronDown, 
  Plus, 
  Settings,
  Layout,
  Database,
  Briefcase,
  Archive, 
  Edit2,
  Trash2,
  FileText,
  Link as LinkIcon
} from "lucide-react";
import clsx from "clsx";

// --- REUSABLE COMPONENT: Action Button with Custom Tooltip ---
const ActionBtn = ({ 
  icon, 
  label, 
  onClick, 
  variant = "default",
  side = "bottom" // 'bottom' = tooltip shows ABOVE button. 'top' = tooltip shows BELOW button.
}: { 
  icon: React.ReactNode; 
  label: string; 
  onClick?: () => void;
  variant?: "default" | "danger";
  side?: "top" | "bottom";
}) => {
  return (
    <div className="relative group/tooltip z-50">
      <button 
        onClick={(e) => {
          e.stopPropagation(); 
          onClick?.();
        }}
        className={clsx(
          "p-1.5 rounded-full backdrop-blur-md transition-colors flex items-center justify-center",
          variant === "danger" 
            ? "bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white" 
            : "text-slate-500 hover:bg-slate-800 hover:text-white"
        )}
      >
        {icon}
      </button>
      
      {/* Custom Tooltip */}
      <div className={clsx(
        "absolute left-1/2 -translate-x-1/2 px-1 py-1 bg-slate-900 text-white text-[10px] font-bold rounded shadow-xl border border-slate-700 opacity-0 group-hover/tooltip:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-[60]",
        side === "bottom" ? "bottom-full mb-2" : "top-full mt-2"
      )}>
        {label}
        {/* Little Arrow */}
        <div className={clsx(
          "absolute left-1/2 -translate-x-1/2 border-4 border-transparent",
          side === "bottom" 
            ? "top-full -mt-[1px] border-t-slate-900" // Point Down
            : "bottom-full -mb-[1px] border-b-slate-900" // Point Up
        )} />
      </div>
    </div>
  );
};

// --- MOCK DATA ---
const workspaces = [
  { id: 1, name: "Neural Networks" },
  { id: 2, name: "LLM Research" },
];

const vaultItems = [
  { name: "Global Design System", icon: <FileText className="size-3" /> },
  { name: "API Keys & Secrets", icon: <Database className="size-3" /> },
  { name: "Reference Links", icon: <LinkIcon className="size-3" /> },
  { name: "Brand Assets", icon: <Layout className="size-3" /> },
];

const collections = [
  { 
    id: 1, 
    name: "Research Papers", 
    color: "bg-purple-500",
    icon: <Database className="size-4" />,
    banner: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=400&auto=format&fit=crop",
    items: ["Transformer Architecture", "Attention Mechanisms", "LoRA Adapters", "Quantization Papers", "Mixture of Experts", "RAG Systems"]
  },
  { 
    id: 2, 
    name: "Datasets", 
    color: "bg-blue-500",
    icon: <Layout className="size-4" />,
    banner: "https://images.unsplash.com/photo-1555099962-4199c345e5dd?q=80&w=400&auto=format&fit=crop",
    items: ["HuggingFace", "Kaggle", "Custom Scrapes", "Common Crawl"]
  },
];

export default function ContextSidebar() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [activeWorkspace, setActiveWorkspace] = useState(workspaces[0]);
  const hasWorkspaces = workspaces.length > 0;

  return (
    <aside className="w-[300px] h-full bg-slate-50 dark:bg-black border-r border-slate-200 dark:border-slate-800 flex flex-col shrink-0 relative z-40">
      
      {/* --- HEADER --- */}
      <div className="h-[70px] px-5 flex items-center shrink-0 border-b border-slate-200 dark:border-slate-800">
        <div className="relative w-full">
          <button 
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className={clsx(
              "w-full flex items-center justify-between group p-2 rounded-xl transition-all duration-200",
              isDropdownOpen 
                ? "bg-slate-200 dark:bg-slate-800 shadow-inner" 
                : "hover:bg-slate-200/50 dark:hover:bg-slate-900"
            )}
          >
            <div className="flex items-center gap-3 overflow-hidden">
               <div className={clsx(
                 "size-8 rounded-lg flex items-center justify-center text-white shrink-0 shadow-sm transition-transform group-hover:scale-105",
                 hasWorkspaces ? "bg-gradient-to-br from-indigo-500 to-purple-600" : "bg-slate-800"
               )}>
                 <Briefcase className="size-4" />
               </div>
               <div className="flex flex-col items-start overflow-hidden">
                 <span className="text-sm font-bold text-slate-900 dark:text-white truncate w-full text-left">
                   {hasWorkspaces ? activeWorkspace.name : "No Workspaces"}
                 </span>
                 <span className="text-[10px] text-slate-500 font-medium">
                   {hasWorkspaces ? "Active Workspace" : "Create one to start"}
                 </span>
               </div>
            </div>
            <ChevronDown className={clsx(
              "size-4 text-slate-400 transition-transform duration-300",
              isDropdownOpen && "rotate-180"
            )} />
          </button>

          {/* Dropdown */}
          {isDropdownOpen && (
            <div className="absolute top-full left-0 w-full mt-2 bg-white dark:bg-black border border-slate-200 dark:border-slate-800 rounded-xl shadow-xl overflow-hidden z-50 animate-in fade-in zoom-in-95 duration-200">
              <div className="p-1.5 space-y-1">
                {hasWorkspaces && workspaces.map((ws) => (
                  <button 
                    key={ws.id}
                    onClick={() => { setActiveWorkspace(ws); setIsDropdownOpen(false); }}
                    className={clsx(
                      "w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors",
                      activeWorkspace.id === ws.id 
                        ? "bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-medium" 
                        : "text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800/50"
                    )}
                  >
                    {ws.name}
                    {activeWorkspace.id === ws.id && <div className="ml-auto size-1.5 rounded-full bg-emerald-500" />}
                  </button>
                ))}
                {hasWorkspaces && <div className="h-px bg-slate-200 dark:bg-slate-800 my-1" />}
                
                <button className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <Settings className="size-4" />
                  Workspace Settings
                </button>
                <button className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors">
                  <Plus className="size-4" />
                  Create Workspace
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* --- SCROLLABLE AREA --- */}
      <div className="flex-1 overflow-y-auto p-5 no-scrollbar space-y-6">
        
        {/* 1. RESOURCE VAULT */}
        <div>
          <h3 className="text-xs font-bold text-slate-500 mb-3 px-1">VAULT</h3>
          <div className="group relative h-24 w-full perspective-[1000px] cursor-pointer">
             <div 
               className="relative w-full h-full duration-700 transition-all preserve-3d group-hover:rotate-x-180"
               style={{ transformStyle: "preserve-3d" }}
             >
                <div 
                  className="absolute inset-0 rounded-xl overflow-hidden bg-slate-900 border border-slate-200 dark:border-slate-800 backface-hidden"
                  style={{ backfaceVisibility: "hidden" }}
                >
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=400&auto=format&fit=crop')] bg-cover opacity-40 group-hover:opacity-60 transition-opacity" />
                    <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent" />
                    <div className="relative h-full flex items-center px-4 gap-4">
                      <div className="size-10 rounded-full bg-indigo-500 flex items-center justify-center text-white border-2 border-white dark:border-black shadow-lg">
                        <Archive className="size-5" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-white">Resources Vault</h4>
                        <p className="text-[10px] text-slate-300">Central Library</p>
                      </div>
                    </div>
                </div>
                <div 
                  className="absolute inset-0 rounded-xl overflow-hidden bg-black border border-slate-800 p-4 flex flex-col rotate-x-180 backface-hidden"
                  style={{ backfaceVisibility: "hidden", transform: "rotateX(180deg)" }}
                >
                    <div className="flex items-center justify-between shrink-0 mb-2">
                        <h4 className="text-xs font-bold text-white uppercase tracking-wider mx-auto">Vault Items</h4>
                        <div className="absolute right-2 top-2">
                           {/* side="top" forces tooltip to show BELOW the button, keeping it inside the card */}
                           <ActionBtn 
                             icon={<Edit2 className="size-3" />} 
                             label="Edit" 
                             side="top" 
                           />
                        </div>
                    </div>
                    <ul className="flex-1 overflow-y-auto no-scrollbar space-y-2 min-h-0">
                       {vaultItems.map((item, i) => (
                         <li key={i} className="flex items-center gap-2 text-xs text-slate-300">
                           <span className="text-slate-500 shrink-0">{item.icon}</span>
                           <span className="truncate">{item.name}</span>
                         </li>
                       ))}
                    </ul>
                </div>
             </div>
          </div>
        </div>

        {/* 2. COLLECTIONS */}
        <div>
           <div className="flex items-center justify-between mb-3 px-1">
              <h3 className="text-xs font-bold text-slate-500">COLLECTIONS</h3>
              
              {/* Added Tooltip to Add Collection Button */}
              <ActionBtn 
                icon={<Plus className="size-3.5" />} 
                label="Add Collection" 
              />
           </div>
           <div className="space-y-4">
            {collections.map((col) => (
              <div key={col.id} className="group relative h-32 w-full perspective-[1000px] cursor-pointer">
                <div 
                  className="relative w-full h-full duration-700 transition-all preserve-3d group-hover:rotate-x-180"
                  style={{ transformStyle: "preserve-3d" }}
                >
                  <div 
                    className="absolute inset-0 rounded-xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 backface-hidden"
                    style={{ backfaceVisibility: "hidden" }}
                  >
                    <div className="h-16 w-full relative bg-slate-800">
                      <img src={col.banner} className="w-full h-full object-cover opacity-80" alt="banner" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    </div>
                    <div className="relative h-16 w-full px-4">
                       <div className={`absolute -top-5 left-3 size-10 rounded-full border-[3px] border-white dark:border-slate-900 ${col.color} flex items-center justify-center text-white shadow-sm z-10`}>
                          {col.icon}
                       </div>
                       <div className="pt-6">
                          <h4 className="text-sm font-bold text-slate-900 dark:text-white leading-none">
                            {col.name}
                          </h4>
                          <p className="text-[10px] text-slate-500 mt-1">
                            {col.items.length} Items inside
                          </p>
                       </div>
                    </div>
                  </div>

                  <div 
                    className="absolute inset-0 rounded-xl overflow-hidden bg-black border border-slate-800 p-4 flex flex-col rotate-x-180 backface-hidden"
                    style={{ backfaceVisibility: "hidden", transform: "rotateX(180deg)" }}
                  >
                     <div className="flex items-center justify-center relative mb-3 shrink-0">
                        <h4 className="text-sm font-bold text-white text-center leading-tight">
                           {col.name}
                        </h4>
                        
                        <div className="absolute -right-2 -top-1 flex gap-1">
                           {/* side="top" forces tooltip to show BELOW the button */}
                           <ActionBtn 
                             icon={<Edit2 className="size-3" />} 
                             label="Edit Info" 
                             side="top"
                           />
                           <ActionBtn 
                             icon={<Trash2 className="size-3" />} 
                             label="Delete" 
                             variant="danger" 
                             side="top"
                           />
                        </div>
                     </div>
                     <ul className="flex-1 overflow-y-auto no-scrollbar space-y-2 min-h-0">
                        {col.items.map((item, i) => (
                          <li key={i} className="flex items-center gap-2 text-xs text-slate-200 font-medium">
                            <div className="size-1.5 rounded-full bg-white shrink-0" />
                            <span className="truncate">{item}</span>
                          </li>
                        ))}
                     </ul>
                  </div>
                </div>
              </div>
            ))}
           </div>
        </div>
      </div>

      {/* --- FOOTER --- */}
      <div className="p-4 border-t border-slate-200 dark:border-slate-800">
        <button className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors">
          <Settings className="size-5 pt-0 mt-0" />
          Domain Settings
        </button>
      </div>

    </aside>
  );
}