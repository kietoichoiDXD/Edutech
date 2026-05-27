export type ScreenType =
  | 'landing'
  | 'auth'
  | 'dashboard'
  | 'video'
  | 'pdf'
  | 'library'
  | 'vocabulary'
  | 'quiz'
  | 'calendar'
  | 'flashcards'
  | 'analytics';

export interface DocumentItem {
  id: string;
  title: string;
  subject: string;
  pages: number;
  uploadedAt: string;
  size: string;
  tags: string[];
  thumbnailColor: string;
  summary?: string;
  notes?: string[];
}

export interface VocabTerm {
  id: string;
  term: string;
  definition: string;
  pronunciation?: string;
  context: string;
  subject: string;
  mastery: number; // 1-5 level
  lastReviewed?: string;
  sourceDoc?: string;
}

export interface FlashcardItem {
  id: string;
  front: string;
  back: string;
  subject: string;
  difficulty: 'easy' | 'medium' | 'hard';
  intervalHours?: number;
  sourceDoc?: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  rationale: string;
  hint: string;
}

export interface QuizSessionState {
  subject: string;
  questions: QuizQuestion[];
  currentIndex: number;
  selectedAnswers: { [key: number]: number };
  completed: boolean;
  score: number;
  timeRemaining: number;
}

export interface StudyTask {
  id: string;
  title: string;
  durationMinutes: number;
  completed: boolean;
  timeSlot: string;
  category: 'video' | 'reading' | 'quiz' | 'review';
}

export interface DailySchedule {
  dayName: string;
  dateStr: string;
  focusTopic: string;
  tasks: StudyTask[];
}
