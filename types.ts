export enum ModelType {
  GPT = 'GPT-5.1',
  GEMINI = 'Gemini 3.0 Pro'
}

export enum StrategyCategory {
  PASTORAL = '목회기획',
  SERMON = '설교기획',
  SPECIAL = '항존직/장례',
  FINANCE = '예산/결산',
  EDUCATION = '교육/봉사'
}

export interface ComparisonPoint {
  feature: string;
  gpt: string;
  gemini: string;
  icon: string;
}

export interface StrategyItem {
  id: number;
  category: StrategyCategory;
  title: string;
  description: string;
  promptCode?: string;
  tags: string[];
  modelFocus?: 'Thinking' | 'Instant' | 'RAG' | 'Any';
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface ReferenceLink {
  title: string;
  description: string;
  url: string;
}