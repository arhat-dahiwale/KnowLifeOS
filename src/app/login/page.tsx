"use client";

import { useState } from "react";
import { ArrowRight, Lock, Hexagon } from "lucide-react";
import Link from "next/link";

export default function IntroPage() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="h-screen w-full bg-black flex flex-col items-center justify-center relative overflow-hidden font-sans">
      
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-slate-900 via-black to-black opacity-80" />
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150"></div>

      {/* Main Card */}
      <div className="z-10 w-full max-w-md p-8 flex flex-col items-center">
        
        {/* Logo / Icon */}
        <div className="mb-8 relative group cursor-default">
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-emerald-600 rounded-full blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative size-20 bg-black rounded-xl border border-slate-800 flex items-center justify-center">
            <Hexagon className="size-10 text-white" strokeWidth={1.5} />
          </div>
        </div>

        {/* Text */}
        <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-500 mb-2 tracking-tight">
          LifeOS
        </h1>
        <p className="text-slate-500 text-sm mb-10 text-center">
          Initialize your personal operating system.
        </p>

        {/* Form Container */}
        <div className="w-full space-y-4">
          
          <div className="space-y-2">
            <input 
              type="email" 
              placeholder="System ID (Email)" 
              className="w-full bg-slate-900/50 border border-slate-800 rounded-lg px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-slate-600 focus:ring-1 focus:ring-slate-600 transition-all text-sm"
            />
          </div>

          <div className="space-y-2">
            <input 
              type="password" 
              placeholder="Passcode" 
              className="w-full bg-slate-900/50 border border-slate-800 rounded-lg px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-slate-600 focus:ring-1 focus:ring-slate-600 transition-all text-sm"
            />
          </div>

          <button className="w-full bg-white text-black font-semibold rounded-lg py-3 mt-4 hover:bg-slate-200 transition-colors flex items-center justify-center gap-2 group">
            {isLogin ? "Initialize Session" : "Create System ID"}
            <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Toggle Login/Signup */}
        <div className="mt-8">
          <button 
            onClick={() => setIsLogin(!isLogin)}
            className="text-xs text-slate-500 hover:text-white transition-colors"
          >
            {isLogin ? "New user? Create an account" : "Already have a system? Login"}
          </button>
        </div>

        {/* Footer */}
        <div className="mt-12 flex items-center gap-2 text-[10px] text-slate-700 uppercase tracking-widest">
          <Lock className="size-3" />
          Secure Environment
        </div>

      </div>
    </div>
  );
}