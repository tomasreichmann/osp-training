export type Question = {
  id: string;
  text: string;
  options: string[];
  correctOption: number;
};

export type Module = {
  id: string;
  title: string;
  passage: string;
  questions: Question[];
};

export type FlatQuestion = Question & {
  moduleId: string;
  moduleTitle: string;
  passage: string;
};

export type Answer = {
  questionId: string;
  moduleId: string;
  selectedOption: number | null;
  skipped: boolean;
  isCorrect: boolean;
  score: number;
  timeSec: number;
  overtimeSec: number;
  words: number;
};

export type ModuleStat = {
  tries: number;
  totalScore: number;
  scores: number[];
  lastCompletedAt: string;
};

export type ModuleStats = Record<string, ModuleStat>;
