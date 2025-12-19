"use client";

import { usePathname } from "next/navigation";
import RealityStrip from "./RealityStrip"; // Make sure this path points to your actual RealityStrip component

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  
  // List of pages where the Reality Strip should NOT appear
  const isPublicPage = pathname === "/login" || pathname === "/signup";

  return (
    <div className="flex h-screen bg-black text-white overflow-hidden">
      
      {/* 1. Conditionally Render the Reality Strip */}
      {!isPublicPage && (
        <aside className="w-[70px] shrink-0 z-50">
           <RealityStrip />
        </aside>
      )}

      {/* 2. Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        {children}
      </div>
      
    </div>
  );
}