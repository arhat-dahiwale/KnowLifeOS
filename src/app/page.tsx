"use client";

import { useState, useEffect } from "react";
import { Search, Plus, Command, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function PersonalHQ() {
  const [time, setTime] = useState("");
  const [greeting, setGreeting] = useState("");

  // Simple Clock & Greeting Logic
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
      
      const hour = now.getHours();
      if (hour < 12) setGreeting("Good Morning");
      else if (hour < 18) setGreeting("Good Afternoon");
      else setGreeting("Good Evening");
    };

    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="h-full w-full bg-black text-white flex flex-col relative overflow-hidden">
      
      {/* 1. Background Wallpaper (Customizable Placeholder) */}
      <div className="absolute inset-0 z-0">
         {/* Example: A dark, moody abstract landscape */}
         <img 
           src="https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?q=80&w=2000&auto=format&fit=crop" 
           alt="Wallpaper" 
           className="w-full h-full object-cover opacity-40"
         />
         <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
      </div>

      {/* 2. Main Content Area */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center p-8">
        
        {/* Time & Greeting */}
        <div className="text-center mb-12 animate-in fade-in zoom-in duration-1000">
           <h1 className="text-8xl font-bold tracking-tighter text-white/90 drop-shadow-2xl">
             {time}
           </h1>
           <p className="text-2xl text-slate-300 font-light mt-4">
             {greeting}, User.
           </p>
        </div>

        {/* The "Brain Dump" Input */}
        <div className="w-full max-w-2xl">
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-500"></div>
            <div className="relative bg-black/50 backdrop-blur-xl border border-white/10 rounded-2xl p-2 flex items-center gap-4 transition-all focus-within:bg-black/80 focus-within:border-white/20">
              <Plus className="ml-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="What's on your mind? (Task, Idea, Note...)" 
                className="flex-1 bg-transparent border-none outline-none text-lg text-white placeholder-slate-400 h-14"
                autoFocus
              />
              <div className="mr-4 hidden md:flex items-center gap-2">
                 <kbd className="hidden sm:inline-block px-2 py-1 text-xs font-semibold text-slate-400 bg-white/5 border border-white/10 rounded-md">
                   Enter
                 </kbd>
              </div>
            </div>
          </div>
          
          {/* Quick Actions / Omni-Agenda */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
             {/* Mock Agenda Item */}
             <div className="bg-white/5 backdrop-blur-md border border-white/5 rounded-xl p-4 hover:bg-white/10 transition cursor-pointer">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-blue-400 uppercase tracking-wider">Work</span>
                  <span className="text-xs text-slate-400">10:00 AM</span>
                </div>
                <p className="text-sm font-medium">Weekly Sync with Team</p>
             </div>

             {/* Mock Task Item */}
             <div className="bg-white/5 backdrop-blur-md border border-white/5 rounded-xl p-4 hover:bg-white/10 transition cursor-pointer">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">Personal</span>
                  <span className="text-xs text-slate-400">Today</span>
                </div>
                <p className="text-sm font-medium">Pay Electricity Bill</p>
             </div>

             {/* Company Shortcuts (This is how they get to the Lobby!) */}
             <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md border border-white/10 rounded-xl p-4 hover:border-white/20 transition cursor-pointer group">
                <Link href="/personal/dashboard" className="h-full flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-white uppercase tracking-wider">Go to Lobby</span>
                    <ArrowRight className="size-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
                  </div>
                  <p className="text-sm font-medium text-slate-300">Enter Company View</p>
                </Link>
             </div>
          </div>
        </div>

      </div>

      {/* Footer Quote */}
      <div className="relative z-10 p-6 text-center">
         <p className="text-xs text-slate-500 italic">"The best way to predict the future is to create it."</p>
      </div>

    </div>
  );
}