import {
  LearningUnit,
  QuickCheckQuestion,
  QuizAttempt,
  StudyState,
  SubjectFilter,
} from '../types/curriculum';

export const CUET_CORRECT_MARKS = 5;
export const CUET_INCORRECT_MARKS = -1;

export function gradeCuetOption(selectedIndex: number, correctIndex: number): {
  isCorrect: boolean;
  marksDelta: number;
} {
  const isCorrect = selectedIndex === correctIndex;
  return {
    isCorrect,
    marksDelta: isCorrect ? CUET_CORRECT_MARKS : CUET_INCORRECT_MARKS,
  };
}

export interface ScoreSummary {
  attemptedCount: number;
  correctCount: number;
  incorrectCount: number;
  netMarks: number;
  maxPossibleMarks: number;
  accuracyPercent: number;
}

export function computeScoreSummary(attempts: QuizAttempt[]): ScoreSummary {
  const attemptedCount = attempts.length;
  let correctCount = 0;
  let incorrectCount = 0;
  let netMarks = 0;

  for (const attempt of attempts) {
    if (attempt.isCorrect) {
      correctCount += 1;
    } else {
      incorrectCount += 1;
    }
    netMarks += attempt.marksDelta;
  }

  const accuracyPercent =
    attemptedCount === 0 ? 0 : Math.round((correctCount / attemptedCount) * 100);

  return {
    attemptedCount,
    correctCount,
    incorrectCount,
    netMarks,
    maxPossibleMarks: attemptedCount * CUET_CORRECT_MARKS,
    accuracyPercent,
  };
}

export function computeChapterMastery(
  chapterId: string,
  units: LearningUnit[],
  state: Pick<StudyState, 'completedUnitIds' | 'quickCheckAttempts'>
): {
  totalUnits: number;
  completedCount: number;
  correctCheckCount: number;
  masteryPercent: number;
} {
  const chapterUnits = units.filter((u) => u.chapterId === chapterId);
  const totalUnits = chapterUnits.length;
  if (totalUnits === 0) {
    return { totalUnits: 0, completedCount: 0, correctCheckCount: 0, masteryPercent: 0 };
  }

  let completedCount = 0;
  let correctCheckCount = 0;

  for (const unit of chapterUnits) {
    if (state.completedUnitIds.includes(unit.id)) {
      completedCount += 1;
    }
    const attempt = state.quickCheckAttempts[unit.quickCheck.id];
    if (attempt?.isCorrect) {
      correctCheckCount += 1;
    }
  }

  // Weighted mastery: 50% unit completion + 50% accurate Quick Check verification
  const weighted = ((completedCount + correctCheckCount) / (totalUnits * 2)) * 100;
  return {
    totalUnits,
    completedCount,
    correctCheckCount,
    masteryPercent: Math.round(weighted),
  };
}

export function filterUnitsBySubject(
  units: LearningUnit[],
  filter: SubjectFilter
): LearningUnit[] {
  if (filter === 'all') return units;
  return units.filter((u) => u.subjectId === filter);
}

export function searchCurriculumUnits(
  units: LearningUnit[],
  query: string
): LearningUnit[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return units;

  return units.filter((u) => {
    const haystack = [
      u.title,
      u.subtitle,
      u.summary,
      u.chapterTitle,
      u.subjectName,
      u.unitLabel,
      u.deepDive.definition.term,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalized);
  });
}

export function getWeakUnits(
  units: LearningUnit[],
  wrongQuestionIds: string[],
  allQuestions: QuickCheckQuestion[]
): LearningUnit[] {
  const wrongSlugs = new Set<string>();
  for (const qId of wrongQuestionIds) {
    const question = allQuestions.find((q) => q.id === qId);
    if (question) {
      wrongSlugs.add(question.unitSlug);
    }
  }
  return units.filter((u) => wrongSlugs.has(u.slug));
}

export function getMasteredUnits(
  units: LearningUnit[],
  state: Pick<StudyState, 'completedUnitIds' | 'quickCheckAttempts' | 'wrongQuestionIds'>
): LearningUnit[] {
  return units.filter((u) => {
    const isCompleted = state.completedUnitIds.includes(u.id);
    const checkCorrect = state.quickCheckAttempts[u.quickCheck.id]?.isCorrect === true;
    const hasUnresolvedMistake = state.wrongQuestionIds.includes(u.quickCheck.id);
    return isCompleted && checkCorrect && !hasUnresolvedMistake;
  });
}
