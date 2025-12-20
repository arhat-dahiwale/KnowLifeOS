"use client";

import { useState, useEffect } from "react"; // <--- 1. Import useEffect
import { 
  DndContext, 
  DragOverlay, 
  useDraggable, 
  useDroppable, 
  DragEndEvent,
  DragStartEvent,
  MouseSensor,
  TouchSensor,
  useSensor,
  useSensors
} from "@dnd-kit/core";
import { Plus, MoreHorizontal } from "lucide-react";
import { createPortal } from "react-dom";

// --- MOCK DATA ---
const COLUMNS = [
  { id: "todo", title: "To Do", color: "bg-slate-500" },
  { id: "doing", title: "In Progress", color: "bg-blue-500" },
  { id: "review", title: "Review", color: "bg-purple-500" },
  { id: "done", title: "Done", color: "bg-emerald-500" },
];

const SWIMLANES = [
  { id: "proj-1", title: "Frontend Revamp", color: "border-blue-500" },
  { id: "proj-2", title: "Backend API", color: "border-emerald-500" },
  { id: "proj-3", title: "Marketing Assets", color: "border-pink-500" },
];

const INITIAL_TASKS = [
  { id: "1", title: "Setup Tailwind", lane: "proj-1", status: "done", tag: "Dev" },
  { id: "2", title: "Create Components", lane: "proj-1", status: "doing", tag: "Dev" },
  { id: "3", title: "DB Schema", lane: "proj-2", status: "todo", tag: "Backend" },
  { id: "4", title: "Ad Banners", lane: "proj-3", status: "review", tag: "Design" },
];

// --- SUB-COMPONENTS ---

// 1. Draggable Task Card
function TaskCard({ task, isOverlay }: { task: any; isOverlay?: boolean }) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: task.id,
    data: { task }, 
  });

  if (isDragging && !isOverlay) {
    return <div ref={setNodeRef} className="h-20 bg-slate-100 dark:bg-slate-800/50 rounded-lg border-2 border-dashed border-slate-300 dark:border-slate-700 opacity-50" />;
  }

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      className={`bg-white dark:bg-[#15151A] p-3 rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md hover:border-blue-500/50 cursor-grab active:cursor-grabbing group ${isOverlay ? 'rotate-3 scale-105 shadow-xl cursor-grabbing z-50' : ''}`}
    >
      <div className="flex justify-between items-start mb-2">
        <span className="text-[10px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-500 px-1.5 py-0.5 rounded">
          {task.tag}
        </span>
        <button className="opacity-0 group-hover:opacity-100 text-slate-400 hover:text-white transition-opacity">
           <MoreHorizontal className="size-4" />
        </button>
      </div>
      <p className="text-sm font-medium text-slate-700 dark:text-slate-200 leading-tight">
        {task.title}
      </p>
    </div>
  );
}

// 2. Droppable Cell (The Matrix Box)
function DroppableCell({ laneId, colId, children }: { laneId: string, colId: string, children: React.ReactNode }) {
  const { setNodeRef, isOver } = useDroppable({
    id: `${laneId}::${colId}`, 
    data: { laneId, colId }
  });

  return (
    <div 
      ref={setNodeRef} 
      className={`p-3 space-y-3 transition-colors min-h-[140px] ${isOver ? 'bg-blue-50/50 dark:bg-blue-900/10' : 'hover:bg-slate-50/50 dark:hover:bg-white/5'}`}
    >
      {children}
      
      {/* Ghost Button */}
      <button className="w-full py-2 rounded-lg border border-dashed border-slate-200 dark:border-slate-800 text-slate-300 hover:text-slate-500 hover:border-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all opacity-0 hover:opacity-100 flex items-center justify-center">
         <Plus className="size-4" />
      </button>
    </div>
  );
}

// --- MAIN COMPONENT ---

export default function SwimlaneBoard() {
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [activeTask, setActiveTask] = useState<any>(null); 
  const [mounted, setMounted] = useState(false); // <--- 2. Add mounted state

  // <--- 3. Check for browser mount
  useEffect(() => {
    setMounted(true);
  }, []);

  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 5 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 250, tolerance: 5 } })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveTask(null);

    if (!over) return;

    const [targetLaneId, targetStatusId] = (over.id as string).split("::");

    const taskIndex = tasks.findIndex(t => t.id === active.id);
    const task = tasks[taskIndex];

    if (task.lane !== targetLaneId || task.status !== targetStatusId) {
      const newTasks = [...tasks];
      newTasks[taskIndex] = { ...task, lane: targetLaneId, status: targetStatusId };
      setTasks(newTasks);
      console.log(`Moved task ${task.id} to ${targetLaneId} / ${targetStatusId}`);
    }
  };

  const handleDragStart = (event: DragStartEvent) => {
    setActiveTask(event.active.data.current?.task);
  };

  return (
    <DndContext sensors={sensors} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
      <div className="h-full flex flex-col min-w-[1000px]">
        
        {/* 1. BOARD HEADER */}
        <div className="flex items-center pb-2 mb-2 pr-2"> 
           <div className="w-48 shrink-0 ml-[4px]" /> 
           <div className="flex-1 grid grid-cols-4">
              {COLUMNS.map(col => (
                 <div key={col.id} className="px-3 flex items-center gap-2">
                    <div className={`size-2 rounded-full ${col.color}`} />
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500">{col.title}</span>
                    <span className="ml-auto text-xs text-slate-400 bg-slate-100 dark:bg-slate-900 px-2 py-0.5 rounded-full">
                       {tasks.filter(t => t.status === col.id).length}
                    </span>
                 </div>
              ))}
           </div>
        </div>

        {/* 2. SWIMLANES */}
        <div className="flex-1 overflow-y-auto pr-2 space-y-4">
           {SWIMLANES.map(lane => (
             <div key={lane.id} className="flex min-h-[160px] bg-white dark:bg-slate-900/40 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
               
               <div className={`w-48 shrink-0 bg-slate-50 dark:bg-slate-900/80 p-4 border-r border-slate-200 dark:border-slate-800 flex flex-col justify-between border-l-4 ${lane.color}`}>
                  <div>
                     <h3 className="font-bold text-sm text-slate-800 dark:text-slate-200 truncate">{lane.title}</h3>
                     <p className="text-[10px] text-slate-500 mt-1">{tasks.filter(t => t.lane === lane.id).length} active tasks</p>
                  </div>
                  <button className="text-xs flex items-center gap-1 text-slate-400 hover:text-blue-500 transition-colors">
                     <Plus className="size-3" /> Add Task
                  </button>
               </div>

               <div className="flex-1 grid grid-cols-4 divide-x divide-slate-100 dark:divide-slate-800/50">
                  {COLUMNS.map(col => {
                     const laneTasks = tasks.filter(t => t.lane === lane.id && t.status === col.id);
                     return (
                       <DroppableCell key={col.id} laneId={lane.id} colId={col.id}>
                          {laneTasks.map(task => (
                            <TaskCard key={task.id} task={task} />
                          ))}
                       </DroppableCell>
                     );
                  })}
               </div>

             </div>
           ))}
           
           <button className="w-full py-3 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-xl text-slate-400 font-medium hover:border-blue-500 hover:text-blue-500 hover:bg-blue-50/10 transition-all flex items-center justify-center gap-2">
              <Plus className="size-5" /> Add New Project Swimlane
           </button>
        </div>

        {/* 3. DRAG OVERLAY - Wrapped in Conditional Rendering */}
        {mounted && createPortal(
          <DragOverlay>
            {activeTask ? <TaskCard task={activeTask} isOverlay /> : null}
          </DragOverlay>,
          document.body
        )}

      </div>
    </DndContext>
  );
}