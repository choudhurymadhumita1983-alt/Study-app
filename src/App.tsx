import React, { useState, useEffect } from "react";
import { Sparkles, CheckCircle2, Award, Clock, BookOpen, GraduationCap, Download, Upload, Check, AlertCircle } from "lucide-react";
import { StudyTask } from "./types";
import PomodoroTimer from "./components/PomodoroTimer";
import TaskTracker from "./components/TaskTracker";
import AIWorkspace from "./components/AIWorkspace";
import StudyPlanner from "./components/StudyPlanner";
import HearthSoundscape from "./components/HearthSoundscape";

export default function App() {
  const [activeMainTab, setActiveMainTab] = useState<"ai_studio" | "planner">("ai_studio");

  // Local alert notifications
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 4000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  // Session stats & task states
  const [sessionsCompleted, setSessionsCompleted] = useState<number>(() => {
    const saved = localStorage.getItem("sessions_completed");
    return saved ? parseInt(saved, 10) : 0;
  });

  const [totalMinutesFocused, setTotalMinutesFocused] = useState<number>(() => {
    const saved = localStorage.getItem("total_minutes_focused");
    return saved ? parseInt(saved, 10) : 0;
  });

  const [tasks, setTasks] = useState<StudyTask[]>(() => {
    const saved = localStorage.getItem("study_tasks");
    return saved ? JSON.parse(saved) : [];
  });

  // Persist focus session updates
  useEffect(() => {
    localStorage.setItem("sessions_completed", sessionsCompleted.toString());
  }, [sessionsCompleted]);

  useEffect(() => {
    localStorage.setItem("total_minutes_focused", totalMinutesFocused.toString());
  }, [totalMinutesFocused]);

  useEffect(() => {
    localStorage.setItem("study_tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Pomodoro completed trigger callback
  const handleSessionComplete = (durationMinutes: number) => {
    setSessionsCompleted((prev) => prev + 1);
    setTotalMinutesFocused((prev) => prev + durationMinutes);
  };

  // Agenda list modifiers
  const handleAddTask = (title: string, durationMinutes: number) => {
    const newTask: StudyTask = {
      id: crypto.randomUUID(),
      title,
      durationMinutes,
      completed: false,
      createdAt: Date.now(),
    };
    setTasks((prev) => [newTask, ...prev]);
  };

  const handleToggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const handleDeleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  // Clear focus metrics helpers
  const handleResetProgress = () => {
    setSessionsCompleted(0);
    setTotalMinutesFocused(0);
    setTasks([]);
    localStorage.removeItem("sessions_completed");
    localStorage.removeItem("total_minutes_focused");
    localStorage.removeItem("study_tasks");
    localStorage.removeItem("hearth_planner_items_v2");
    localStorage.removeItem("hearth_routine_items_v2");
    localStorage.removeItem("hearth_study_journals_v2");
    setToast({ message: "Workspace reset. Stored metrics and planner entries cleared completely.", type: "success" });
  };

  // Export session data to preserve complete planner offline
  const handleExportData = () => {
    try {
      const backupObj = {
        sessionsCompleted,
        totalMinutesFocused,
        tasks,
        plannerItems: JSON.parse(localStorage.getItem("hearth_planner_items_v2") || "[]"),
        routines: JSON.parse(localStorage.getItem("hearth_routine_items_v2") || "[]"),
        journals: JSON.parse(localStorage.getItem("hearth_study_journals_v2") || "[]"),
        offlineMode: localStorage.getItem("hearth_offline_mode") === "true",
        timestamp: Date.now()
      };
      
      const fileData = JSON.stringify(backupObj, null, 2);
      const blob = new Blob([fileData], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      
      const link = document.createElement("a");
      link.href = url;
      link.download = `hearth_studio_backup_${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      
      setToast({ message: "Hearth Workspace backup file downloaded successfully!", type: "success" });
    } catch (err) {
      setToast({ message: "Failed to compile backup files.", type: "error" });
    }
  };

  const handleImportData = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target?.result as string);
        if (parsed) {
          if (typeof parsed.sessionsCompleted === "number") {
            setSessionsCompleted(parsed.sessionsCompleted);
            localStorage.setItem("sessions_completed", parsed.sessionsCompleted.toString());
          }
          if (typeof parsed.totalMinutesFocused === "number") {
            setTotalMinutesFocused(parsed.totalMinutesFocused);
            localStorage.setItem("total_minutes_focused", parsed.totalMinutesFocused.toString());
          }
          if (Array.isArray(parsed.tasks)) {
            setTasks(parsed.tasks);
            localStorage.setItem("study_tasks", JSON.stringify(parsed.tasks));
          }
          if (Array.isArray(parsed.plannerItems)) {
            localStorage.setItem("hearth_planner_items_v2", JSON.stringify(parsed.plannerItems));
          }
          if (Array.isArray(parsed.routines)) {
            localStorage.setItem("hearth_routine_items_v2", JSON.stringify(parsed.routines));
          }
          if (Array.isArray(parsed.journals)) {
            localStorage.setItem("hearth_study_journals_v2", JSON.stringify(parsed.journals));
          }
          if (typeof parsed.offlineMode === "boolean") {
            localStorage.setItem("hearth_offline_mode", parsed.offlineMode ? "true" : "false");
          }
          
          setToast({ message: "Workspace records imported perfectly! Reloading sync states.", type: "success" });
          setTimeout(() => {
            window.location.reload();
          }, 1500);
        }
      } catch (err) {
        setToast({ message: "Failed to restore backup. Invalid database formatting.", type: "error" });
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="min-h-screen bg-brand-cream text-brand-charcoal font-sans antialiased overflow-x-hidden selection:bg-brand-stone selection:text-brand-sage relative">
      
      {/* Floating alert notification card */}
      {toast && (
        <div 
          className={`fixed top-6 right-6 z-[100] flex items-center gap-3 px-5 py-4 rounded-2xl shadow-xl border animate-fade-in ${
            toast.type === "success" 
              ? "bg-[#F9F7F2] border-brand-sage text-brand-charcoal" 
              : "bg-rose-50 border-rose-200 text-rose-800"
          }`} 
          id="toast_notification_panel"
        >
          {toast.type === "success" ? (
            <Check className="w-4 h-4 text-brand-sage stroke-[3] flex-shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 text-rose-600 flex-shrink-0" />
          )}
          <span className="text-xs font-semibold font-sans leading-tight">{toast.message}</span>
        </div>
      )}

      {/* Outer elegant warm ambient organic lighting background glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-brand-sage/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-brand-stone/30 rounded-full blur-3xl pointer-events-none" />

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative">
        
        {/* Navigation & Brand logo banner resembling Hearth */}
        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-brand-border pb-8 mb-10 gap-4" id="workspace_header">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-brand-sage rounded-2xl flex items-center justify-center text-white shadow-sm transition duration-350">
              <GraduationCap className="w-6 h-6 text-[#F9F7F2]" />
            </div>
            <div>
              <h1 className="font-serif italic text-3xl font-semibold tracking-tight text-brand-charcoal">Hearth Studio</h1>
              <p className="text-[10px] text-brand-muted-light font-mono tracking-widest uppercase mt-0.5">A quiet workspace for deep thought</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Backup managers */}
            <button
              onClick={handleExportData}
              className="flex items-center gap-1.5 px-3.5 py-2 border border-brand-border bg-white hover:border-brand-sage text-[10px] uppercase tracking-widest font-bold text-brand-muted hover:text-brand-sage rounded-xl transition cursor-pointer"
              title="Save workspace data offline as JSON format"
              id="btn_export_offline_backup"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export</span>
            </button>

            <label
              className="flex items-center gap-1.5 px-3.5 py-2 border border-brand-border bg-white hover:border-brand-sage text-[10px] uppercase tracking-widest font-bold text-brand-muted hover:text-brand-sage rounded-xl transition cursor-pointer"
              title="Import local JSON files to resume learning curves"
              id="label_import_offline_backup"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Import</span>
              <input
                type="file"
                accept=".json"
                onChange={handleImportData}
                className="hidden"
                id="input_file_import_backup"
              />
            </label>

            <button
              onClick={handleResetProgress}
              className="px-3.5 py-2 border border-brand-border bg-transparent hover:border-brand-muted text-[10px] uppercase tracking-widest font-bold text-brand-muted hover:text-brand-charcoal hover:bg-brand-sand rounded-xl transition duration-250 cursor-pointer"
              title="Reset progress metrics and current daily agenda list"
              id="btn_reset_progress"
            >
              Reset Session State
            </button>
          </div>
        </header>

        {/* Dynamic Warm Greeting Header */}
        <section className="mb-10" id="welcome_greeting">
          <h2 className="font-serif text-4xl md:text-5xl text-brand-charcoal mb-2 tracking-tight">Good day, scholar.</h2>
          <p className="text-brand-muted italic font-serif text-base md:text-lg">
            Let this be a gentle, quiet space for active learning and meditative concentration.
          </p>
        </section>

        {/* Dynamic Metric Board Card Segment using Hearth aesthetics */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10" id="metrics_summary_bar">
          
          <div className="bg-white border border-brand-border p-6 rounded-[24px] shadow-sm flex items-center gap-4 transition duration-200 hover:shadow-md hover:shadow-brand-sand/50">
            <div className="w-12 h-12 rounded-xl bg-brand-sand text-brand-sage flex items-center justify-center">
              <Clock className="w-5.5 h-5.5" />
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#8C887D] font-bold">Total Study Time</span>
              <p className="text-xl font-bold font-sans tracking-tight text-brand-charcoal mt-1">{totalMinutesFocused} Minutes</p>
            </div>
          </div>

          <div className="bg-white border border-brand-border p-6 rounded-[24px] shadow-sm flex items-center gap-4 transition duration-200 hover:shadow-md hover:shadow-brand-sand/50">
            <div className="w-12 h-12 rounded-xl bg-brand-stone/50 text-brand-sage flex items-center justify-center">
              <BookOpen className="w-5.5 h-5.5" />
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#8C887D] font-bold">Tasks Completed</span>
              <p className="text-xl font-bold font-sans tracking-tight text-brand-charcoal mt-1">
                {tasks.filter((t) => t.completed).length} Agenda Items
              </p>
            </div>
          </div>

          <div className="bg-white border border-brand-border p-6 rounded-[24px] shadow-sm flex items-center gap-4 transition duration-200 hover:shadow-md hover:shadow-brand-sand/50">
            <div className="w-12 h-12 rounded-xl bg-brand-stone/20 text-brand-sage flex items-center justify-center">
              <Award className="w-5.5 h-5.5" />
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#8C887D] font-bold">Focus Sessions</span>
              <p className="text-xl font-bold font-sans tracking-tight text-brand-charcoal mt-1">{sessionsCompleted} Finished</p>
            </div>
          </div>
        </section>

        {/* Main Workspace Workspace Layout */}
        <main className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Sidebar Layout Module (4/12 cols) - Focus Tools */}
          <div className="lg:col-span-4 space-y-8">
            
            {/* Focus pomodoro state visualizer component */}
            <PomodoroTimer
              onSessionComplete={handleSessionComplete}
              sessionsCompleted={sessionsCompleted}
            />

            {/* General Agenda to-do curriculum controller */}
            <TaskTracker
              tasks={tasks}
              onAddTask={handleAddTask}
              onToggleTask={handleToggleTask}
              onDeleteTask={handleDeleteTask}
            />

            {/* Cozy Real-Time Web Audio Ambiance Soundscape Mixer */}
            <HearthSoundscape />
          </div>

          {/* Right Core AI Module (8/12 cols) - Smart Hub Navigation */}
          <div className="lg:col-span-8 space-y-6">
            {/* Hearth Studio Tab Switcher Options */}
            <div className="flex border-b border-brand-border pb-px gap-6" id="right_workspace_tabs">
              <button
                onClick={() => setActiveMainTab("ai_studio")}
                className={`pb-3.5 text-xs font-mono font-bold uppercase tracking-widest border-b-2 transition duration-200 cursor-pointer ${
                  activeMainTab === "ai_studio"
                    ? "border-brand-sage text-brand-charcoal"
                    : "border-transparent text-brand-muted hover:text-brand-charcoal"
                }`}
                id="tab_trigger_ai_studio"
              >
                📝 AI Study Studio
              </button>
              <button
                onClick={() => setActiveMainTab("planner")}
                className={`pb-3.5 text-xs font-mono font-bold uppercase tracking-widest border-b-2 transition duration-200 cursor-pointer ${
                  activeMainTab === "planner"
                    ? "border-brand-sage text-brand-charcoal"
                    : "border-transparent text-brand-muted hover:text-brand-charcoal"
                }`}
                id="tab_trigger_planner"
              >
                📅 Study Planner & Routines
              </button>
            </div>

            {/* View dispatching */}
            {activeMainTab === "ai_studio" ? (
              <AIWorkspace />
            ) : (
              <StudyPlanner />
            )}
          </div>
          
        </main>
        
        {/* Footers */}
        <footer className="mt-20 border-t border-brand-border pt-10 pb-6 text-center">
          <p className="text-xs text-brand-muted-light font-mono tracking-widest uppercase">
            Hearth Studio • Guided by Intelligence & Contemplation
          </p>
          <p className="text-[10px] text-brand-muted italic mt-1.5 font-serif">
            Dynamic study notes, focus modules, and recall cards styled lovingly in warm organic natural hues.
          </p>
        </footer>
        
      </div>
    </div>
  );
}
