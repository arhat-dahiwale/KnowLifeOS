"use client";

import { useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { Loader2 } from "lucide-react";
import DomainNavbar from "@/components/layout/DomainNavbar";

// --- MOCK LOGIC ---
const DEFAULT_WORKSPACE = "workspace-1"; 

export default function DomainRedirector() {
  const router = useRouter();
  const params = useParams();

  // Helper to format names for the Navbar
  const domainName = (params.domainId as string)?.replace(/-/g, " ").replace(/\b\w/g, l => l.toUpperCase());
  const companyId = params.companyId as string;

  useEffect(() => {
    // Construct the target URL: /company/domain/workspace
    const targetUrl = `/${companyId}/${params.domainId}/${DEFAULT_WORKSPACE}`;
    router.replace(targetUrl);
  }, [params, router, companyId]);

  return (
    <div className="flex flex-col h-full bg-slate-50 dark:bg-black">
      {/* 1. NAVBAR (Keeps UI stable during redirect) */}
      <DomainNavbar 
        companyId={companyId}
        domainName={domainName} 
        workspaceName="Loading..." // Temporary state
      />

      {/* 2. LOADING BODY */}
      <div className="flex-1 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="size-8 animate-spin text-blue-500" />
          <p className="text-sm text-slate-500 font-medium">Resuming Work...</p>
        </div>
      </div>
    </div>
  );
}