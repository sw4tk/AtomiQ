import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  Check,
  Circle,
  RotateCcw,
} from 'lucide-react';
import {
  ALL_PRACTICE_QUESTIONS,
  CHAPTERS,
  LEARNING_UNITS,
  SUBJECTS,
} from '../data/seedCurriculum';
import { SubjectId } from '../types/curriculum';
import { useStudyStore } from '../hooks/useStudyStore';
import { computeChapterMastery, getWeakUnits } from '../utils/scoring';
import { MathText } from '../components/math/MathText';

interface HomePageProps {
  onJumpToFeedUnit: (slug: string) => void;
  onOpenLesson: (slug: string) => void;
  onOpenPractice: (chapterId?: string) => void;
  onOpenRevision: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onJumpToFeedUnit,
  onOpenLesson,
  onOpenPractice,
  onOpenRevision,
}) => {
  const { state, scoreSummary } = useStudyStore();
  const [selectedSubject, setSelectedSubject] = useState<SubjectId>('physics');

  const lastUnit =
    LEARNING_UNITS.find((u) => u.slug === state.lastViewedUnitSlug) ?? LEARNING_UNITS[0];

  const subjectChapters = useMemo(
    () => CHAPTERS.filter((ch) => ch.subjectId === selectedSubject),
    [selectedSubject]
  );

  const weakUnits = useMemo(
    () => getWeakUnits(LEARNING_UNITS, state.wrongQuestionIds, ALL_PRACTICE_QUESTIONS),
    [state.wrongQuestionIds]
  );

  const dueCount = state.wrongQuestionIds.length;

  return (
    <div className="max-w-[1040px] mx-auto px-4 md:px-6 pt-6 pb-24 md:pb-16 space-y-10">
      {/* Calm Welcome Header */}
      <header className="space-y-1.5">
        <p className="text-[13px] text-neutral-500 dark:text-neutral-400">
          CUET (UG) Science · Focused Study Desk
        </p>
        <h1 className="text-[26px] sm:text-[30px] font-bold tracking-tight text-neutral-950 dark:text-white">
          Pick up right where you left off
        </h1>
      </header>

      {/* Primary Hero: Continue Learning Card */}
      <section
        aria-label="Continue learning"
        className="rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#12151C] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
      >
        <div className="space-y-3 max-w-[600px]">
          <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400">
            <span className="font-semibold text-[#4F46E5] dark:text-[#818CF8]">
              Continue Learning
            </span>
            <span aria-hidden="true">·</span>
            <span>{lastUnit.subjectName}</span>
            <span aria-hidden="true">·</span>
            <span>{lastUnit.chapterTitle}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular">
              {String(lastUnit.sequenceInChapter).padStart(2, '0')} /{' '}
              {String(lastUnit.totalInChapter).padStart(2, '0')}
            </span>
          </div>

          <h2 className="text-[22px] sm:text-[25px] font-bold tracking-tight text-neutral-950 dark:text-white leading-snug">
            {lastUnit.title}
          </h2>

          <p className="text-[14.5px] leading-relaxed text-neutral-600 dark:text-neutral-300 line-clamp-2">
            <MathText>{lastUnit.summary}</MathText>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onJumpToFeedUnit(lastUnit.slug)}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] dark:bg-[#6366F1] dark:hover:bg-[#4F46E5] text-white text-[14px] font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6366F1]"
          >
            <span>Resume Feed</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => onOpenLesson(lastUnit.slug)}
            className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-black/10 dark:border-white/10 bg-[#FAFAFA] dark:bg-[#181C26] text-neutral-800 dark:text-neutral-200 hover:border-black/25 dark:hover:border-white/25 text-[14px] font-medium transition-colors whitespace-nowrap"
          >
            <BookOpen className="w-4 h-4" />
            <span>Deep Dive</span>
          </button>
        </div>
      </section>

      {/* Compact Daily Summary Row */}
      <section aria-label="Study summary" className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#12151C] p-5 space-y-1.5">
          <div className="text-xs text-neutral-500 dark:text-neutral-400">Units Completed</div>
          <div className="text-[26px] font-bold font-mono-tabular text-neutral-950 dark:text-white">
            {state.completedUnitIds.length}
            <span className="text-base font-normal text-neutral-400 dark:text-neutral-500">
              {' '}
              / {LEARNING_UNITS.length}
            </span>
          </div>
          <div className="text-xs text-neutral-500 dark:text-neutral-400">
            Syllabus cards reviewed
          </div>
        </div>

        <div className="rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#12151C] p-5 space-y-1.5">
          <div className="text-xs text-neutral-500 dark:text-neutral-400">Practice Accuracy</div>
          <div className="text-[26px] font-bold font-mono-tabular text-neutral-950 dark:text-white">
            {scoreSummary.attemptedCount > 0 ? `${scoreSummary.accuracyPercent}%` : '—'}
          </div>
          <div className="text-xs text-neutral-500 dark:text-neutral-400 font-mono-tabular">
            {scoreSummary.correctCount} correct of {scoreSummary.attemptedCount} attempted
          </div>
        </div>

        <div className="rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#12151C] p-5 space-y-1.5">
          <div className="text-xs text-neutral-500 dark:text-neutral-400">
            Net CUET Score (+5 / −1)
          </div>
          <div
            className={`text-[26px] font-bold font-mono-tabular ${
              scoreSummary.netMarks < 0
                ? 'text-[#E11D48] dark:text-[#F43F5E]'
                : scoreSummary.netMarks > 0
                ? 'text-[#059669] dark:text-[#10B981]'
                : 'text-neutral-950 dark:text-white'
            }`}
          >
            {scoreSummary.netMarks > 0 ? `+${scoreSummary.netMarks}` : scoreSummary.netMarks}
            <span className="text-base font-normal text-neutral-400 dark:text-neutral-500">
              {' '}
              / {scoreSummary.maxPossibleMarks}
            </span>
          </div>
          <div className="text-xs text-neutral-500 dark:text-neutral-400">
            Negative marking tracked live
          </div>
        </div>
      </section>

      {/* Syllabus Path & Recommended Focus 2-Column Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Syllabus Path (7 cols) */}
        <section aria-label="Syllabus path" className="lg:col-span-7 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-[18px] font-bold tracking-tight text-neutral-950 dark:text-white">
              Syllabus Path
            </h2>
            <div
              role="tablist"
              aria-label="Syllabus subject tabs"
              className="flex items-center p-0.5 rounded-xl bg-black/[0.05] dark:bg-white/[0.06] border border-black/[0.06] dark:border-white/[0.08]"
            >
              {SUBJECTS.map((subj) => {
                const active = selectedSubject === subj.id;
                return (
                  <button
                    key={subj.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedSubject(subj.id)}
                    className={`px-3.5 py-1.5 text-xs font-medium rounded-[10px] transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-white dark:bg-[#181C26] text-neutral-950 dark:text-white shadow-xs'
                        : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-neutral-200'
                    }`}
                  >
                    {subj.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-4">
            {subjectChapters.map((chapter) => {
              const mastery = computeChapterMastery(chapter.id, LEARNING_UNITS, state);
              const chapterUnits = LEARNING_UNITS.filter((u) => u.chapterId === chapter.id);

              return (
                <div
                  key={chapter.id}
                  className="rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#12151C] p-5 space-y-4"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <div className="text-xs text-neutral-500 dark:text-neutral-400">
                        {chapter.unitNumber} · {chapter.unitTitle}
                      </div>
                      <h3 className="text-[16px] font-bold text-neutral-950 dark:text-white">
                        {chapter.title}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenPractice(chapter.id)}
                      className="text-xs font-medium text-[#4F46E5] dark:text-[#818CF8] hover:underline whitespace-nowrap shrink-0"
                    >
                      Practice chapter
                    </button>
                  </div>

                  {/* Completion bar */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-neutral-500 dark:text-neutral-400 font-mono-tabular">
                        {mastery.completedCount} / {mastery.totalUnits} units completed
                      </span>
                      <span className="font-mono-tabular font-semibold text-neutral-800 dark:text-neutral-200">
                        {mastery.masteryPercent}% mastery
                      </span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-black/[0.06] dark:bg-white/[0.08] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#4F46E5] dark:bg-[#6366F1] transition-[width] duration-300"
                        style={{ width: `${mastery.masteryPercent}%` }}
                      />
                    </div>
                  </div>

                  {/* Click-to-jump units */}
                  <ul className="divide-y divide-black/[0.06] dark:divide-white/[0.06] pt-1">
                    {chapterUnits.map((unit) => {
                      const done = state.completedUnitIds.includes(unit.id);
                      const attempt = state.quickCheckAttempts[unit.quickCheck.id];
                      return (
                        <li
                          key={unit.id}
                          className="py-2.5 first:pt-1 last:pb-0 flex items-center justify-between gap-3"
                        >
                          <button
                            type="button"
                            onClick={() => onJumpToFeedUnit(unit.slug)}
                            className="flex items-center gap-2.5 text-left min-w-0 group"
                          >
                            <span className="shrink-0">
                              {attempt?.isCorrect ? (
                                <Check className="w-4 h-4 text-[#10B981]" />
                              ) : attempt && !attempt.isCorrect ? (
                                <AlertCircle className="w-4 h-4 text-[#F43F5E]" />
                              ) : done ? (
                                <Check className="w-4 h-4 text-[#6366F1]" />
                              ) : (
                                <Circle className="w-3.5 h-3.5 text-neutral-300 dark:text-neutral-600" />
                              )}
                            </span>
                            <span className="text-[13.5px] font-medium text-neutral-800 dark:text-neutral-200 group-hover:text-[#4F46E5] dark:group-hover:text-[#A5B4FC] truncate transition-colors">
                              {unit.title}
                            </span>
                          </button>

                          <button
                            type="button"
                            onClick={() => onOpenLesson(unit.slug)}
                            className="text-xs text-neutral-500 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white whitespace-nowrap shrink-0"
                          >
                            Lesson →
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>

        {/* Recommended Focus (5 cols) */}
        <section aria-label="Recommended focus" className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-[18px] font-bold tracking-tight text-neutral-950 dark:text-white">
              Recommended Focus
            </h2>
            {dueCount > 0 && (
              <span className="text-xs font-mono-tabular font-semibold text-[#E11D48] dark:text-[#F43F5E]">
                {dueCount} due
              </span>
            )}
          </div>

          <div className="rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#12151C] p-5 space-y-5">
            {dueCount > 0 ? (
              <>
                <div className="space-y-1.5">
                  <div className="text-xs font-semibold text-[#E11D48] dark:text-[#FB7185]">
                    Flagged from Negative-Marking Checks
                  </div>
                  <p className="text-[13.5px] leading-relaxed text-neutral-600 dark:text-neutral-300">
                    You have{' '}
                    <span className="font-mono-tabular font-semibold text-neutral-950 dark:text-white">
                      {dueCount}
                    </span>{' '}
                    missed {dueCount === 1 ? 'question' : 'questions'} waiting in your Revision queue.
                    Resolving them now prevents repeat −1 penalties.
                  </p>
                </div>

                {weakUnits.length > 0 && (
                  <ul className="divide-y divide-black/[0.06] dark:divide-white/[0.06]">
                    {weakUnits.map((unit) => (
                      <li
                        key={unit.id}
                        className="py-2.5 flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <div className="text-[13.5px] font-medium text-neutral-900 dark:text-neutral-100 truncate">
                            {unit.title}
                          </div>
                          <div className="text-xs text-neutral-500 dark:text-neutral-400">
                            {unit.subjectName} · {unit.chapterTitle}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => onOpenLesson(unit.slug)}
                          className="text-xs font-medium text-[#4F46E5] dark:text-[#818CF8] hover:underline whitespace-nowrap shrink-0"
                        >
                          Review
                        </button>
                      </li>
                    ))}
                  </ul>
                )}

                <button
                  type="button"
                  onClick={onOpenRevision}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] dark:bg-[#6366F1] dark:hover:bg-[#4F46E5] text-white text-[13.5px] font-semibold transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Open Revision Queue</span>
                </button>
              </>
            ) : (
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <div className="text-[14px] font-semibold text-neutral-900 dark:text-neutral-100">
                    Zero mistakes pending
                  </div>
                  <p className="text-[13.5px] leading-relaxed text-neutral-600 dark:text-neutral-400">
                    Any question you miss in the Learning Feed or Focused Practice automatically
                    surfaces here for targeted review.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenPractice()}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-black/10 dark:border-white/10 bg-[#FAFAFA] dark:bg-[#181C26] text-neutral-900 dark:text-neutral-100 hover:border-black/25 dark:hover:border-white/25 text-[13.5px] font-medium transition-colors"
                >
                  <span>Start a CUET Practice Set</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};
