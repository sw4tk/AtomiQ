import React from 'react';
import { Check, Circle, AlertCircle } from 'lucide-react';
import { LearningUnit } from '../../types/curriculum';
import { LEARNING_UNITS } from '../../data/seedCurriculum';
import { useStudyStore } from '../../hooks/useStudyStore';
import { computeChapterMastery } from '../../utils/scoring';

interface FeedContextRailProps {
  activeUnit: LearningUnit;
  visibleUnits: LearningUnit[];
  onSelectUnit: (slug: string) => void;
}

export const FeedContextRail: React.FC<FeedContextRailProps> = ({
  activeUnit,
  visibleUnits,
  onSelectUnit,
}) => {
  const { state } = useStudyStore();

  const chapterMastery = computeChapterMastery(activeUnit.chapterId, LEARNING_UNITS, state);
  const chapterUnits = LEARNING_UNITS.filter((u) => u.chapterId === activeUnit.chapterId);

  return (
    <aside
      aria-label="Chapter context and sequence"
      className="hidden lg:block w-[292px] shrink-0"
    >
      <div className="sticky top-[78px] space-y-5">
        {/* Chapter mastery overview */}
        <section className="rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#12151C] p-5 space-y-4">
          <div className="space-y-1">
            <div className="text-xs text-neutral-500 dark:text-neutral-400">
              {activeUnit.subjectName} · {activeUnit.unitLabel}
            </div>
            <h2 className="text-[15px] font-semibold text-neutral-950 dark:text-white leading-snug">
              {activeUnit.chapterTitle}
            </h2>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-neutral-500 dark:text-neutral-400">Chapter mastery</span>
              <span className="font-mono-tabular font-semibold text-neutral-900 dark:text-white">
                {chapterMastery.masteryPercent}%
              </span>
            </div>
            <div
              className="h-1.5 w-full rounded-full bg-black/[0.06] dark:bg-white/[0.08] overflow-hidden"
              role="progressbar"
              aria-valuenow={chapterMastery.masteryPercent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Chapter mastery percentage"
            >
              <div
                className="h-full rounded-full bg-[#4F46E5] dark:bg-[#6366F1] transition-[width] duration-300"
                style={{ width: `${chapterMastery.masteryPercent}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-[11.5px] text-neutral-500 dark:text-neutral-400 font-mono-tabular">
              <span>
                {chapterMastery.completedCount}/{chapterMastery.totalUnits} units read
              </span>
              <span>
                {chapterMastery.correctCheckCount}/{chapterMastery.totalUnits} verified
              </span>
            </div>
          </div>

          {/* Topic Sequence List */}
          <div className="pt-3 border-t border-black/[0.07] dark:border-white/[0.08] space-y-1">
            <div className="text-[11.5px] font-medium text-neutral-500 dark:text-neutral-400 pb-1">
              Syllabus Sequence
            </div>
            {chapterUnits.map((unit) => {
              const isCurrent = unit.slug === activeUnit.slug;
              const isCompleted = state.completedUnitIds.includes(unit.id);
              const attempt = state.quickCheckAttempts[unit.quickCheck.id];
              const isInFilter = visibleUnits.some((v) => v.slug === unit.slug);

              return (
                <button
                  key={unit.id}
                  type="button"
                  disabled={!isInFilter}
                  onClick={() => onSelectUnit(unit.slug)}
                  className={`w-full text-left flex items-start gap-2.5 px-2.5 py-2 rounded-xl text-[12.5px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6366F1] ${
                    isCurrent
                      ? 'bg-[#4F46E5]/10 dark:bg-[#6366F1]/15 text-[#4F46E5] dark:text-[#A5B4FC] font-semibold'
                      : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-neutral-100 hover:bg-black/[0.03] dark:hover:bg-white/[0.04]'
                  }`}
                >
                  <span className="mt-0.5 shrink-0">
                    {attempt?.isCorrect ? (
                      <Check className="w-3.5 h-3.5 text-[#10B981]" />
                    ) : attempt && !attempt.isCorrect ? (
                      <AlertCircle className="w-3.5 h-3.5 text-[#F43F5E]" />
                    ) : isCompleted ? (
                      <Check className="w-3.5 h-3.5 text-[#6366F1]" />
                    ) : (
                      <Circle className="w-3 h-3 text-neutral-300 dark:text-neutral-600" />
                    )}
                  </span>
                  <span className="leading-snug line-clamp-2">
                    <span className="font-mono-tabular text-[11px] opacity-70 mr-1.5">
                      {String(unit.sequenceInChapter).padStart(2, '0')}
                    </span>
                    {unit.title}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Keyboard shortcuts hint */}
        <section className="rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#12151C] px-5 py-4 space-y-2.5">
          <div className="text-xs font-semibold text-neutral-700 dark:text-neutral-300">
            Keyboard Navigation
          </div>
          <div className="space-y-1.5 text-xs text-neutral-500 dark:text-neutral-400">
            <div className="flex items-center justify-between">
              <span>Next / Previous card</span>
              <span className="font-mono-tabular text-neutral-700 dark:text-neutral-300">
                ↓ / ↑ or J / K
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span>Open Deep Dive</span>
              <span className="font-mono-tabular text-neutral-700 dark:text-neutral-300">L</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Quick Search</span>
              <span className="font-mono-tabular text-neutral-700 dark:text-neutral-300">⌘K</span>
            </div>
          </div>
        </section>
      </div>
    </aside>
  );
};
