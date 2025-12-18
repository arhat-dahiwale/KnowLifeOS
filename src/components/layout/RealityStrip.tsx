"use client";

import {useState} from "react";
import {Settings, Plus} from "lucide-react";
import clsx from "clsx";

const companies = [
    {id:1, name:"Personal Life", initial:"P", color:"bg-emerald-500"},
    {id:2, name:"College",initial:"C",color:"bg-blue-600"},
    {id:3,name:"Freelance",initial:"F",color:"bg-purple-600"},
];

export default function RealityStrip() {
    const [activeCompany, setActiveCompany] = useState<number | null>(1);

    return (
        <div className="h-screen w-[70px] bg-white dark:bg-black border-r border-slate-200 dark:border-[var(--border-color)] flex flex-col items-center py-6 z-50 fixed left-0 top-0 select-none transition-colors duration-200">
            <div className="flex-1 space-y-4 w-full flex flex-col items-center">
                {companies.map((company) => (
                    <div key={company.id} className="relative group flex items-center justify-center w-full">
                        <div className={clsx(
                            "absolute left-0 w-1 rounded-r-full transition-all duration-300",
                            "bg-slate-900 dark:bg-white", // Adapts to mode
                            activeCompany === company.id ? "h-8" : "h-0 group-hover:h-4"
                        )} 
                        />

                        <button onClick={() => setActiveCompany(company.id)}
                                className={clsx("relative size-10 rounded-xl flex items-center justify-center font-bold transition-all duration-200 shadow-sm",
                                    activeCompany === company.id ?
                                    `${company.color} text-white ring-2 ring-white dark:ring-black ring-offset-2 ring-offset-slate-100 dark:ring-offset-slate-900 ` :
                                    "bg-slate-100 text-slate-500 hover:bg-slate-200 dark:bg-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
                                )}
                        >
                            {company.initial}
                        </button>        

                        <div className="absolute left-16 px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-[60] text-xs font-medium bg-slate-900 text-white dark:bg-[var(--border-color)] dark:text-white shadow-xl">
                            {company.name}
                            <div className="absolute left-[-4px] top-1/2 -translate-y-1/2 w-2 h-2 bg-slate-900 dark:bg-[-var(--border-color)] transform rotate-45"></div>    
                        </div>    
                    </div>
                ))}

                <div className="relative group flex items-center justify-center w-full pt-2">
                    <button className="size-10 rounded-full flex items-center justify-center transition-all cursor-pointer border border-dashed border-slate-300 text-slate-400 hover:border-slate-400 hover:text-slate-600 dark:border-slate-800 dark:text-slate-500 dark:hover:border-slate-600 dark:hover:text-slate-300">
                        <Plus className="size-5" />
                    </button>
                    <div className="absolute left-16 px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-[60] text-xs font-medium bg-slate-900 text-white dark:bg-[var(--border-color)]">
                        Add Company
                    </div>
                </div>
            </div>

            <div className="pb-4">
                <button className="size-10 rounded-xl flex items-center justify-center transition-all group relative cursor-pointer text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:text-slate-500 dark:hover:bg-slate-900 dark:hover:text-slate-200">
                <Settings className="size-6 group-hover:rotate-90 transition-transform duration-500" />
                </button>
            </div>

        </div>
    );
}