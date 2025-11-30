export enum Difficulty {
  INFO = 'Info',
  EASY = 'Easy',
  MEDIUM = 'Medium',
  HARD = 'Hard',
  INSANE = 'Insane'
}

export type Role = 'student' | 'admin';

export interface User {
  id: string;
  username: string;
  role: Role;
  rank: string;
  level: number;
  exp: number;
}

export interface Room {
  id: string;
  title: string;
  description: string;
  difficulty: Difficulty;
  tags: string[];
  userCount: number;
  imageUrl?: string;
  progress: number;
  tasks: Task[];
  created?: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  questions: Question[];
}

export interface Question {
  id: string;
  text: string;
  hint?: string;
  answer: string;
  isCorrect?: boolean;
  hasAnswered?: boolean;
}

export interface ChatMessage {
  role: 'user' | 'model' | 'system';
  text: string;
  timestamp: number;
}
