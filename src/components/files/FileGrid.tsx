"use client";

import { 
  FileText, 
  Image as ImageIcon, 
  FileCode, 
  MoreHorizontal, 
  Download, 
  ExternalLink,
  Plus
} from "lucide-react";

// --- MOCK DATA ---
const FILES = [
  { id: 1, name: "Project_Specs.pdf", type: "pdf", size: "2.4 MB", date: "2h ago" },
  { id: 2, name: "Dashboard_Mockup.png", type: "image", size: "4.1 MB", date: "5h ago" },
  { id: 3, name: "backend_api.ts", type: "code", size: "12 KB", date: "1d ago" },
  { id: 4, name: "Q4_Goals.docx", type: "doc", size: "1.2 MB", date: "2d ago" },
  { id: 5, name: "User_Interview.mp4", type: "video", size: "145 MB", date: "3d ago" },
  { id: 6, name: "Asset_Bundle_v2.zip", type: "zip", size: "205 MB", date: "4d ago" },
];

const getIcon = (type: string) => {
  switch (type) {
    case "pdf": return <FileText className="size-8 text-red-500" />;
    case "image": return <ImageIcon className="size-8 text-purple-500" />;
    case "code": return <FileCode className="size-8 text-blue-500" />;
    case "video": return <FileText className="size-8 text-pink-500" />;
    default: return <FileText className="size-8 text-slate-500" />;
  }
};

export default function FileGrid() {
  return (
    <div className="p-8 h-full overflow-y-auto">
      
      {/* 1. TOOLBAR */}
      <div className="flex items-center justify-between mb-8">
        <div>
           <h2 className="text-xl font-bold text-slate-900 dark:text-white">Assets & Resources</h2>
           <p className="text-sm text-slate-500">Manage files linked to this collection</p>
        </div>
        <div className="flex gap-3">
           {/* CYBERPUNK VIOLET BUTTON */}
           <button className="flex items-center gap-2 px-5 py-2 bg-black text-violet-400 border border-violet-500/50 rounded-xl text-sm font-bold shadow-[0_0_15px_rgba(139,92,246,0.4)] hover:shadow-[0_0_25px_rgba(139,92,246,0.6)] hover:text-violet-300 hover:border-violet-400 transition-all">
              <Plus className="size-4" /> Upload File
           </button>
        </div>
      </div>

      {/* 2. GRID (Ghost Card Removed) */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
         
         {FILES.map(file => (
           <div key={file.id} className="group relative aspect-[4/5] bg-white dark:bg-black border border-slate-200 dark:border-slate-800 rounded-2xl p-4 flex flex-col justify-between hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer">
              
              {/* Hover Actions */}
              <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
                 <button className="p-1.5 rounded-lg bg-white/90 dark:bg-black/90 text-slate-500 hover:text-blue-500 shadow-sm border border-slate-200 dark:border-slate-700" title="Download">
                    <Download className="size-3.5" />
                 </button>
                 <button className="p-1.5 rounded-lg bg-white/90 dark:bg-black/90 text-slate-500 hover:text-blue-500 shadow-sm border border-slate-200 dark:border-slate-700" title="Open Preview">
                    <ExternalLink className="size-3.5" />
                 </button>
              </div>

              {/* Icon / Preview */}
              <div className="flex-1 flex items-center justify-center bg-slate-50 dark:bg-slate-900/50 rounded-xl mb-4 group-hover:scale-105 transition-transform duration-300">
                 {getIcon(file.type)}
              </div>

              {/* Info */}
              <div>
                 <div className="flex items-start justify-between mb-1">
                    <h3 className="text-sm font-bold text-slate-700 dark:text-slate-200 truncate pr-2" title={file.name}>{file.name}</h3>
                    <button className="text-slate-400 hover:text-slate-600">
                       <MoreHorizontal className="size-4" />
                    </button>
                 </div>
                 <p className="text-[10px] text-slate-400 font-medium flex justify-between">
                    <span>{file.size}</span>
                    <span>{file.date}</span>
                 </p>
              </div>
           </div>
         ))}
      </div>
    </div>
  );
}