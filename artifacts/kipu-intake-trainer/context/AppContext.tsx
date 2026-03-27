import AsyncStorage from "@react-native-async-storage/async-storage";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

const STORAGE_KEYS = {
  CHECKLIST_PROGRESS: "checklist_progress",
  QUIZ_SCORES: "quiz_scores",
  BOOKMARKS: "bookmarks",
  QUIZ_HISTORY: "quiz_history",
};

type ChecklistProgress = {
  [checklistId: string]: {
    [itemId: string]: boolean;
  };
};

type QuizScore = {
  date: string;
  score: number;
  total: number;
  percentage: number;
};

type AppContextType = {
  checklistProgress: ChecklistProgress;
  toggleChecklistItem: (checklistId: string, itemId: string) => void;
  resetChecklist: (checklistId: string) => void;
  getChecklistCompletion: (checklistId: string, totalItems: number) => number;
  bookmarkedTerms: string[];
  toggleBookmark: (termId: string) => void;
  isBookmarked: (termId: string) => boolean;
  quizHistory: QuizScore[];
  addQuizScore: (score: number, total: number) => void;
  getBestScore: () => QuizScore | null;
};

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [checklistProgress, setChecklistProgress] =
    useState<ChecklistProgress>({});
  const [bookmarkedTerms, setBookmarkedTerms] = useState<string[]>([]);
  const [quizHistory, setQuizHistory] = useState<QuizScore[]>([]);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [progressData, bookmarksData, historyData] = await Promise.all([
          AsyncStorage.getItem(STORAGE_KEYS.CHECKLIST_PROGRESS),
          AsyncStorage.getItem(STORAGE_KEYS.BOOKMARKS),
          AsyncStorage.getItem(STORAGE_KEYS.QUIZ_HISTORY),
        ]);
        if (progressData) setChecklistProgress(JSON.parse(progressData));
        if (bookmarksData) setBookmarkedTerms(JSON.parse(bookmarksData));
        if (historyData) setQuizHistory(JSON.parse(historyData));
      } catch (e) {
        console.error("Failed to load app data", e);
      }
    };
    loadData();
  }, []);

  const toggleChecklistItem = useCallback(
    async (checklistId: string, itemId: string) => {
      setChecklistProgress((prev) => {
        const updated = {
          ...prev,
          [checklistId]: {
            ...(prev[checklistId] || {}),
            [itemId]: !prev[checklistId]?.[itemId],
          },
        };
        AsyncStorage.setItem(
          STORAGE_KEYS.CHECKLIST_PROGRESS,
          JSON.stringify(updated)
        );
        return updated;
      });
    },
    []
  );

  const resetChecklist = useCallback(async (checklistId: string) => {
    setChecklistProgress((prev) => {
      const updated = { ...prev, [checklistId]: {} };
      AsyncStorage.setItem(
        STORAGE_KEYS.CHECKLIST_PROGRESS,
        JSON.stringify(updated)
      );
      return updated;
    });
  }, []);

  const getChecklistCompletion = useCallback(
    (checklistId: string, totalItems: number): number => {
      const items = checklistProgress[checklistId] || {};
      const completed = Object.values(items).filter(Boolean).length;
      return totalItems > 0 ? (completed / totalItems) * 100 : 0;
    },
    [checklistProgress]
  );

  const toggleBookmark = useCallback(async (termId: string) => {
    setBookmarkedTerms((prev) => {
      const updated = prev.includes(termId)
        ? prev.filter((id) => id !== termId)
        : [...prev, termId];
      AsyncStorage.setItem(STORAGE_KEYS.BOOKMARKS, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const isBookmarked = useCallback(
    (termId: string): boolean => {
      return bookmarkedTerms.includes(termId);
    },
    [bookmarkedTerms]
  );

  const addQuizScore = useCallback(async (score: number, total: number) => {
    const entry: QuizScore = {
      date: new Date().toISOString(),
      score,
      total,
      percentage: Math.round((score / total) * 100),
    };
    setQuizHistory((prev) => {
      const updated = [entry, ...prev].slice(0, 20);
      AsyncStorage.setItem(STORAGE_KEYS.QUIZ_HISTORY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const getBestScore = useCallback((): QuizScore | null => {
    if (quizHistory.length === 0) return null;
    return quizHistory.reduce((best, current) =>
      current.percentage > best.percentage ? current : best
    );
  }, [quizHistory]);

  return (
    <AppContext.Provider
      value={{
        checklistProgress,
        toggleChecklistItem,
        resetChecklist,
        getChecklistCompletion,
        bookmarkedTerms,
        toggleBookmark,
        isBookmarked,
        quizHistory,
        addQuizScore,
        getBestScore,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext(): AppContextType {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useAppContext must be used within AppProvider");
  return ctx;
}
