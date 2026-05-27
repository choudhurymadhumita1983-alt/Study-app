export interface StudyTask {
  id: string;
  title: string;
  durationMinutes: number;
  completed: boolean;
  createdAt: number;
}

export interface Flashcard {
  id: string;
  front: string;
  back: string;
  mastered?: boolean;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  userAnswerIndex?: number;
}

export interface ExplanationResponse {
  summary: string;
  keyPoints: string[];
  analogy: string;
  realWorldApp: string;
}

export interface PlannerItem {
  id: string;
  dayOfWeek: string; // Monday, Tuesday, etc.
  timeSlot: string; // e.g., '09:00 AM'
  subject: string;
  focusGoal: string;
  priority: "High" | "Medium" | "Low";
  completed: boolean;
}

export interface RoutineItem {
  id: string;
  title: string;
  description: string;
  durationMinutes: number;
  completedToday: boolean; // simple daily toggle for Hearth Studio focus
}

export interface StudyJournalEntry {
  id: string;
  subject: string;
  date: string;
  keyInsights: string; // Feynman-style explanation summary
  masteryLevel: "Novice" | "Competent" | "Master";
  focusRatingFires: number; // 1 to 5 fires
  retentionConfidencePercentage: number; // 0 to 100
}
