"use client";

import { useState, useEffect, useRef } from "react";
import { 
  Zap, X, Share2, MessageCircle, CheckSquare, 
  Timer, Calendar as CalendarIcon, PenTool, Bot,
  Play, Pause, Pin, Copy, Archive, Trash2, 
  RotateCcw, Eye, Edit3, MoreHorizontal, Check,
  ArrowDownRight, Plus, Minus, Square, ArrowDownLeft
} from "lucide-react";
import clsx from "clsx";

// --- 0. CUSTOM TOOLTIP COMPONENT ---
const ActionBtn = ({ 
  onClick, icon, label, active = false, danger = false, side = "top" 
}: { 
  onClick: () => void; icon: React.ReactNode; label: string; active?: boolean; danger?: boolean; side?: "top" | "bottom";
}) => (
  <div className="relative group/tooltip">
    <button 
      onClick={onClick}
      className={clsx(
        "p-1.5 rounded-full transition-colors flex items-center justify-center border",
        active 
          ? "bg-blue-500/20 border-blue-500 text-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.4)]" 
          : danger 
            ? "bg-transparent border-transparent hover:border-red-500 hover:text-red-500 hover:bg-red-500/10 hover:shadow-[0_0_10px_rgba(239,68,68,0.4)] text-slate-400"
            : "bg-transparent border-transparent hover:border-white/50 hover:text-white hover:bg-white/10 text-slate-500"
      )}
    >
      {icon}
    </button>
    <div className={clsx(
      "absolute left-1/2 -translate-x-1/2 px-2 py-1 bg-slate-900 border border-slate-700 text-white text-[10px] font-bold rounded shadow-xl opacity-0 group-hover/tooltip:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50",
      side === "top" ? "bottom-full mb-2" : "top-full mt-2"
    )}>
      {label}
    </div>
  </div>
);

// --- 1. PINNED NOTE ---
const PinnedNote = ({ content, onClose, onUnpin }: { content: string; onClose: () => void; onUnpin: () => void; }) => {
  const [position, setPosition] = useState({ x: window.innerWidth - 340, y: 88 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0 });
  const [size, setSize] = useState({ w: 320, h: 250 });
  const [isResizing, setIsResizing] = useState(false);
  const resizeStart = useRef({ x: 0, y: 0, w: 0, h: 0 });

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    dragStart.current = { x: e.clientX - position.x, y: e.clientY - position.y };
  };

  const handleResizeDown = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsResizing(true);
    resizeStart.current = { x: e.clientX, y: e.clientY, w: size.w, h: size.h };
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging) setPosition({ x: e.clientX - dragStart.current.x, y: e.clientY - dragStart.current.y });
      if (isResizing) setSize({ w: Math.max(200, resizeStart.current.w + (e.clientX - resizeStart.current.x)), h: Math.max(150, resizeStart.current.h + (e.clientY - resizeStart.current.y)) });
    };
    const handleMouseUp = () => { setIsDragging(false); setIsResizing(false); };
    if (isDragging || isResizing) { window.addEventListener('mousemove', handleMouseMove); window.addEventListener('mouseup', handleMouseUp); }
    return () => { window.removeEventListener('mousemove', handleMouseMove); window.removeEventListener('mouseup', handleMouseUp); };
  }, [isDragging, isResizing]);

  return (
    <div 
      style={{ left: position.x, top: position.y, width: size.w, height: size.h }}
      className={clsx(
        "fixed bg-black/40 backdrop-blur-xl border border-white/10 text-slate-100 rounded-xl shadow-2xl z-[100] flex flex-col overflow-hidden animate-in zoom-in",
        isDragging ? "cursor-grabbing transition-none" : "cursor-default transition-all duration-200"
      )}
    >
      <div onMouseDown={handleMouseDown} className="flex justify-between items-center px-3 py-2 border-b border-white/10 cursor-grab active:cursor-grabbing bg-white/5 hover:bg-white/10 transition-colors select-none">
         <div className="flex items-center gap-2">
           <Pin className="size-3 text-pink-500 fill-current" />
           <span className="text-[10px] font-bold uppercase tracking-wider opacity-70">Pinned Note</span>
         </div>
         <div onMouseDown={(e) => e.stopPropagation()} className="flex items-center gap-1">
            <ActionBtn onClick={onUnpin} icon={<ArrowDownLeft className="size-3" />} label="Unpin to Dock" side="bottom" />
            <ActionBtn onClick={onClose} icon={<X className="size-3" />} label="Close" side="bottom" />
         </div>
      </div>
      <div className="flex-1 p-4 overflow-y-auto whitespace-pre-wrap text-sm font-medium leading-relaxed opacity-90 custom-scrollbar">
        {content || "*Empty Note*"}
      </div>
      <div onMouseDown={handleResizeDown} className="absolute bottom-0 right-0 p-1 cursor-nwse-resize hover:bg-white/10 rounded-tl-lg">
        <ArrowDownRight className="size-4 opacity-50" />
      </div>
    </div>
  );
};

// --- 2. QUICK CAPTURE WIDGET ---
const QuickCaptureWidget = ({ text, setText, onClose, onPin }: { text: string; setText: (s: string) => void; onClose: () => void; onPin: () => void; }) => {
  const [preview, setPreview] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-80 h-96 bg-black/60 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/10 text-slate-100 flex flex-col overflow-hidden animate-in slide-in-from-bottom-10 fade-in duration-300">
      <div className="h-10 flex items-center justify-between px-3 border-b border-white/10 shrink-0">
        <span className="text-xs font-bold uppercase flex items-center gap-2 opacity-70">
          <PenTool className="size-3" /> Quick Capture
        </span>
        <div className="flex items-center gap-1">
          <ActionBtn onClick={onPin} icon={<Pin className="size-3.5" />} label="Pin to View" side="bottom" />
          <ActionBtn onClick={onClose} icon={<X className="size-4" />} label="Close" side="bottom" />
        </div>
      </div>
      <div className="flex-1 overflow-hidden relative">
        {preview ? (
          <div className="w-full h-full p-4 overflow-y-auto whitespace-pre-wrap text-sm bg-black/20">
             {text || <span className="opacity-50 italic">Empty note...</span>}
          </div>
        ) : (
          <textarea 
            value={text} onChange={(e) => setText(e.target.value)}
            className="w-full h-full bg-transparent resize-none outline-none text-sm p-4 placeholder-slate-500 font-mono leading-relaxed"
            placeholder="- Draft ideas here..." autoFocus
          />
        )}
      </div>
      <div className="h-12 border-t border-white/10 flex items-center justify-between px-3 shrink-0">
        <div className="flex items-center gap-2">
          <ActionBtn onClick={() => setPreview(!preview)} active={preview} icon={preview ? <Edit3 className="size-3.5" /> : <Eye className="size-3.5" />} label={preview ? "Edit Mode" : "Read Mode"} />
          <ActionBtn onClick={handleCopy} icon={copied ? <Check className="size-3.5 text-emerald-500" /> : <Copy className="size-3.5" />} label={copied ? "Copied!" : "Copy to Clipboard"} />
          <ActionBtn onClick={() => setText("")} icon={<Archive className="size-3.5" />} label="Archive to Vault" />
        </div>
        <ActionBtn onClick={() => setText("")} danger icon={<Trash2 className="size-3.5" />} label="Clear Note" />
      </div>
    </div>
  );
};

// --- 3. TIMER SETUP WIDGET ---
const TimerSetup = ({ dispatch, onClose }: { dispatch: any; onClose: () => void; }) => {
  const [hours, setHours] = useState(0);
  const [mins, setMins] = useState(25);

  const handleInputChange = (setter: (v: number) => void, val: string, max: number) => {
    let num = parseInt(val);
    if (isNaN(num)) num = 0;
    num = Math.max(0, Math.min(max, num));
    setter(num);
  };

  return (
    <div className="w-72 bg-black/60 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/10 text-slate-100 p-6 animate-in slide-in-from-bottom-4 fade-in mb-4">
       <div className="flex items-center justify-between mb-6">
         <h3 className="text-xs font-bold uppercase tracking-wider opacity-70">Set Timer</h3>
         <button onClick={onClose} className="p-1 rounded-full hover:bg-white/10"><X className="size-4 opacity-70" /></button>
       </div>
       <div className="flex items-center justify-center gap-4 mb-8">
          <div className="flex flex-col items-center gap-2">
             <button onClick={() => setHours(h => Math.min(23, h+1))} className="p-1 opacity-70 hover:opacity-100"><Plus className="size-3" /></button>
             <div className="size-14 rounded-full border-2 border-white/10 flex items-center justify-center bg-black/20 overflow-hidden shadow-inner">
                <input 
                  type="number"
                  value={hours.toString().padStart(2, "0")}
                  onChange={(e) => handleInputChange(setHours, e.target.value, 23)}
                  className="w-full h-full bg-transparent text-center font-bold font-mono text-xl outline-none [&::-webkit-inner-spin-button]:appearance-none text-white"
                />
             </div>
             <button onClick={() => setHours(h => Math.max(0, h-1))} className="p-1 opacity-70 hover:opacity-100"><Minus className="size-3" /></button>
             <span className="text-[9px] font-bold opacity-50 uppercase">HRS</span>
          </div>
          <span className="text-xl font-light opacity-50">:</span>
          <div className="flex flex-col items-center gap-2">
             <button onClick={() => setMins(m => Math.min(59, m+1))} className="p-1 opacity-70 hover:opacity-100"><Plus className="size-3" /></button>
             <div className="size-14 rounded-full border-2 border-white/10 flex items-center justify-center bg-black/20 overflow-hidden shadow-inner">
                <input 
                  type="number"
                  value={mins.toString().padStart(2, "0")}
                  onChange={(e) => handleInputChange(setMins, e.target.value, 59)}
                  className="w-full h-full bg-transparent text-center font-bold font-mono text-xl outline-none [&::-webkit-inner-spin-button]:appearance-none text-white"
                />
             </div>
             <button onClick={() => setMins(m => Math.max(0, m-1))} className="p-1 opacity-70 hover:opacity-100"><Minus className="size-3" /></button>
             <span className="text-[9px] font-bold opacity-50 uppercase">MIN</span>
          </div>
       </div>
       <div className="grid grid-cols-2 gap-3">
          <button onClick={() => dispatch({ type: 'START_COUNTDOWN', duration: (hours * 3600) + (mins * 60) })} className="py-3 rounded-2xl bg-slate-100 text-black font-bold text-xs hover:scale-105 transition-transform shadow-[0_0_15px_rgba(255,255,255,0.3)]">Start Timer</button>
          <button onClick={() => dispatch({ type: 'START_STOPWATCH' })} className="py-3 rounded-2xl border border-white/20 text-slate-100 font-bold text-xs hover:bg-white/10 transition-colors flex items-center justify-center gap-2"><Timer className="size-3.5" />Stopwatch</button>
       </div>
    </div>
  );
};

// --- MAIN CONTROLLER ---

export default function SuperFAB() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeWidget, setActiveWidget] = useState<string | null>(null);
  const [quickNoteContent, setQuickNoteContent] = useState("");
  const [isNotePinned, setIsNotePinned] = useState(false);
  const [timerState, setTimerState] = useState({ active: false, setupComplete: false, time: 0, paused: true, mode: 'stopwatch', initialDuration: 0 });

  const closeAll = () => { setIsOpen(false); setActiveWidget(null); };

  const timerDispatch = (action: any) => {
    if (action.type === 'START_COUNTDOWN') {
      setTimerState({ active: true, setupComplete: true, time: action.duration, initialDuration: action.duration, paused: false, mode: 'countdown' });
      setActiveWidget(null);
    }
    if (action.type === 'START_STOPWATCH') {
      setTimerState({ active: true, setupComplete: true, time: 0, initialDuration: 0, paused: false, mode: 'stopwatch' });
      setActiveWidget(null);
    }
    if (action.type === 'REWIND') {
       setTimerState(prev => ({ ...prev, time: prev.mode === 'countdown' ? prev.initialDuration : 0, paused: true }));
    }
    if (action.type === 'RESET_ALL') {
      setTimerState({ active: false, setupComplete: false, time: 0, paused: true, mode: 'stopwatch', initialDuration: 0 });
      setActiveWidget(null);
    }
    if (action.type === 'TOGGLE_PAUSE') {
      setTimerState(prev => ({ ...prev, paused: !prev.paused }));
    }
  };

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (timerState.active && !timerState.paused) {
      interval = setInterval(() => {
        setTimerState(prev => {
          if (prev.mode === 'countdown') {
             if (prev.time <= 0) return { ...prev, paused: true, time: 0 }; 
             return { ...prev, time: prev.time - 1 };
          } else {
             return { ...prev, time: prev.time + 1 };
          }
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timerState.active, timerState.paused, timerState.mode]);

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    if (h > 0) return `${h}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleUnpin = () => { setIsNotePinned(false); setActiveWidget('quick-capture'); };
  const handlePin = () => { setIsNotePinned(true); closeAll(); };

  const actions = [
    { 
      id: 8, label: "Quick Capture", icon: <PenTool className="size-5" />, 
      style: "border-pink-500 text-pink-500 shadow-[0_0_15px_rgba(236,72,153,0.5)]", 
      onClick: () => setActiveWidget('quick-capture') 
    },
    { 
      id: 7, label: "Calendar", icon: <CalendarIcon className="size-5" />, 
      style: "border-orange-500 text-orange-500 shadow-[0_0_15px_rgba(249,115,22,0.5)]", 
      onClick: () => console.log("Calendar") 
    },
    { 
      id: 6, label: "Focus Timer", icon: <Timer className="size-5" />, 
      style: "border-emerald-500 text-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.5)]", 
      onClick: () => setActiveWidget('timer-setup') 
    },
    { 
      id: 5, label: "New Task", icon: <CheckSquare className="size-5" />, 
      style: "border-blue-500 text-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.5)]", 
      onClick: () => console.log("Task") 
    },
    { 
      id: 4, label: "AI Assistant", icon: <Bot className="size-5" />, 
      style: "border-violet-600 text-violet-600 shadow-[0_0_15px_rgba(124,58,237,0.5)]", 
      onClick: () => setActiveWidget('ai-chat') 
    },
    { 
      id: 3, label: "Team Chat", icon: <MessageCircle className="size-5" />, 
      style: "border-green-500 text-green-500 shadow-[0_0_15px_rgba(34,197,94,0.5)]", 
      onClick: () => console.log("Team Chat") 
    },
    { 
      id: 2, label: "Share / Team", icon: <Share2 className="size-5" />, 
      style: "border-slate-500 text-slate-500 shadow-[0_0_15px_rgba(100,116,139,0.5)]", 
      onClick: () => console.log("Share") 
    },
  ];

  return (
    <>
      {isNotePinned && <PinnedNote content={quickNoteContent} onClose={() => setIsNotePinned(false)} onUnpin={handleUnpin} />}

      <div className="absolute bottom-8 right-8 z-50 flex flex-col items-end gap-4">
        
        {/* --- WIDGET LAYER --- */}
        <div className="mb-2 transition-all duration-300">
          {activeWidget === 'quick-capture' && <QuickCaptureWidget text={quickNoteContent} setText={setQuickNoteContent} onClose={closeAll} onPin={handlePin} />}
          {activeWidget === 'timer-setup' && <TimerSetup dispatch={timerDispatch} onClose={closeAll} />}
          {activeWidget === 'ai-chat' && (
             <div className="w-80 h-[450px] bg-black/60 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/10 text-slate-100 flex flex-col overflow-hidden animate-in slide-in-from-bottom-10 fade-in">
                <div className="h-12 bg-violet-600/20 border-b border-violet-500/20 flex items-center justify-between px-4 shrink-0">
                  <div className="flex items-center gap-2 text-violet-200"><Bot className="size-5" /><span className="font-bold text-sm">LifeOS AI</span></div>
                  <ActionBtn onClick={closeAll} icon={<X className="size-4 text-violet-200" />} label="Close" side="bottom" />
                </div>
                <div className="flex-1 bg-black/20" />
             </div>
          )}
        </div>

        {/* --- MENU STACK --- */}
        <div className={clsx("flex flex-col items-end gap-3 transition-all duration-300", (isOpen && (!activeWidget || activeWidget === 'menu')) ? "opacity-100 translate-y-0 visible" : "opacity-0 translate-y-10 invisible pointer-events-none absolute bottom-20 right-0")}>
          {actions.map((action, index) => (
            <div key={action.id} className="group flex items-center gap-3" style={{ transitionDelay: isOpen ? `${index * 50}ms` : '0ms' }}>
              <span className="text-xs font-bold text-slate-500 bg-white dark:bg-black px-2 py-1 rounded shadow-sm border border-slate-200 dark:border-slate-800 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all">{action.label}</span>
              <div className="w-16 flex justify-center">
                <button 
                  onClick={() => { action.onClick(); setIsOpen(false); }} 
                  className={clsx(
                    "size-12 rounded-full flex items-center justify-center bg-black border transition-all hover:scale-110",
                    action.style
                  )}
                >
                  {action.icon}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* --- ACTIVE TIMER CONTROLS --- */}
        {(timerState.active && activeWidget === 'timer-controls') && (
           <div className="absolute inset-0 z-0 pointer-events-none">
              {/* 1. PAUSE (Blue) */}
              <div className="absolute right-[122px] bottom-[15px] pointer-events-auto animate-in fade-in zoom-in duration-300">
                 <div className="flex flex-col items-center gap-1 group">
                   <span className="text-[9px] font-bold text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity absolute -top-5 whitespace-nowrap">{timerState.paused ? "Resume" : "Pause"}</span>
                   <button onClick={() => timerDispatch({ type: 'TOGGLE_PAUSE' })} className="size-10 rounded-full bg-black border border-blue-500 text-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)] flex items-center justify-center hover:scale-110 transition-all">
                     {timerState.paused ? <Play className="size-4 fill-current ml-0.5" /> : <Pause className="size-4 fill-current" />}
                   </button>
                 </div>
              </div>

              {/* 2. STOP (Red) */}
              <div className="absolute right-[105px] bottom-[70px] pointer-events-auto animate-in fade-in zoom-in duration-300 delay-75">
                 <div className="flex flex-col items-center gap-1 group">
                   <span className="text-[9px] font-bold text-red-500 opacity-0 group-hover:opacity-100 transition-opacity absolute -top-5 whitespace-nowrap">Stop</span>
                   <button onClick={() => timerDispatch({ type: 'RESET_ALL' })} className="size-10 rounded-full bg-black border border-red-500 text-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)] flex items-center justify-center hover:scale-110 transition-all">
                     <Square className="size-4 fill-current" />
                   </button>
                 </div>
              </div>

              {/* 3. RESTART (Orange) */}
              <div className="absolute right-[60px] bottom-[110px] pointer-events-auto animate-in fade-in zoom-in duration-300 delay-100">
                 <div className="flex flex-col items-center gap-1 group">
                   <span className="text-[9px] font-bold text-orange-500 opacity-0 group-hover:opacity-100 transition-opacity absolute -top-5 whitespace-nowrap">Restart</span>
                   <button onClick={() => timerDispatch({ type: 'REWIND' })} className="size-10 rounded-full bg-black border border-orange-500 text-orange-500 shadow-[0_0_10px_rgba(249,115,22,0.5)] flex items-center justify-center hover:scale-110 transition-all">
                     <RotateCcw className="size-4" />
                   </button>
                 </div>
              </div>

              {/* 4. MENU (Slate) */}
              <div className="absolute right-1 bottom-[130px] pointer-events-auto animate-in fade-in zoom-in duration-300 delay-150">
                 <div className="flex flex-col items-center gap-1 group">
                   <span className="text-[9px] font-bold text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity absolute -top-5 whitespace-nowrap">Menu</span>
                   <button onClick={() => { setActiveWidget(null); setIsOpen(true); }} className="size-10 rounded-full bg-black border border-slate-500 text-slate-400 hover:border-blue-500 hover:text-blue-500 hover:shadow-[0_0_10px_rgba(59,130,246,0.5)] flex items-center justify-center hover:scale-110 transition-all">
                     <MoreHorizontal className="size-4" />
                   </button>
                 </div>
              </div>
           </div>
        )}

        {/* --- MAIN TRIGGER BUTTON (DEFAULT = RED, ACTIVE = BLUE) --- */}
        <button 
          onClick={() => {
            if (timerState.active) {
              setActiveWidget(activeWidget === 'timer-controls' ? null : 'timer-controls');
            } else {
              if (activeWidget) closeAll();
              else setIsOpen(!isOpen);
            }
          }}
          className={clsx(
            "rounded-full flex items-center justify-center transition-all duration-500 active:scale-95 z-50 overflow-hidden relative",
            timerState.active 
              ? "size-24 bg-black border-2 border-blue-500 text-blue-100 shadow-[0_0_25px_rgba(59,130,246,0.6)]" // Active Timer
              : "size-16 bg-black border border-red-500 text-red-500 shadow-[0_0_15px_rgba(239,68,68,0.5)] hover:shadow-[0_0_25px_rgba(239,68,68,0.7)]" // Default Red Neon
          )}
        >
          {/* Active Timer Content */}
          <div className={clsx("absolute inset-0 flex flex-col items-center justify-center transition-opacity duration-300", timerState.active ? "opacity-100" : "opacity-0")}>
            <span className="text-sm font-mono font-bold tracking-tight">{formatTime(timerState.time)}</span>
            <div className="flex items-center gap-1 mt-0.5">
               {timerState.paused && <span className="size-1.5 rounded-full bg-red-500 animate-pulse" />}
               <span className={clsx("text-[9px] font-bold uppercase", timerState.paused ? "text-red-400" : "text-slate-500")}>{timerState.mode === 'countdown' ? 'Timer' : 'Chrono'}</span>
            </div>
          </div>
          {/* Default ZAP Icon */}
          <div className={clsx("absolute inset-0 flex items-center justify-center transition-opacity duration-300", timerState.active ? "opacity-0" : "opacity-100")}>
              {(isOpen || activeWidget) ? <X className="size-8 text-red-500 transition-transform rotate-90" /> : <Zap className="size-8 text-red-500 fill-current" />}
          </div>
        </button>

      </div>
    </>
  );
}