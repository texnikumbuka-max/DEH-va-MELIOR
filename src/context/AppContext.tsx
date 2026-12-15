import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  GameKind,
  Language,
  StudentProgressState,
  ThemeMode,
  TopicProgress,
} from '../types/curriculum';
import { TOPICS_DATA } from '../data/topics';

const STORAGE_LANG_KEY = 'agrosuv_lang_v1';
const STORAGE_THEME_KEY = 'agrosuv_theme_v1';
const STORAGE_PROJECTOR_KEY = 'agrosuv_projector_v1';
const STORAGE_PROGRESS_KEY = 'agrosuv_progress_v1';

const createEmptyProgress = (): StudentProgressState => {
  const topics: Record<number, TopicProgress> = {};
  for (const t of TOPICS_DATA) {
    topics[t.id] = {
      lessonDone: false,
      practiceDone: false,
      gameCompleted: false,
      gameBestScore: 0,
      quizCompleted: false,
      quizBestScore: 0,
      xpEarned: 0,
      stars: 0,
    };
  }
  return {
    totalXP: 0,
    topics,
    unlockedBadges: [],
    arenaHighScores: {
      moisture_balance: 0,
      seed_lab: 0,
      field_quest: 0,
      term_duet: 0,
    },
  };
};

function computeStars(tp: TopicProgress): number {
  let stars = 0;
  if (tp.lessonDone) stars += 1;
  if (tp.practiceDone || tp.gameCompleted) stars += 1;
  if (tp.quizCompleted && tp.quizBestScore >= 2) stars += 1;
  return Math.min(3, stars);
}

function computeBadges(state: StudentProgressState): string[] {
  const badges: string[] = [];
  const completedCount = Object.values(state.topics).filter((t) => t.stars >= 2).length;
  const fullThreeStars = Object.values(state.topics).filter((t) => t.stars === 3).length;

  if (state.totalXP >= 100) badges.push('first_sprout');
  if (completedCount >= 3) badges.push('water_steward');
  if (state.arenaHighScores.moisture_balance >= 80 || state.arenaHighScores.seed_lab >= 80) {
    badges.push('lab_master');
  }
  if (fullThreeStars >= 5) badges.push('field_agronomist');
  if (completedCount === TOPICS_DATA.length) badges.push('irrigation_champion');
  return badges;
}

function recalculateState(raw: StudentProgressState): StudentProgressState {
  let totalXP = 0;
  const updatedTopics: Record<number, TopicProgress> = {};

  for (const t of TOPICS_DATA) {
    const prev = raw.topics[t.id] ?? {
      lessonDone: false,
      practiceDone: false,
      gameCompleted: false,
      gameBestScore: 0,
      quizCompleted: false,
      quizBestScore: 0,
      xpEarned: 0,
      stars: 0,
    };

    const xpEarned =
      (prev.lessonDone ? 40 : 0) +
      (prev.practiceDone ? 60 : 0) +
      (prev.gameCompleted ? 80 : 0) +
      (prev.quizCompleted ? prev.quizBestScore * 30 : 0);

    const stars = computeStars(prev);
    updatedTopics[t.id] = {
      ...prev,
      xpEarned,
      stars,
    };
    totalXP += xpEarned;
  }

  const nextState: StudentProgressState = {
    ...raw,
    totalXP,
    topics: updatedTopics,
  };
  nextState.unlockedBadges = computeBadges(nextState);
  return nextState;
}

export function triggerCelebrationConfetti() {
  if (typeof window === 'undefined') return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) return;

  try {
    confetti({
      particleCount: 55,
      spread: 65,
      origin: { y: 0.72 },
      colors: ['#0F5C4D', '#0369A1', '#D97706', '#10B981'],
      disableForReducedMotion: true,
    });
  } catch {
    // Ignore confetti error in headless environments
  }
}

interface AppContextValue {
  lang: Language;
  setLang: (l: Language) => void;
  theme: ThemeMode;
  toggleTheme: () => void;
  projectorMode: boolean;
  toggleProjectorMode: () => void;
  progress: StudentProgressState;
  totalStars: number;
  completedTopicsCount: number;
  markLessonDone: (topicId: number) => void;
  markPracticeDone: (topicId: number) => void;
  recordTopicGame: (topicId: number, gameKind: GameKind, score: number) => void;
  recordArenaGame: (gameKind: GameKind, score: number) => void;
  recordQuizResult: (topicId: number, correctCount: number) => void;
  loadDemoProgress: () => void;
  resetAllProgress: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_LANG_KEY);
      if (saved === 'uz' || saved === 'ru' || saved === 'en') return saved;
    } catch {
      // ignore
    }
    return 'uz';
  });

  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_THEME_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch {
      // ignore
    }
    return 'light';
  });

  const [projectorMode, setProjectorMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_PROJECTOR_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const [progress, setProgress] = useState<StudentProgressState>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_PROGRESS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as StudentProgressState;
        return recalculateState(parsed);
      }
    } catch {
      // ignore
    }
    return createEmptyProgress();
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_LANG_KEY, lang);
      document.documentElement.lang = lang;
    } catch {
      // ignore
    }
  }, [lang]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(STORAGE_THEME_KEY, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    const root = document.documentElement;
    if (projectorMode) {
      root.classList.add('projector-mode');
    } else {
      root.classList.remove('projector-mode');
    }
    try {
      localStorage.setItem(STORAGE_PROJECTOR_KEY, String(projectorMode));
    } catch {
      // ignore
    }
  }, [projectorMode]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PROGRESS_KEY, JSON.stringify(progress));
    } catch {
      // ignore
    }
  }, [progress]);

  const setLang = (next: Language) => setLangState(next);
  const toggleTheme = () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  const toggleProjectorMode = () => setProjectorMode((prev) => !prev);

  const markLessonDone = (topicId: number) => {
    setProgress((prev) => {
      const current = prev.topics[topicId];
      if (!current || current.lessonDone) return prev;
      const next = recalculateState({
        ...prev,
        topics: {
          ...prev.topics,
          [topicId]: { ...current, lessonDone: true, lastVisitedAt: new Date().toISOString() },
        },
      });
      return next;
    });
  };

  const markPracticeDone = (topicId: number) => {
    setProgress((prev) => {
      const current = prev.topics[topicId];
      if (!current) return prev;
      if (!current.practiceDone) triggerCelebrationConfetti();
      return recalculateState({
        ...prev,
        topics: {
          ...prev.topics,
          [topicId]: { ...current, practiceDone: true, lastVisitedAt: new Date().toISOString() },
        },
      });
    });
  };

  const recordTopicGame = (topicId: number, gameKind: GameKind, score: number) => {
    setProgress((prev) => {
      const current = prev.topics[topicId];
      if (!current) return prev;
      if (!current.gameCompleted) triggerCelebrationConfetti();
      return recalculateState({
        ...prev,
        arenaHighScores: {
          ...prev.arenaHighScores,
          [gameKind]: Math.max(prev.arenaHighScores[gameKind] || 0, score),
        },
        topics: {
          ...prev.topics,
          [topicId]: {
            ...current,
            gameCompleted: true,
            gameBestScore: Math.max(current.gameBestScore, score),
            lastVisitedAt: new Date().toISOString(),
          },
        },
      });
    });
  };

  const recordArenaGame = (gameKind: GameKind, score: number) => {
    setProgress((prev) => {
      const prevHigh = prev.arenaHighScores[gameKind] || 0;
      if (score >= 80 && score > prevHigh) {
        triggerCelebrationConfetti();
      }
      return {
        ...prev,
        arenaHighScores: {
          ...prev.arenaHighScores,
          [gameKind]: Math.max(prevHigh, score),
        },
      };
    });
  };

  const recordQuizResult = (topicId: number, correctCount: number) => {
    setProgress((prev) => {
      const current = prev.topics[topicId];
      if (!current) return prev;
      if (correctCount >= 2) triggerCelebrationConfetti();
      return recalculateState({
        ...prev,
        topics: {
          ...prev.topics,
          [topicId]: {
            ...current,
            quizCompleted: true,
            quizBestScore: Math.max(current.quizBestScore, correctCount),
            lastVisitedAt: new Date().toISOString(),
          },
        },
      });
    });
  };

  const loadDemoProgress = () => {
    const base = createEmptyProgress();
    base.topics[1] = {
      lessonDone: true,
      practiceDone: true,
      gameCompleted: true,
      gameBestScore: 95,
      quizCompleted: true,
      quizBestScore: 3,
      xpEarned: 0,
      stars: 0,
    };
    base.topics[2] = {
      lessonDone: true,
      practiceDone: true,
      gameCompleted: true,
      gameBestScore: 90,
      quizCompleted: true,
      quizBestScore: 3,
      xpEarned: 0,
      stars: 0,
    };
    base.topics[5] = {
      lessonDone: true,
      practiceDone: true,
      gameCompleted: false,
      gameBestScore: 0,
      quizCompleted: true,
      quizBestScore: 2,
      xpEarned: 0,
      stars: 0,
    };
    base.topics[8] = {
      lessonDone: true,
      practiceDone: false,
      gameCompleted: false,
      gameBestScore: 0,
      quizCompleted: false,
      quizBestScore: 0,
      xpEarned: 0,
      stars: 0,
    };
    base.arenaHighScores = {
      moisture_balance: 92,
      seed_lab: 88,
      field_quest: 95,
      term_duet: 100,
    };
    setProgress(recalculateState(base));
    triggerCelebrationConfetti();
  };

  const resetAllProgress = () => {
    setProgress(createEmptyProgress());
  };

  const totalStars = useMemo(
    () => Object.values(progress.topics).reduce((sum, t) => sum + t.stars, 0),
    [progress]
  );

  const completedTopicsCount = useMemo(
    () => Object.values(progress.topics).filter((t) => t.stars >= 2).length,
    [progress]
  );

  return (
    <AppContext.Provider
      value={{
        lang,
        setLang,
        theme,
        toggleTheme,
        projectorMode,
        toggleProjectorMode,
        progress,
        totalStars,
        completedTopicsCount,
        markLessonDone,
        markPracticeDone,
        recordTopicGame,
        recordArenaGame,
        recordQuizResult,
        loadDemoProgress,
        resetAllProgress,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
