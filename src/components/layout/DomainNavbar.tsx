"use client";

import { Search, Bell, ChevronRight, Briefcase, User } from "lucide-react";
import Link from "next/link";

export default function DomainNavbar({ 
  companyId,
  domainName, 
  workspaceName 
}: { 
  companyId: string;
  domainName: string; 
  workspaceName?: string;
}) {
  return (
    <header className="h-[70px] w-full border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-black flex items-center justify-between px-6 shrink-0 z-30">
      
      {/* LEFT: Breadcrumbs */}
      <nav className="flex items-center gap-2 text-sm">
        
        {/* 1. Company -> Links to Lobby */}
        <Link 
          href={`/${companyId}/dashboard`}
          className="font-bold text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors"
        >
          {companyId}
        </Link>
        
        <ChevronRight className="size-4 text-slate-400" />

        {/* 2. Domain -> Soft Refresh (Current Page) */}
        <Link 
           href={`/${companyId}/${domainName.toLowerCase().replace(" ", "-")}`}
           className="font-bold text-slate-700 dark:text-slate-200 hover:underline decoration-slate-400 underline-offset-4"
        >
          {domainName}
        </Link>

        {/* 3. Workspace -> Static Indicator */}
        {workspaceName && (
          <>
            <ChevronRight className="size-4 text-slate-400" />
            <div className="flex items-center gap-2 px-2 py-1 rounded bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-300 font-medium select-none cursor-default">
              <Briefcase className="size-3" />
              <span>{workspaceName}</span>
            </div>
          </>
        )}
      </nav>

      {/* RIGHT: Search, Notifications & Profile */}
      <div className="flex items-center gap-4">
        
        {/* Quick Search */}
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-slate-100 dark:bg-slate-900 rounded-full border border-slate-200 dark:border-slate-800 text-slate-400 text-xs w-64 focus-within:w-72 focus-within:border-slate-400 transition-all">
          <Search className="size-6" />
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
          <span className="absolute top-1.5 right-1.5 size-2 bg-red-500 rounded-full border-2 border-white dark:border-black" />
        </button>

        {/* User Profile (Restored) */}
        <button className="group relative ml-2">
          <div className="size-9 rounded-full bg-slate-100 dark:bg-slate-900 flex items-center justify-center text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-600 transition-all">
             <User className="size-5" />
          </div>
          {/* Tooltip */}
          <span className="absolute top-full right-0 mt-2 text-[10px] font-medium bg-slate-900 text-white px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50 pointer-events-none">
            My Profile
          </span>
        </button>

      </div>
    </header>
  );
}