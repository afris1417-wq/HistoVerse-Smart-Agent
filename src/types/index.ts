export interface HistoryModule {
  id: number;
  bab: string;
  title: string;
  subtitle: string;
  icon: string;
  readTime: string;
  summary: string;
  content: {
    heading: string;
    paragraphs: string[];
    highlightQuote?: string;
  }[];
  chronology: {
    time: string;
    event: string;
  }[];
  keyFigures: {
    name: string;
    role: string;
    imageDesc?: string;
  }[];
  historicalFacts: string[];
  criticalQuestions: string[];
}

export interface TimelineEvent {
  id: string;
  date: string;
  time?: string;
  title: string;
  location: string;
  description: string;
  historicalContext: string;
  impact: string;
  figures: string[];
  category: 'militer' | 'diplomasi' | 'peristiwa-kunci' | 'puncak';
}

export interface HistoricalFigure {
  id: string;
  name: string;
  title: string;
  role: string;
  contribution: string;
  quote: string;
  category: 'proklamator' | 'pemuda' | 'tua' | 'pendukung';
  icon: string;
}

export type QuestionType = 'multiple-choice' | 'true-false';
export type QuestionDifficulty = 'mudah' | 'sedang' | 'sulit';

export interface QuizQuestion {
  id: string;
  babId: number;
  type: QuestionType;
  difficulty: QuestionDifficulty;
  question: string;
  options: {
    key: string;
    text: string;
  }[];
  correctAnswer: string;
  explanation: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  suggestedFollowUp?: string[];
}

export interface ReflectionData {
  studentName: string;
  studentClass: string;
  keyLearning: string;
  importance: string;
  struggleValues: string;
  modernApplication: string;
  aiFeedback?: string;
  submittedAt?: string;
}

export interface UserProgress {
  completedBabIds: number[];
  quizScores: {
    date: string;
    score: number;
    total: number;
    difficulty: string;
  }[];
  reflectionCompleted: boolean;
  reflectionData?: ReflectionData;
  chatCount: number;
}
