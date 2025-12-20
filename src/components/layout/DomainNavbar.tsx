"use client";

import Link from "next/link";
import { 
  ChevronRight, 
  Settings, 
  Search, 
  Bell, 
  User,
  Home 
} from "lucide-react";

interface DomainNavbarProps {
  companyId: string;
  domainName?: string;     // e.g. "AI / ML"
  workspaceName?: string;  // e.g. "Neural Networks"
  collectionName?: string; // e.g. "Transformers"
}

export default function DomainNavbar({ 
  companyId, 
  domainName, 
  workspaceName, 
  collectionName 
}: DomainNavbarProps) {
  
  // Helper to URL-ify names (e.g. "AI / ML" -> "ai-ml")
  const toSlug = (name: string) => name.toLowerCase().replace(/\s+\/\s+/g, "-").replace(/\s+/g, "-");

  return (
    <nav className="h-17.5 border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-black/80 backdrop-blur-md px-6 flex items-center justify-between sticky top-0 z-40 shrink-0">
      
      {/* LEFT: Breadcrumbs */}
      <div className="flex items-center gap-2 text-sm text-slate-500 font-medium overflow-hidden whitespace-nowrap">
        
        {/* 1. Company (Home) */}
        <Link 
          href={`/${companyId}/dashboard`} 
          className="hover:text-slate-900 dark:hover:text-white transition-colors flex items-center gap-1"
        >
          <Home className="size-4" />
          <span className="hidden sm:inline">Lobby</span>
        </Link>

        {/* 2. Domain */}
        {domainName && (
          <>
            <ChevronRight className="size-4 text-slate-400 shrink-0" />
            <button 
              className="hover:text-slate-900 dark:hover:text-white transition-colors hover:underline decoration-dotted underline-offset-4"
            >
              {domainName}
            </button>
          </>
        )}

        {/* 3. Workspace (Now Clickable!) */}
        {domainName && workspaceName && (
          <>
            <ChevronRight className="size-4 text-slate-400 shrink-0" />
            <Link 
              href={`/${companyId}/${toSlug(domainName)}/${toSlug(workspaceName)}`}
              className="hover:text-slate-900 dark:hover:text-white transition-colors hover:underline underline-offset-4"
            >
              {workspaceName}
            </Link>
          </>
        )}

        {/* 4. Collection (Current Page - Bold & Static) */}
        {collectionName && (
          <>
            <ChevronRight className="size-4 text-slate-400 shrink-0" />
            <span className="text-slate-900 dark:text-white font-bold truncate bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">
              {collectionName}
            </span>
          </>
        )}
      </div>

      {/* RIGHT: Global Actions */}
      <div className="flex items-center gap-4">
        
        {/* Quick Search */}
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-slate-100 dark:bg-slate-900 rounded-full border border-slate-200 dark:border-slate-800 text-slate-400 text-xs w-64 focus-within:w-72 focus-within:border-slate-400 transition-all">
           <Search className="size-4" />
           <input 
             type="text" 
             placeholder="Search..." 
             className="bg-transparent border-none outline-none w-full placeholder-slate-500 text-slate-900 dark:text-white"
           />
           <kbd className="hidden sm:inline-block text-[10px] font-mono text-slate-500 bg-white dark:bg-black px-1 rounded border border-slate-300 dark:border-slate-700">
             /
           </kbd>
        </div>

        <div className="h-6 w-px bg-slate-200 dark:bg-slate-800" />

        {/* Notifications */}
        <button className="relative text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800">
           <Bell className="size-5" />
           <span className="absolute top-1.5 right-1.5 size-2 bg-red-500 rounded-full border border-white dark:border-black" />
        </button>

        <button className="p-2 text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors">
           <Settings className="size-5" />
        </button>

        {/* User Profile */}
        <button className="group relative ml-2">
           <div className="size-9 rounded-full bg-slate-100 dark:bg-slate-900 flex items-center justify-center text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-600 transition-all">
              <User className="size-5" />
           </div>
        </button>
      </div>
    </nav>
  );
}