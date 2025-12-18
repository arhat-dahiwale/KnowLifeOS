"use client";

import {useState } from "react";
import { ChevronDown, Trash2, FolderOpen, Edit } from "lucide-react";
import { motion} from "framer-motion";

const collections = [
  {
    id: 1,
    title: "Web Dev Portfolio",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=500&auto=format&fit=crop", 
    description: "My personal site built with Next.js",
    items: [
      { id: 1, type: "task", text: "Fix Navbar Bug" },
      { id: 2, type: "note", text: "Design System Ideas" },
    ]
  },
  {
    id: 2,
    title: "React Learning",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=500&auto=format&fit=crop", 
    description: "Advanced hooks and patterns",
    items: [
      { id: 1, type: "video", text: "UseEffect Deep Dive" },
      { id: 2, type: "pdf", text: "React Cheatsheet" },
    ]
  }
];

export default function ContextSidebar() {
    const [activeWorkspace, setActiveWorkspace] = useState("Projects");

    return (
        <div className="h-screen w-[300px] bg-slate-50 dark:bg-black border-r border-slate-200 dark:border-[var(--border-color)] flex flex-col fixed left-[70px] top-0 z-40 transition-colors duration-200">
            <div className="h-16 flex items-center px-4 border-b border-slate-200 dark:border-[var(--border-color)] shrink-0">
                <button className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900 p-2 rounded-lg w-full transition-colors">
                <span>{activeWorkspace}</span>
                <ChevronDown className="size-4 text-slate-400" />
                </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-6">
                
                <div className="group relative h-40 w-full perspectice-1000 cursor-pointer">
                  <motion.div 
                    className="relative w-full h-full transition-all duration-500 transform-style-3d group-hover:rotate-y-180"
                    initial={false}
                  >
                    <div className="absolute w-full h-full backface-hidden rounded-xl overflow-hidden border border-slate-200 dark:border-[var(--border-color)] bg-slate-900 flex flex-col items-center justify-center relative">
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/40 to-slate-900/90 z-0" />

                      <div className="relative z-10 size-12 rounded-full bg-blue-500/20 flex items-center justify-center mb-2 text-blue-400 border border-blue-500/30">
                        <FolderOpen className="size-6" />
                      </div>

                      <div className="relative z-10 text-center">
                        <h3 className="text-white font-bold text-sm">Shared Resources</h3>
                        <p className="text-slate-400 text-xs">Global Vault</p>
                      </div>
                    </div>

                    <div className="absolute w-full h-full backface-hidden rounded-xl bg-slate-900 border border-slate-700 p-4 rotate-y-180 flex flex-col">
                        <h5 className="text-xs font-bold text-slate-400 uppercase mb-2">Vault Content</h5>
                        <ul className="space-y-2">
                          <li className="flex items-center gap-2 text-xs text-slate-300"><span className="text-blue-500">•</span> 12 PDF Documents</li>
                          <li className="flex items-center gap-2 text-xs text-slate-300"><span className="text-blue-500">•</span> 5 Video Links</li>
                          <li className="flex items-center gap-2 text-xs text-slate-300"><span className="text-blue-500">•</span> Workspace Assets</li>
                        </ul>
                        <div className="mt-auto pt-2 text-center">
                          <span className="text-[10px] uppercase font-bold text-slate-500 bg-slate-800 px-2 py-1 rounded">Open Vault</span>
                        </div>
                    </div>
                  </motion.div>
                </div>

                <div className="h-px w-full bg-slate-200 dark:bg-slate-800" />

                <div className="space-y-4">
                  <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider px-1">
                    Collections
                  </h3>

                  {collections.map((col) => (
                    <div key={col.id} className="group relative h-40 w-full perspective-1000 cursor-pointer">
                      <motion.div
                        className="relative w-full h-full transition-all duration-500 transform-style-3d group-hover:rotate-y-180"
                        initial={false}
                      >
                        <div className="absolute w-full h-full backface-hidden rounded-xl overflow-hidden border border-slate-200 dark:border-[var(--border-color)] bg-slate-900">
                          <img src={col.image} alt={col.title} className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                          
                          <div className="absolute bottom-0 left-0 p-3 w-full">
                            <h4 className="text-white font-semibold text-sm truncate">{col.title}</h4>
                            <p className="text-slate-300 text-xs truncate">{col.description}</p>
                          </div>

                          <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button className="p-1.5 rounded-full bg-black/50 text-white hover:bg-black hover:text-red-400 backdrop-blur-sm">
                              <Trash2 className="size-3" />
                            </button>
                            <button className="p-1.5 rounded-full bg-black/50 text-white hover:bg-black hover:text-blue-400 backdrop-blur-sm">
                              <Edit className="size-3" />
                            </button>
                          </div>
                        </div>

                        <div className="absolute w-full h-full backface-hidden rounded-xl bg-slate-900 border border-slate-700 p-4 rotate-y-180 flex flex-col">
                          <h5 className="text-xs font-bold text-slate-400 uppercase mb-2">Inside</h5>
                          <ul className="space-y-2">
                            {col.items.map((item) => (
                              <li key={item.id} className="flex items-center gap-2 text-xs text-slate-300">
                                <span className="text-blue-500">•</span>
                                <span className="truncate">{item.text}</span>
                              </li>
                            ))}
                          </ul>
                          <div className="mt-auto pt-2 text-center">
                            <span className="text-[10px] uppercase font-bold text-slate-500 bg-slate-800 px-2 py-1 rounded">Click to Open</span>
                          </div>
                        </div>
                      </motion.div>

                    </div>  
                  ))}
                </div>  
            </div>
        </div>
    );
}