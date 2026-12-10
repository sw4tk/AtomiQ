import { StudyRepository, StudyState } from '../types/curriculum';
import { LEARNING_UNITS } from '../data/seedCurriculum';

const STORAGE_KEY = 'atomiq_study_state_v1';

export function createDefaultStudyState(): StudyState {
  return {
    completedUnitIds: [],
    bookmarkedUnitIds: [],
    bookmarkedQuestionIds: [],
    quickCheckAttempts: {},
    practiceAttempts: {},
    wrongQuestionIds: [],
    resolvedRevisionIds: [],
    lessonNotes: {},
    lastViewedUnitSlug: LEARNING_UNITS[0]?.slug ?? 'coulombs-law-vector-form',
    theme: 'dark',
    activeSubjectFilter: 'all',
    sidebarCollapsed: false,
  };
}

/**
 * LocalStorage implementation of StudyRepository.
 * Swap this single class with a SupabaseStudyRepository later without modifying any UI component.
 */
export class LocalStorageStudyRepository implements StudyRepository {
  private readonly key: string;

  constructor(key = STORAGE_KEY) {
    this.key = key;
  }

  load(): StudyState {
    const fallback = createDefaultStudyState();
    if (typeof window === 'undefined' || !window.localStorage) {
      return fallback;
    }

    try {
      const raw = window.localStorage.getItem(this.key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw) as Partial<StudyState>;
      return {
        ...fallback,
        ...parsed,
        completedUnitIds: Array.isArray(parsed.completedUnitIds)
          ? parsed.completedUnitIds
          : fallback.completedUnitIds,
        bookmarkedUnitIds: Array.isArray(parsed.bookmarkedUnitIds)
          ? parsed.bookmarkedUnitIds
          : fallback.bookmarkedUnitIds,
        bookmarkedQuestionIds: Array.isArray(parsed.bookmarkedQuestionIds)
          ? parsed.bookmarkedQuestionIds
          : fallback.bookmarkedQuestionIds,
        wrongQuestionIds: Array.isArray(parsed.wrongQuestionIds)
          ? parsed.wrongQuestionIds
          : fallback.wrongQuestionIds,
        resolvedRevisionIds: Array.isArray(parsed.resolvedRevisionIds)
          ? parsed.resolvedRevisionIds
          : fallback.resolvedRevisionIds,
        quickCheckAttempts:
          parsed.quickCheckAttempts && typeof parsed.quickCheckAttempts === 'object'
            ? parsed.quickCheckAttempts
            : fallback.quickCheckAttempts,
        practiceAttempts:
          parsed.practiceAttempts && typeof parsed.practiceAttempts === 'object'
            ? parsed.practiceAttempts
            : fallback.practiceAttempts,
        lessonNotes:
          parsed.lessonNotes && typeof parsed.lessonNotes === 'object'
            ? parsed.lessonNotes
            : fallback.lessonNotes,
        theme: parsed.theme === 'light' ? 'light' : 'dark',
        activeSubjectFilter:
          parsed.activeSubjectFilter === 'physics' ||
          parsed.activeSubjectFilter === 'mathematics'
            ? parsed.activeSubjectFilter
            : 'all',
      };
    } catch {
      return fallback;
    }
  }

  save(state: StudyState): void {
    if (typeof window === 'undefined' || !window.localStorage) return;
    try {
      window.localStorage.setItem(this.key, JSON.stringify(state));
    } catch {
      // Ignore quota errors in restricted browsing modes
    }
  }

  clear(): void {
    if (typeof window === 'undefined' || !window.localStorage) return;
    try {
      window.localStorage.removeItem(this.key);
    } catch {
      // Ignore storage errors
    }
  }
}

export const defaultStudyRepository: StudyRepository = new LocalStorageStudyRepository();
