import React, { useState } from "react";
import { Plus, Check, Circle, Trash2, ListChecks, Calendar } from "lucide-react";
import { StudyTask } from "../types";

interface TaskTrackerProps {
  tasks: StudyTask[];
  onAddTask: (title: string, durationMinutes: number) => void;
  onToggleTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
}

export default function TaskTracker({ tasks, onAddTask, onToggleTask, onDeleteTask }: TaskTrackerProps) {
  const [newTitle, setNewTitle] = useState("");
  const [estMinutes, setEstMinutes] = useState(25);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    onAddTask(newTitle.trim(), estMinutes);
    setNewTitle("");
  };

  const completedCount = tasks.filter((t) => t.completed).length;

  return (
    <div className="bg-white rounded-[32px] border border-brand-border p-8 shadow-sm flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <span className="text-[10px] uppercase tracking-widest text-brand-muted-light font-mono font-bold">My Curriculum</span>
          <h2 className="text-xl font-serif text-brand-charcoal flex items-center gap-2 mt-0.5">
            <ListChecks className="w-5 h-5 text-brand-sage" />
            Study Agenda
          </h2>
        </div>
        <div className="text-xs text-brand-muted font-mono flex items-center gap-1 bg-brand-cream border border-brand-border px-2.5 py-1 rounded-lg">
          <Calendar className="w-3.5 h-3.5 text-brand-sage" />
          <span>Agenda Tasks</span>
        </div>
      </div>

      {/* Input Form */}
      <form onSubmit={handleSubmit} className="space-y-3 mb-6" id="add_task_form">
        <div className="relative">
          <input
            type="text"
            required
            placeholder="What study task are you planning?"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            className="w-full px-4 py-3 bg-brand-cream border border-brand-border focus:border-brand-muted-light focus:bg-white rounded-xl text-sm placeholder-brand-muted focus:outline-none transition duration-200 text-brand-charcoal"
            id="input_task_title"
          />
        </div>

        <div className="flex items-center gap-3">
          <div className="flex-1 flex items-center justify-between bg-brand-cream border border-brand-border px-4 py-2.5 rounded-xl">
            <span className="text-xs text-brand-muted font-semibold">Est. Duration:</span>
            <div className="flex items-center gap-2">
              <select
                value={estMinutes}
                onChange={(e) => setEstMinutes(Number(e.target.value))}
                className="bg-transparent text-xs font-mono font-bold text-brand-charcoal focus:outline-none cursor-pointer"
                id="select_task_duration"
              >
                <option value={15}>15 mins</option>
                <option value={25}>25 mins</option>
                <option value={45}>45 mins</option>
                <option value={60}>60 mins</option>
                <option value={90}>90 mins</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="px-5 py-3 h-full bg-brand-sage hover:bg-brand-sage-dark text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer shadow-sm transition active:scale-95 duration-200"
            id="btn_add_task"
          >
            <Plus className="w-4 h-4" />
            <span>Add</span>
          </button>
        </div>
      </form>

      {/* Task List */}
      <div className="flex-1 overflow-y-auto max-h-[280px] space-y-2 pr-1 custom-scrollbar">
        {tasks.length === 0 ? (
          <div className="h-full min-h-[120px] flex flex-col items-center justify-center border border-dashed border-brand-border rounded-[24px] p-6 text-center bg-brand-cream/30">
            <p className="text-xs text-brand-muted-light font-semibold">No active tasks in your agenda.</p>
            <p className="text-[10px] text-brand-muted font-mono mt-1.5 max-w-[200px] leading-relaxed">Design topics, set estimated minutes, and begin your focused session!</p>
          </div>
        ) : (
          tasks.map((task) => (
            <div
              key={task.id}
              className={`flex items-center justify-between p-4 rounded-xl border transition duration-200 ${
                task.completed
                  ? "bg-brand-cream/50 border-brand-border opacity-50"
                  : "bg-white border-brand-border hover:border-brand-muted hover:shadow-sm"
              }`}
            >
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <button
                  type="button"
                  onClick={() => onToggleTask(task.id)}
                  className="p-1 rounded-full text-brand-muted-light hover:text-brand-sage transition cursor-pointer"
                >
                  {task.completed ? (
                    <div className="w-5 h-5 rounded-full bg-brand-sage flex items-center justify-center text-white">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </div>
                  ) : (
                    <Circle className="w-5 h-5 text-brand-border hover:text-brand-sage" />
                  )}
                </button>

                <div className="min-w-0">
                  <p
                    className={`text-sm font-medium leading-normal text-brand-charcoal truncate ${
                      task.completed ? "line-through text-brand-muted" : ""
                    }`}
                  >
                    {task.title}
                  </p>
                  <span className="text-[10px] font-mono text-brand-muted bg-brand-sand border border-brand-stone px-1.5 py-0.5 rounded">
                    {task.durationMinutes}m
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onDeleteTask(task.id)}
                className="p-2 text-brand-muted hover:text-rose-600 rounded-lg hover:bg-rose-50/40 transition cursor-pointer"
                title="Remove task"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))
        )}
      </div>

      {/* Progress Footer */}
      {tasks.length > 0 && (
        <div className="border-t border-brand-border pt-5 mt-5 flex items-center justify-between text-xs text-brand-muted font-semibold">
          <span>
            {completedCount} of {tasks.length} completed
          </span>
          <div className="w-24 bg-brand-sand rounded-full h-1.5 overflow-hidden">
            <div
              className="bg-brand-sage h-1.5 rounded-full transition-all duration-300"
              style={{ width: `${(completedCount / tasks.length) * 105}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
