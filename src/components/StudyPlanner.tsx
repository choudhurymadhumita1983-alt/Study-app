import React, { useState, useEffect } from "react";
import { 
  Calendar, 
  Clock, 
  Plus, 
  Trash2, 
  Check, 
  Sparkles, 
  CheckCircle2, 
  BookOpen, 
  CalendarRange, 
  Compass, 
  ListTodo, 
  Flame, 
  RotateCcw,
  Award,
  PenTool
} from "lucide-react";
import { PlannerItem, RoutineItem, StudyJournalEntry } from "../types";

const INITIAL_ROUTINES: RoutineItem[] = [
  {
    id: "r1",
    title: "Morning Active Recall",
    description: "Read summaries and flip active recall cards representing yesterday's target topic.",
    durationMinutes: 15,
    completedToday: false,
  },
  {
    id: "r2",
    title: "Hearth Deep Focus Sprint",
    description: "Perform an uninterrupted Pomodoro learning session on an abstract academic subject.",
    durationMinutes: 45,
    completedToday: false,
  },
  {
    id: "r3",
    title: "The Feynman Explainer Ritual",
    description: "Explain a complex theory or topic in simple speech as if teaching a younger sibling.",
    durationMinutes: 20,
    completedToday: false,
  },
  {
    id: "r4",
    title: "Evening Assessment Review",
    description: "Engage in an AI-simulated smart quiz to stress-test intellectual concept retention.",
    durationMinutes: 15,
    completedToday: false,
  },
];

const INITIAL_PLANNER: PlannerItem[] = [
  {
    id: "p1",
    dayOfWeek: "Monday",
    timeSlot: "09:00 AM",
    subject: "Cognitive Psychology",
    focusGoal: "Review neural correlates of spatial working memory",
    priority: "High",
    completed: false,
  },
  {
    id: "p2",
    dayOfWeek: "Wednesday",
    timeSlot: "02:00 PM",
    subject: "Data Science Algorithms",
    focusGoal: "Practice implementation of AVL Trees balancing rotations",
    priority: "Medium",
    completed: true,
  },
  {
    id: "p3",
    dayOfWeek: "Friday",
    timeSlot: "11:30 AM",
    subject: "Comparative History",
    focusGoal: "Contrast the social catalysts of French and American revolutions",
    priority: "High",
    completed: false,
  },
];

const INITIAL_JOURNALS: StudyJournalEntry[] = [
  {
    id: "j1",
    subject: "Cognitive Psychology (Spatial Memory)",
    date: "May 25, 2026",
    keyInsights: "Learned that retrieval is an active reconstructed process rather than passive playback. Re-triggering context cues strengthens synaptic retrieval pathways.",
    masteryLevel: "Competent",
    focusRatingFires: 4,
    retentionConfidencePercentage: 80,
  },
  {
    id: "j2",
    subject: "Core Calculus (Integration limit)",
    date: "May 26, 2026",
    keyInsights: "Practiced integration by parts of algebraic combined variables using standard ILATE prioritization.",
    masteryLevel: "Master",
    focusRatingFires: 5,
    retentionConfidencePercentage: 95,
  }
];

const DAYS_OF_WEEK = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export default function StudyPlanner() {
  // Planner State
  const [plannerItems, setPlannerItems] = useState<PlannerItem[]>(() => {
    const saved = localStorage.getItem("hearth_planner_items_v2");
    return saved ? JSON.parse(saved) : INITIAL_PLANNER;
  });

  // Daily Habits State
  const [routines, setRoutines] = useState<RoutineItem[]>(() => {
    const saved = localStorage.getItem("hearth_routine_items_v2");
    return saved ? JSON.parse(saved) : INITIAL_ROUTINES;
  });

  // Metacognitive Study Journal State
  const [journals, setJournals] = useState<StudyJournalEntry[]>(() => {
    const saved = localStorage.getItem("hearth_study_journals_v2");
    return saved ? JSON.parse(saved) : INITIAL_JOURNALS;
  });

  // Journal form fields state
  const [newJournalSubject, setNewJournalSubject] = useState<string>("");
  const [newJournalInsights, setNewJournalInsights] = useState<string>("");
  const [newJournalMastery, setNewJournalMastery] = useState<"Novice" | "Competent" | "Master">("Competent");
  const [newJournalFires, setNewJournalFires] = useState<number>(4);
  const [newJournalConfidence, setNewJournalConfidence] = useState<number>(80);

  // Navigation Filter Days
  const [selectedDayFilter, setSelectedDayFilter] = useState<string>("All");

  // Form Inputs: Planner
  const [newDay, setNewDay] = useState<string>("Monday");
  const [newTime, setNewTime] = useState<string>("09:00 AM");
  const [newSubject, setNewSubject] = useState<string>("");
  const [newGoal, setNewGoal] = useState<string>("");
  const [newPriority, setNewPriority] = useState<"High" | "Medium" | "Low">("Medium");

  // Form Inputs: Custom Routine
  const [newRoutineTitle, setNewRoutineTitle] = useState<string>("");
  const [newRoutineDesc, setNewRoutineDesc] = useState<string>("");
  const [newRoutineDuration, setNewRoutineDuration] = useState<number>(20);
  const [showAddRoutineModal, setShowAddRoutineModal] = useState<boolean>(false);

  // Sync to Local Storage
  useEffect(() => {
    localStorage.setItem("hearth_planner_items_v2", JSON.stringify(plannerItems));
  }, [plannerItems]);

  useEffect(() => {
    localStorage.setItem("hearth_routine_items_v2", JSON.stringify(routines));
  }, [routines]);

  useEffect(() => {
    localStorage.setItem("hearth_study_journals_v2", JSON.stringify(journals));
  }, [journals]);

  // Planner actions
  const handleAddPlannerItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSubject.trim() || !newGoal.trim()) return;

    const newItem: PlannerItem = {
      id: crypto.randomUUID(),
      dayOfWeek: newDay,
      timeSlot: newTime.trim(),
      subject: newSubject.trim(),
      focusGoal: newGoal.trim(),
      priority: newPriority,
      completed: false,
    };

    setPlannerItems((prev) => [...prev, newItem]);
    
    // Reset form fields
    setNewSubject("");
    setNewGoal("");
  };

  const handleTogglePlannerItem = (id: string) => {
    setPlannerItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const handleDeletePlannerItem = (id: string) => {
    setPlannerItems((prev) => prev.filter((item) => item.id !== id));
  };

  // Routine actions
  const handleToggleRoutine = (id: string) => {
    setRoutines((prev) =>
      prev.map((r) =>
        r.id === id ? { ...r, completedToday: !r.completedToday } : r
      )
    );
  };

  const handleAddCustomRoutine = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRoutineTitle.trim() || !newRoutineDesc.trim()) return;

    const newRoutine: RoutineItem = {
      id: crypto.randomUUID(),
      title: newRoutineTitle.trim(),
      description: newRoutineDesc.trim(),
      durationMinutes: newRoutineDuration,
      completedToday: false,
    };

    setRoutines((prev) => [...prev, newRoutine]);
    setNewRoutineTitle("");
    setNewRoutineDesc("");
    setNewRoutineDuration(20);
    setShowAddRoutineModal(false);
  };

  const handleDeleteRoutine = (id: string) => {
    setRoutines((prev) => prev.filter((r) => r.id !== id));
  };

  const handleResetRoutinesToday = () => {
    setRoutines((prev) => prev.map((r) => ({ ...r, completedToday: false })));
  };

  const handleAddJournal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newJournalSubject.trim() || !newJournalInsights.trim()) return;

    const newJournal: StudyJournalEntry = {
      id: crypto.randomUUID(),
      subject: newJournalSubject.trim(),
      date: new Date().toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" }),
      keyInsights: newJournalInsights.trim(),
      masteryLevel: newJournalMastery,
      focusRatingFires: newJournalFires,
      retentionConfidencePercentage: newJournalConfidence,
    };

    setJournals((prev) => [newJournal, ...prev]);

    setNewJournalSubject("");
    setNewJournalInsights("");
    setNewJournalMastery("Competent");
    setNewJournalFires(4);
    setNewJournalConfidence(80);
  };

  const handleDeleteJournal = (id: string) => {
    setJournals((prev) => prev.filter((j) => j.id !== id));
  };

  // Status metrics
  const completedRoutinesCount = routines.filter((r) => r.completedToday).length;
  const routinePercentage = routines.length > 0 ? Math.round((completedRoutinesCount / routines.length) * 100) : 0;

  const filteredPlannerItems = plannerItems.filter((item) => 
    selectedDayFilter === "All" ? true : item.dayOfWeek === selectedDayFilter
  );

  return (
    <div className="space-y-8 animate-fade-in" id="study_planner_panel">

      {/* Grid: Routines Rituals (Top) & Calendar Blocks (Bottom) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COMPACT MODULE: Hearth Daily Rituals & Habits Tracker */}
        <div className="lg:col-span-5 bg-white border border-brand-border rounded-[32px] p-6 shadow-sm relative overflow-hidden flex flex-col h-full min-h-[500px]">
          <div className="absolute top-0 right-0 w-32 h-32 bg-brand-sand/30 rounded-full blur-2xl pointer-events-none" />
          
          <div className="flex items-center justify-between border-b border-brand-border pb-4 mb-5">
            <div>
              <span className="text-[10px] uppercase tracking-widest text-brand-muted-light font-mono font-bold">Continuous Mastery</span>
              <h3 className="text-xl font-serif text-brand-charcoal flex items-center gap-2 mt-0.5">
                <Flame className="w-5 h-5 text-amber-700 animate-pulse" />
                Daily Habits & Rituals
              </h3>
            </div>
            
            <button
              onClick={handleResetRoutinesToday}
              className="p-2 text-brand-muted hover:text-brand-charcoal hover:bg-brand-cream border border-brand-border rounded-xl transition cursor-pointer"
              title="Reset today's study routines status"
              id="btn_reset_routines"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          {/* Daily completion status dashboard block */}
          <div className="bg-brand-sand/40 border border-brand-border rounded-2xl p-5 mb-5 flex items-center justify-between relative overflow-hidden">
            <div className="flex flex-col">
              <span className="text-[10px] font-mono tracking-wider text-brand-muted uppercase font-bold">Ritual Accomplishment</span>
              <span className="text-2xl font-serif text-brand-charcoal mt-1 font-semibold">{completedRoutinesCount} of {routines.length} Good</span>
              <span className="text-xs text-brand-muted italic mt-0.5">Perfect habit streaks reinforce memory circuits!</span>
            </div>
            <div className="relative flex items-center justify-center">
              <svg className="w-16 h-16 transform -rotate-90">
                <circle
                  cx="32"
                  cy="32"
                  r="26"
                  className="stroke-brand-stone fill-transparent"
                  strokeWidth="4"
                />
                <circle
                  cx="32"
                  cy="32"
                  r="26"
                  className="stroke-brand-sage fill-transparent transition-all duration-300"
                  strokeWidth="4"
                  strokeDasharray={2 * Math.PI * 26}
                  strokeDashoffset={2 * Math.PI * 26 * (1 - routinePercentage / 100)}
                />
              </svg>
              <span className="absolute text-xs font-mono font-bold text-brand-sage">{routinePercentage}%</span>
            </div>
          </div>

          {/* Routines interactive list */}
          <div className="space-y-3 overflow-y-auto max-h-[300px] flex-1 pr-1 custom-scrollbar">
            {routines.map((routine) => (
              <div 
                key={routine.id}
                className={`p-4 rounded-xl border transition duration-250 flex items-start gap-3.5 group relative ${
                  routine.completedToday
                    ? "bg-brand-cream/50 border-brand-border opacity-50"
                    : "bg-white border-brand-border hover:border-brand-muted hover:shadow-sm"
                }`}
              >
                <button
                  onClick={() => handleToggleRoutine(routine.id)}
                  className="p-1 rounded-full text-brand-muted-light hover:text-brand-sage transition cursor-pointer mt-0.5 flex-shrink-0"
                >
                  {routine.completedToday ? (
                    <div className="w-5 h-5 rounded-full bg-brand-sage flex items-center justify-center text-white">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </div>
                  ) : (
                    <div className="w-5 h-5 rounded-full border-2 border-brand-border hover:border-brand-sage bg-transparent" />
                  )}
                </button>

                <div className="flex-1 min-w-0 pr-6">
                  <div className="flex items-center gap-2">
                    <h4 className={`text-sm font-semibold font-serif text-brand-charcoal truncate ${routine.completedToday ? "line-through text-brand-muted" : ""}`}>
                      {routine.title}
                    </h4>
                    <span className="text-[9px] font-mono font-bold text-brand-muted-light bg-brand-sand px-1.5 py-0.5 rounded flex-shrink-0">
                      {routine.durationMinutes}m
                    </span>
                  </div>
                  <p className="text-xs text-brand-muted leading-relaxed mt-1">{routine.description}</p>
                </div>

                <button
                  onClick={() => handleDeleteRoutine(routine.id)}
                  className="p-1.5 text-brand-muted hover:text-rose-600 rounded-lg hover:bg-rose-50/40 opacity-0 group-hover:opacity-100 transition absolute top-3 right-3 cursor-pointer"
                  title="Remove ritual"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>

          {/* Inline Habit Creation Trigger */}
          <div className="border-t border-brand-border pt-4 mt-4">
            {!showAddRoutineModal ? (
              <button
                onClick={() => setShowAddRoutineModal(true)}
                className="w-full py-2.5 border border-dashed border-brand-border hover:border-brand-sage hover:bg-brand-cream/40 text-xs font-semibold text-brand-muted hover:text-brand-sage rounded-xl transition cursor-pointer flex items-center justify-center gap-1.5"
                id="btn_open_ritual_creator"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Custom Mind Habits
              </button>
            ) : (
              <form onSubmit={handleAddCustomRoutine} className="bg-brand-cream/50 border border-brand-border rounded-2xl p-4 space-y-3 animate-fade-in text-left">
                <h4 className="text-xs font-mono font-bold text-brand-sage uppercase tracking-wider">Configure Mind Habit</h4>
                <div>
                  <input
                    type="text"
                    required
                    placeholder="Habit title (e.g. Vocabulary drilling)"
                    value={newRoutineTitle}
                    onChange={(e) => setNewRoutineTitle(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-white border border-brand-border focus:border-brand-muted-light focus:outline-none rounded-lg text-brand-charcoal"
                  />
                </div>
                <div>
                  <textarea
                    required
                    rows={2}
                    placeholder="Short description of cognitive practice..."
                    value={newRoutineDesc}
                    onChange={(e) => setNewRoutineDesc(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-white border border-brand-border focus:border-brand-muted-light focus:outline-none rounded-lg text-brand-charcoal"
                  />
                </div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] text-brand-muted font-mono">Length:</span>
                    <select
                      value={newRoutineDuration}
                      onChange={(e) => setNewRoutineDuration(Number(e.target.value))}
                      className="bg-white border border-brand-border text-[11px] font-mono px-2 py-1 rounded text-brand-charcoal"
                    >
                      <option value={10}>10m</option>
                      <option value={15}>15m</option>
                      <option value={20}>20m</option>
                      <option value={30}>30m</option>
                      <option value={45}>45m</option>
                      <option value={60}>60m</option>
                    </select>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setShowAddRoutineModal(false)}
                      className="px-2.5 py-1.5 text-[10px] uppercase tracking-wider font-semibold text-brand-muted hover:text-brand-charcoal transition"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-3 py-1.5 bg-brand-sage hover:bg-brand-sage-dark text-[#F9F7F2] rounded-lg text-[10px] uppercase tracking-wider font-bold transition shadow-sm"
                    >
                      Integrate
                    </button>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* RIGHT MODULE: Comprehensive Custom Weekly Planner Calendar Matrix */}
        <div className="lg:col-span-7 bg-white border border-brand-border rounded-[32px] p-6 shadow-sm flex flex-col h-full min-h-[500px]">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-brand-border pb-4 mb-5">
            <div>
              <span className="text-[10px] uppercase tracking-widest text-brand-muted-light font-mono font-bold">Curriculum Scheduler</span>
              <h3 className="text-xl font-serif text-brand-charcoal flex items-center gap-2 mt-0.5">
                <CalendarRange className="w-5 h-5 text-brand-sage" />
                Weekly Study Planner
              </h3>
            </div>
            
            {/* Quick Filter Bar for Daily Sub-Schedules */}
            <div className="flex flex-wrap gap-1 bg-brand-sand/50 p-1 border border-brand-border rounded-xl">
              <button
                onClick={() => setSelectedDayFilter("All")}
                className={`px-2.5 py-1 text-[10px] font-mono font-bold uppercase tracking-wider rounded-lg transition duration-200 cursor-pointer ${
                  selectedDayFilter === "All"
                    ? "bg-white text-brand-charcoal border border-brand-border shadow-xs"
                    : "text-brand-muted hover:text-brand-charcoal"
                }`}
              >
                All
              </button>
              {DAYS_OF_WEEK.map((day) => (
                <button
                  key={day}
                  onClick={() => setSelectedDayFilter(day)}
                  className={`px-2 py-1 text-[10px] font-mono font-semibold rounded-lg transition duration-150 cursor-pointer ${
                    selectedDayFilter === day
                      ? "bg-white text-brand-charcoal border border-brand-border shadow-xs"
                      : "text-brand-muted hover:text-brand-charcoal"
                  }`}
                >
                  {day.slice(0, 3)}
                </button>
              ))}
            </div>
          </div>

          {/* Form to inject session schedule detail */}
          <form onSubmit={handleAddPlannerItem} className="bg-brand-cream/40 border border-brand-border p-5 rounded-2xl mb-6 space-y-4 text-left">
            <h4 className="text-xs font-serif italic text-brand-charcoal font-semibold flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-brand-sage" />
              Schedule a New Focus Session Block
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="text-[10px] font-mono uppercase tracking-wider text-brand-muted block mb-1">Target Day</label>
                <select
                  value={newDay}
                  onChange={(e) => setNewDay(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-brand-border focus:border-brand-muted text-xs rounded-lg text-brand-charcoal focus:outline-none"
                >
                  {DAYS_OF_WEEK.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-[10px] font-mono uppercase tracking-wider text-brand-muted block mb-1">Time Slot</label>
                <input
                  type="text"
                  required
                  placeholder="e.g., 09:30 AM"
                  value={newTime}
                  onChange={(e) => setNewTime(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-brand-border focus:border-brand-muted text-xs rounded-lg text-brand-charcoal focus:outline-none"
                />
              </div>

              <div>
                <label className="text-[10px] font-mono uppercase tracking-wider text-brand-muted block mb-1">Priority Metric</label>
                <select
                  value={newPriority}
                  onChange={(e) => setNewPriority(e.target.value as any)}
                  className="w-full px-3 py-2 bg-white border border-brand-border focus:border-brand-muted text-xs rounded-lg text-brand-charcoal focus:outline-none"
                >
                  <option value="High">🔴 High Priority</option>
                  <option value="Medium">🟡 Medium Priority</option>
                  <option value="Low">🟢 Low Priority</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] font-mono uppercase tracking-wider text-brand-muted block mb-1">Subject / Course</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Cognitive Psychology"
                  value={newSubject}
                  onChange={(e) => setNewSubject(e.target.value)}
                  className="w-full px-3 py-2.5 bg-white border border-brand-border focus:border-brand-muted text-xs rounded-lg text-brand-charcoal focus:outline-none"
                />
              </div>

              <div>
                <label className="text-[10px] font-mono uppercase tracking-wider text-brand-muted block mb-1">Conceptual Focus Goal</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Analyze neural structures of temporal memory"
                  value={newGoal}
                  onChange={(e) => setNewGoal(e.target.value)}
                  className="w-full px-3 py-2.5 bg-white border border-brand-border focus:border-brand-muted text-xs rounded-lg text-brand-charcoal focus:outline-none"
                />
              </div>
            </div>

            <div className="flex justify-end pt-1">
              <button
                type="submit"
                className="px-5 py-2.5 bg-brand-sage hover:bg-brand-sage-dark text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 transition active:scale-95 duration-200 cursor-pointer shadow-xs"
              >
                <Plus className="w-4 h-4" />
                Schedule Session
              </button>
            </div>
          </form>

          {/* List of active planned slots */}
          <div className="flex-1 overflow-y-auto max-h-[280px] space-y-2 pr-1 custom-scrollbar">
            {filteredPlannerItems.length === 0 ? (
              <div className="h-full min-h-[140px] flex flex-col items-center justify-center border border-dashed border-brand-border rounded-2xl p-6 text-center bg-brand-cream/20">
                <Compass className="w-8 h-8 text-brand-muted-light mb-2" />
                <p className="text-xs text-brand-muted-light font-semibold">No scheduled study session blocks.</p>
                <p className="text-[10px] text-brand-muted font-mono mt-1 max-w-[280px] leading-relaxed">
                  Design items with specific times to craft a dedicated learning flow. Change day filter to construct a balanced routine!
                </p>
              </div>
            ) : (
              filteredPlannerItems.map((item) => {
                const priorityColors = {
                  High: "bg-rose-50 border-rose-100 text-rose-800",
                  Medium: "bg-amber-50 border-amber-100 text-amber-850",
                  Low: "bg-emerald-50 border-emerald-100 text-emerald-800",
                };

                return (
                  <div
                    key={item.id}
                    className={`flex items-start sm:items-center justify-between p-4 rounded-xl border transition duration-200 gap-4 ${
                      item.completed
                        ? "bg-brand-cream/50 border-brand-border opacity-50"
                        : "bg-white border-brand-border hover:border-brand-muted hover:shadow-xs"
                    }`}
                  >
                    <div className="flex items-start gap-3.5 flex-1 min-w-0">
                      <button
                        onClick={() => handleTogglePlannerItem(item.id)}
                        className="p-1 rounded-full text-brand-muted-light hover:text-brand-sage transition cursor-pointer mt-0.5 sm:mt-0 flex-shrink-0"
                      >
                        {item.completed ? (
                          <div className="w-5 h-5 rounded-full bg-brand-sage flex items-center justify-center text-white">
                            <Check className="w-3.5 h-3.5 stroke-[3]" />
                          </div>
                        ) : (
                          <div className="w-5 h-5 rounded-full border-2 border-brand-border hover:border-brand-sage bg-transparent" />
                        )}
                      </button>

                      <div className="flex-1 min-w-0 text-left">
                        <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2">
                          <span className="text-xs font-serif italic font-bold text-brand-charcoal truncate">
                            {item.subject}
                          </span>
                          <span className="text-[8px] font-mono text-brand-muted uppercase bg-brand-sand/50 border border-brand-border px-1.5 py-0.5 rounded w-max">
                            {item.dayOfWeek} • {item.timeSlot}
                          </span>
                          <span className={`text-[8px] font-mono font-bold uppercase px-1.5 py-0.5 rounded border w-max ${priorityColors[item.priority]}`}>
                            {item.priority}
                          </span>
                        </div>
                        <p className={`text-xs text-brand-muted mt-1 leading-normal truncate ${item.completed ? 'line-through' : ''}`}>
                          {item.focusGoal}
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() => handleDeletePlannerItem(item.id)}
                      className="p-2 text-brand-muted hover:text-rose-600 rounded-lg hover:bg-rose-50/40 transition cursor-pointer flex-shrink-0"
                      title="Delete entry"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                );
              })
            )}
          </div>

          {/* Footer completion ratio counter */}
          {filteredPlannerItems.length > 0 && (
            <div className="border-t border-brand-border pt-4 mt-4 flex items-center justify-between text-[11px] text-brand-muted font-mono font-bold">
              <span>Day View Focus Coverage: {filteredPlannerItems.filter(i => i.completed).length} of {filteredPlannerItems.length} Blocks completed</span>
              <div className="w-[100px] bg-brand-sand rounded-full h-1.5 overflow-hidden">
                <div
                  className="bg-brand-sage h-1.5 rounded-full transition-all duration-300"
                  style={{ width: `${(filteredPlannerItems.filter(i => i.completed).length / filteredPlannerItems.length) * 100}%` }}
                />
              </div>
            </div>
          )}
        </div>

      </div>

      {/* METACOGNITIVE STUDY REFLECTION JOURNAL SECTION */}
      <div className="bg-white border border-brand-border rounded-[32px] p-6 shadow-sm text-left relative overflow-hidden" id="study_reflection_journal">
        <div className="absolute top-0 right-0 w-36 h-36 bg-brand-sand/40 rounded-full blur-2xl pointer-events-none" />
        
        <div className="border-b border-brand-border pb-4 mb-6">
          <span className="text-[10px] uppercase tracking-widest text-[#8C887D] font-mono font-bold">Concept Consolidation</span>
          <h3 className="text-xl font-serif text-brand-charcoal flex items-center gap-2 mt-0.5">
            <Award className="w-5 h-5 text-amber-700" />
            Active Recall Journal & Mastery Log
          </h3>
          <p className="text-xs text-brand-muted italic mt-1 font-serif leading-relaxed">
            Consolidate your focus sessions! Explain challenging concepts in your own simplified terms (the Feynman Technique) and track intellectual confidence over time.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Form to log reflections */}
          <form onSubmit={handleAddJournal} className="lg:col-span-5 bg-brand-cream/40 border border-brand-border p-5 rounded-2xl space-y-4">
            <h4 className="text-xs font-serif italic text-brand-charcoal font-semibold flex items-center gap-1.5">
              <PenTool className="w-3.5 h-3.5 text-brand-sage" />
              Log Cognitive Synthesis Reflector
            </h4>

            <div className="space-y-1">
              <label className="text-[10px] font-mono uppercase tracking-wider text-brand-muted block">Subject & Topic Area</label>
              <input
                type="text"
                required
                placeholder="e.g. Cognitive Psychology - Spatial Coordinates"
                value={newJournalSubject}
                onChange={(e) => setNewJournalSubject(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-brand-border focus:border-brand-muted text-xs rounded-lg text-brand-charcoal focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] font-mono uppercase tracking-wider text-brand-muted block mb-1">Mastery Segment</label>
                <select
                  value={newJournalMastery}
                  onChange={(e) => setNewJournalMastery(e.target.value as any)}
                  className="w-full px-2 py-1.5 bg-white border border-brand-border text-[11px] rounded-lg text-brand-charcoal focus:outline-none"
                >
                  <option value="Novice">🌱 Novice (Introductory)</option>
                  <option value="Competent">📚 Competent (Proficient)</option>
                  <option value="Master">🔥 Master (Capable/Deep)</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] font-mono uppercase tracking-wider text-brand-muted block mb-1">Focus Fires (1-5)</label>
                <div className="flex items-center gap-1 mt-0.5">
                  {[1, 2, 3, 4, 5].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setNewJournalFires(num)}
                      className="p-0.5 rounded cursor-pointer hover:scale-110 transition duration-150"
                    >
                      <Flame 
                        className={`w-4 h-4 ${
                          num <= newJournalFires ? "text-amber-600 fill-amber-500" : "text-brand-stone"
                        }`} 
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between items-center text-[10px] uppercase font-mono tracking-wider text-brand-muted">
                <span>Memory Confidence</span>
                <span className="font-bold text-brand-sage">{newJournalConfidence}% Ready</span>
              </div>
              <input
                type="range"
                min="20"
                max="100"
                step="5"
                value={newJournalConfidence}
                onChange={(e) => setNewJournalConfidence(parseInt(e.target.value, 10))}
                className="w-full h-1 bg-brand-sand rounded-lg appearance-none cursor-pointer accent-brand-sage"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-mono uppercase tracking-wider text-brand-muted block">Key Insights / Simplified Explanation</label>
              <textarea
                required
                rows={3}
                placeholder="What did you learn? Simplify this concept in 1-2 powerful sentences to lock in short term memory loops..."
                value={newJournalInsights}
                onChange={(e) => setNewJournalInsights(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-brand-border focus:border-brand-muted text-xs rounded-lg text-brand-charcoal focus:outline-none leading-relaxed"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-brand-sage hover:bg-brand-sage-dark text-[#F9F7F2] rounded-xl text-xs font-bold transition block text-center cursor-pointer shadow-xs"
            >
              Log Reflection Output
            </button>
          </form>

          {/* List of Previous Reflection Logs */}
          <div className="lg:col-span-7 space-y-4">
            <h4 className="text-xs font-mono font-bold text-brand-muted uppercase tracking-wider flex items-center justify-between">
              <span>Historical Reflections ({journals.length})</span>
              <span className="text-[9px] font-mono lowercase italic font-normal text-brand-muted-light">Stored securely in Hearth local state</span>
            </h4>

            <div className="overflow-y-auto max-h-[380px] space-y-3 pr-1 custom-scrollbar">
              {journals.length === 0 ? (
                <div className="py-12 border border-dashed border-brand-border rounded-2xl flex flex-col items-center justify-center text-center bg-brand-cream/30">
                  <Award className="w-8 h-8 text-brand-stone mb-2" />
                  <p className="text-xs font-serif italic text-brand-muted">Your reflection vault is empty.</p>
                  <p className="text-[10px] text-brand-muted-light font-mono mt-1 max-w-xs">
                    Synthesizing complex modules in basic words creates superior neurological retention.
                  </p>
                </div>
              ) : (
                journals.map((journal) => {
                  const badgeColors = {
                    Novice: "bg-emerald-50 border-emerald-100 text-emerald-800",
                    Competent: "bg-amber-50 border-amber-100 text-amber-850",
                    Master: "bg-rose-50 border-rose-100 text-rose-800",
                  };

                  return (
                    <div 
                      key={journal.id}
                      className="bg-white border border-brand-border p-4 rounded-xl shadow-xs transition duration-200 hover:border-brand-muted relative group"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-brand-sand/70 pb-2 mb-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-xs font-bold font-serif text-brand-charcoal">
                            {journal.subject}
                          </span>
                          <span className={`text-[8px] font-mono font-bold uppercase px-1.5 py-0.2 rounded border ${badgeColors[journal.masteryLevel]}`}>
                            {journal.masteryLevel}
                          </span>
                        </div>
                        <span className="text-[8px] font-mono text-brand-muted-light">
                          {journal.date}
                        </span>
                      </div>

                      <p className="text-[11px] text-brand-muted leading-relaxed font-serif italic">
                        &ldquo;{journal.keyInsights}&rdquo;
                      </p>

                      <div className="flex items-center justify-between mt-3.5 pt-2 border-t border-brand-sand/50 text-[10px] text-brand-muted font-mono">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[9px] uppercase tracking-wider font-bold">Focus Fires:</span>
                          <div className="flex">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Flame 
                                key={i} 
                                className={`w-3 h-3 ${i < journal.focusRatingFires ? "text-amber-600 fill-amber-500" : "text-brand-stone"}`} 
                              />
                            ))}
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <span className="text-[9px] uppercase tracking-wider font-bold">
                            Confidence: <span className="text-brand-sage font-bold font-mono">{journal.retentionConfidencePercentage}%</span>
                          </span>

                          <button
                            onClick={() => handleDeleteJournal(journal.id)}
                            className="p-1 text-brand-muted hover:text-rose-600 rounded opacity-0 group-hover:opacity-100 transition cursor-pointer"
                            title="Delete entry"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
