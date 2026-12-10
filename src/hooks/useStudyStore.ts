import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  QuickCheckQuestion,
  QuizAttempt,
  StudyRepository,
  StudyState,
  SubjectFilter,
  ThemeMode,
} from '../types/curriculum';
import { defaultStudyRepository } from '../utils/studyRepository';
import { computeScoreSummary, gradeCuetOption, ScoreSummary } from '../utils/scoring';
import { LEARNING_UNITS } from '../data/seedCurriculum';

interface StudyContextValue {
  state: StudyState;
  scoreSummary: ScoreSummary;
  toggleTheme: () => void;
  setTheme: (theme: ThemeMode) => void;
  setSubjectFilter: (filter: SubjectFilter) => void;
  toggleSidebarCollapsed: () => void;
  markUnitCompleted: (unitId: string) => void;
  toggleUnitBookmark: (unitId: string) => void;
  toggleQuestionBookmark: (questionId: string) => void;
  recordQuickCheckAttempt: (question: QuickCheckQuestion, selectedIndex: number) => QuizAttempt;
  recordPracticeAttempt: (question: QuickCheckQuestion, selectedIndex: number) => QuizAttempt;
  resolveRevisionQuestion: (questionId: string) => void;
  saveLessonNote: (slug: string, note: string) => void;
  setLastViewedUnitSlug: (slug: string) => void;
  resetQuickCheck: (questionId: string) => void;
}

const StudyContext = createContext<StudyContextValue | null>(null);

interface StudyProviderProps {
  children: React.ReactNode;
  repository?: StudyRepository;
}

export const StudyProvider: React.FC<StudyProviderProps> = ({
  children,
  repository = defaultStudyRepository,
}) => {
  const [state, setState] = useState<StudyState>(() => repository.load());

  // Sync theme class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (state.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [state.theme]);

  // Persist to repository whenever state changes
  useEffect(() => {
    repository.save(state);
  }, [state, repository]);

  const toggleTheme = useCallback(() => {
    setState((prev) => ({
      ...prev,
      theme: prev.theme === 'dark' ? 'light' : 'dark',
    }));
  }, []);

  const setTheme = useCallback((theme: ThemeMode) => {
    setState((prev) => ({ ...prev, theme }));
  }, []);

  const setSubjectFilter = useCallback((activeSubjectFilter: SubjectFilter) => {
    setState((prev) => ({ ...prev, activeSubjectFilter }));
  }, []);

  const toggleSidebarCollapsed = useCallback(() => {
    setState((prev) => ({ ...prev, sidebarCollapsed: !prev.sidebarCollapsed }));
  }, []);

  const markUnitCompleted = useCallback((unitId: string) => {
    setState((prev) => {
      if (prev.completedUnitIds.includes(unitId)) return prev;
      return {
        ...prev,
        completedUnitIds: [...prev.completedUnitIds, unitId],
      };
    });
  }, []);

  const toggleUnitBookmark = useCallback((unitId: string) => {
    setState((prev) => {
      const exists = prev.bookmarkedUnitIds.includes(unitId);
      return {
        ...prev,
        bookmarkedUnitIds: exists
          ? prev.bookmarkedUnitIds.filter((id) => id !== unitId)
          : [...prev.bookmarkedUnitIds, unitId],
      };
    });
  }, []);

  const toggleQuestionBookmark = useCallback((questionId: string) => {
    setState((prev) => {
      const exists = prev.bookmarkedQuestionIds.includes(questionId);
      return {
        ...prev,
        bookmarkedQuestionIds: exists
          ? prev.bookmarkedQuestionIds.filter((id) => id !== questionId)
          : [...prev.bookmarkedQuestionIds, questionId],
      };
    });
  }, []);

  const recordQuickCheckAttempt = useCallback(
    (question: QuickCheckQuestion, selectedIndex: number): QuizAttempt => {
      const { isCorrect, marksDelta } = gradeCuetOption(selectedIndex, question.correctIndex);
      const attempt: QuizAttempt = {
        questionId: question.id,
        selectedIndex,
        isCorrect,
        marksDelta,
        timestamp: Date.now(),
      };

      setState((prev) => {
        const nextWrong = new Set(prev.wrongQuestionIds);
        if (!isCorrect) {
          nextWrong.add(question.id);
        }

        const nextCompleted = new Set(prev.completedUnitIds);
        const matchingUnit = LEARNING_UNITS.find((u) => u.slug === question.unitSlug);
        if (matchingUnit) {
          nextCompleted.add(matchingUnit.id);
        }

        return {
          ...prev,
          quickCheckAttempts: {
            ...prev.quickCheckAttempts,
            [question.id]: attempt,
          },
          wrongQuestionIds: Array.from(nextWrong),
          completedUnitIds: Array.from(nextCompleted),
        };
      });

      return attempt;
    },
    []
  );

  const recordPracticeAttempt = useCallback(
    (question: QuickCheckQuestion, selectedIndex: number): QuizAttempt => {
      const { isCorrect, marksDelta } = gradeCuetOption(selectedIndex, question.correctIndex);
      const attempt: QuizAttempt = {
        questionId: question.id,
        selectedIndex,
        isCorrect,
        marksDelta,
        timestamp: Date.now(),
      };

      setState((prev) => {
        const nextWrong = new Set(prev.wrongQuestionIds);
        if (!isCorrect) {
          nextWrong.add(question.id);
        }
        return {
          ...prev,
          practiceAttempts: {
            ...prev.practiceAttempts,
            [question.id]: attempt,
          },
          wrongQuestionIds: Array.from(nextWrong),
        };
      });

      return attempt;
    },
    []
  );

  const resolveRevisionQuestion = useCallback((questionId: string) => {
    setState((prev) => {
      const nextQuickChecks = { ...prev.quickCheckAttempts };
      if (nextQuickChecks[questionId] && !nextQuickChecks[questionId].isCorrect) {
        const matchedUnit = LEARNING_UNITS.find((u) => u.quickCheck.id === questionId);
        nextQuickChecks[questionId] = {
          ...nextQuickChecks[questionId],
          selectedIndex: matchedUnit?.quickCheck.correctIndex ?? nextQuickChecks[questionId].selectedIndex,
          isCorrect: true,
          marksDelta: 5,
          timestamp: Date.now(),
        };
      }

      return {
        ...prev,
        quickCheckAttempts: nextQuickChecks,
        wrongQuestionIds: prev.wrongQuestionIds.filter((id) => id !== questionId),
        resolvedRevisionIds: prev.resolvedRevisionIds.includes(questionId)
          ? prev.resolvedRevisionIds
          : [...prev.resolvedRevisionIds, questionId],
      };
    });
  }, []);

  const saveLessonNote = useCallback((slug: string, note: string) => {
    setState((prev) => ({
      ...prev,
      lessonNotes: {
        ...prev.lessonNotes,
        [slug]: note,
      },
    }));
  }, []);

  const setLastViewedUnitSlug = useCallback((lastViewedUnitSlug: string) => {
    setState((prev) =>
      prev.lastViewedUnitSlug === lastViewedUnitSlug ? prev : { ...prev, lastViewedUnitSlug }
    );
  }, []);

  const resetQuickCheck = useCallback((questionId: string) => {
    setState((prev) => {
      const next = { ...prev.quickCheckAttempts };
      delete next[questionId];
      return {
        ...prev,
        quickCheckAttempts: next,
      };
    });
  }, []);

  const scoreSummary = useMemo(() => {
    // Merge unique question attempts (preferring latest attempt if answered in both feed & practice)
    const combined = new Map<string, QuizAttempt>();
    for (const attempt of Object.values(state.quickCheckAttempts)) {
      combined.set(attempt.questionId, attempt);
    }
    for (const attempt of Object.values(state.practiceAttempts)) {
      const existing = combined.get(attempt.questionId);
      if (!existing || attempt.timestamp >= existing.timestamp) {
        combined.set(attempt.questionId, attempt);
      }
    }
    return computeScoreSummary(Array.from(combined.values()));
  }, [state.quickCheckAttempts, state.practiceAttempts]);

  const value = useMemo<StudyContextValue>(
    () => ({
      state,
      scoreSummary,
      toggleTheme,
      setTheme,
      setSubjectFilter,
      toggleSidebarCollapsed,
      markUnitCompleted,
      toggleUnitBookmark,
      toggleQuestionBookmark,
      recordQuickCheckAttempt,
      recordPracticeAttempt,
      resolveRevisionQuestion,
      saveLessonNote,
      setLastViewedUnitSlug,
      resetQuickCheck,
    }),
    [
      state,
      scoreSummary,
      toggleTheme,
      setTheme,
      setSubjectFilter,
      toggleSidebarCollapsed,
      markUnitCompleted,
      toggleUnitBookmark,
      toggleQuestionBookmark,
      recordQuickCheckAttempt,
      recordPracticeAttempt,
      resolveRevisionQuestion,
      saveLessonNote,
      setLastViewedUnitSlug,
      resetQuickCheck,
    ]
  );

  return React.createElement(StudyContext.Provider, { value }, children);
};

export function useStudyStore(): StudyContextValue {
  const ctx = useContext(StudyContext);
  if (!ctx) {
    throw new Error('useStudyStore must be used inside a StudyProvider');
  }
  return ctx;
}
