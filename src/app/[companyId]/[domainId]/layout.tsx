"use client";

import ContextSidebar from "@/components/layout/ContextSidebar";
import SuperFAB from "@/components/layout/SuperFAB"; 

export default function DomainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen overflow-hidden bg-black">
      
      {/* LAYER 2: Sidebar (Takes up physical space in the flex container) */}
      <ContextSidebar />

      {/* LAYER 3: Main Content 
          - REMOVED: ml-[300px] (This was causing the double gap!)
          - ADDED: min-w-0 (Prevents overflow issues)
      */}
      <main className="flex-1 h-full overflow-hidden bg-white dark:bg-black relative border-l border-slate-800 min-w-0">
        {children}
        <SuperFAB />
      </main>
      
    </div>
  );
}