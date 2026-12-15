export type Language = 'uz' | 'ru' | 'en';

export type ThemeMode = 'light' | 'dark';

export interface LocalizedText {
  uz: string;
  ru: string;
  en: string;
}

export type TopicModuleGroup = 'foundations' | 'soil_water' | 'tillage_sowing';

export type GameKind = 'moisture_balance' | 'seed_lab' | 'field_quest' | 'term_duet';

export interface TopicLessonBlock {
  heading: LocalizedText;
  summary: LocalizedText;
  keyFormula?: string;
  fieldNorm: LocalizedText;
}

export interface TopicPracticeTask {
  title: LocalizedText;
  scenario: LocalizedText;
  prompt: LocalizedText;
  unit: string;
  targetValue: number;
  tolerance: number;
  hint: LocalizedText;
  formulaLabel: string;
  min: number;
  max: number;
  step: number;
  defaultVal: number;
}

export interface TopicQuizQuestion {
  id: string;
  question: LocalizedText;
  options: LocalizedText[];
  correctIndex: number;
  explanation: LocalizedText;
}

export interface TopicData {
  id: number;
  slug: string;
  moduleGroup: TopicModuleGroup;
  durationMinutes: number;
  maxXP: number;
  title: LocalizedText;
  shortTitle: LocalizedText;
  workplaceRole: LocalizedText;
  fieldLocation: LocalizedText;
  realSituation: LocalizedText;
  objective: LocalizedText;
  lessonBlocks: TopicLessonBlock[];
  practiceTask: TopicPracticeTask;
  recommendedGame: GameKind;
  gameObjective: LocalizedText;
  quiz: TopicQuizQuestion[];
}

export interface TopicProgress {
  lessonDone: boolean;
  practiceDone: boolean;
  gameCompleted: boolean;
  gameBestScore: number;
  quizCompleted: boolean;
  quizBestScore: number;
  xpEarned: number;
  stars: number; // 0 to 3
  lastVisitedAt?: string;
}

export interface StudentProgressState {
  totalXP: number;
  topics: Record<number, TopicProgress>;
  unlockedBadges: string[];
  arenaHighScores: Record<GameKind, number>;
}
