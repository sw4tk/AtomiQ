import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowDown,
  ArrowRight,
  Bookmark,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  RotateCcw,
} from 'lucide-react';
import { LearningUnit } from '../../types/curriculum';
import { useStudyStore } from '../../hooks/useStudyStore';
import { MathText } from '../math/MathText';

interface FeedCardProps {
  unit: LearningUnit;
  index: number;
  totalVisible: number;
  isActive: boolean;
  hasNext: boolean;
  onLearnDeeper: (slug: string) => void;
  onNextUnit: () => void;
  onActivate: () => void;
}

export const FeedCard: React.FC<FeedCardProps> = ({
  unit,
  index,
  totalVisible,
  isActive,
  hasNext,
  onLearnDeeper,
  onNextUnit,
  onActivate,
}) => {
  const {
    state,
    toggleUnitBookmark,
    recordQuickCheckAttempt,
    resetQuickCheck,
    markUnitCompleted,
  } = useStudyStore();

  const [exampleOpen, setExampleOpen] = useState(false);

  const isBookmarked = state.bookmarkedUnitIds.includes(unit.id);
  const isCompleted = state.completedUnitIds.includes(unit.id);
  const attempt = state.quickCheckAttempts[unit.quickCheck.id];

  const handleSelectOption = (optionIndex: number) => {
    if (attempt) return;
    onActivate();
    recordQuickCheckAttempt(unit.quickCheck, optionIndex);
  };

  const seqText = `${String(unit.sequenceInChapter).padStart(2, '0')} / ${String(
    unit.totalInChapter
  ).padStart(2, '0')}`;

  return (
    <article
      id={`feed-unit-${unit.slug}`}
      data-unit-slug={unit.slug}
      data-testid={`feed-card-${unit.slug}`}
      onMouseEnter={onActivate}
      className={`rounded-2xl border transition-colors bg-[#FFFFFF] dark:bg-[#12151C] ${
        isActive
          ? 'border-[#4F46E5]/35 dark:border-[#6366F1]/40 shadow-[0_8px_30px_rgba(0,0,0,0.06)] dark:shadow-[0_12px_36px_rgba(0,0,0,0.35)]'
          : 'border-black/10 dark:border-white/10'
      }`}
    >
      <div className="p-5 sm:p-6 space-y-5">
        {/* 1. Chapter & sequence metadata kicker + Bookmark */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12.5px] text-neutral-500 dark:text-neutral-400">
            <span className="font-semibold text-[#4F46E5] dark:text-[#818CF8]">
              {unit.subjectName}
            </span>
            <span aria-hidden="true">·</span>
            <span>{unit.chapterTitle}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular text-neutral-700 dark:text-neutral-300">
              {seqText}
            </span>
            {isCompleted && (
              <>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 text-[#059669] dark:text-[#10B981] font-medium">
                  <Check className="w-3.5 h-3.5" />
                  Completed
                </span>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => toggleUnitBookmark(unit.id)}
            aria-label={
              isBookmarked ? `Remove bookmark for ${unit.title}` : `Bookmark ${unit.title}`
            }
            aria-pressed={isBookmarked}
            className={`shrink-0 p-2 -mr-1 -mt-1 rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6366F1] ${
              isBookmarked
                ? 'text-[#4F46E5] dark:text-[#22D3EE] bg-[#4F46E5]/10 dark:bg-[#22D3EE]/10'
                : 'text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5'
            }`}
          >
            <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* 2. Concept Title & high-signal summary */}
        <div className="space-y-2.5">
          <h2 className="text-[22px] sm:text-[24px] font-bold tracking-tight text-neutral-950 dark:text-white leading-snug">
            {unit.title}
          </h2>
          <p className="text-[15px] leading-[1.68] text-neutral-600 dark:text-neutral-300">
            <MathText>{unit.summary}</MathText>
          </p>
        </div>

        {/* 3. Primary Typeset Equation block with variable legend */}
        <div className="rounded-[14px] bg-[#F4F5F7] dark:bg-[#181C26] border border-black/[0.06] dark:border-white/[0.08] px-4 sm:px-6 py-5 space-y-4">
          <div className="text-neutral-950 dark:text-neutral-50">
            <MathText block>{unit.primaryEquation.latex}</MathText>
          </div>
          <p className="text-xs text-center text-neutral-500 dark:text-neutral-400">
            {unit.primaryEquation.caption}
          </p>
          <div className="pt-3.5 border-t border-black/[0.07] dark:border-white/[0.08] grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2">
            {unit.primaryEquation.variables.map((v, vIdx) => (
              <div
                key={vIdx}
                className="flex items-baseline gap-2 text-[12.5px] leading-relaxed text-neutral-600 dark:text-neutral-300"
              >
                <span className="shrink-0 font-medium text-[#4F46E5] dark:text-[#22D3EE]">
                  <MathText>{`$${v.symbol}$`}</MathText>
                </span>
                <span className="text-neutral-400 dark:text-neutral-600">—</span>
                <span>
                  <MathText>{v.meaning}</MathText>
                  {v.unit && (
                    <span className="ml-1 text-neutral-400 dark:text-neutral-500">({v.unit})</span>
                  )}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 4. Compact Worked Micro-Example (tap-to-reveal) */}
        <div className="rounded-[14px] border border-black/[0.08] dark:border-white/[0.08] bg-[#FAFAFA]/80 dark:bg-[#0F1219] p-4 sm:p-5 space-y-3">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-[13px] font-semibold text-neutral-900 dark:text-neutral-100">
              Worked Micro-Example
            </h3>
            <button
              type="button"
              onClick={() => setExampleOpen((prev) => !prev)}
              aria-expanded={exampleOpen}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4F46E5] dark:text-[#818CF8] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6366F1] rounded px-1 py-0.5 whitespace-nowrap"
            >
              <span>{exampleOpen ? 'Hide solution' : 'Reveal solution'}</span>
              {exampleOpen ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>
          </div>

          <p className="text-[14px] leading-relaxed text-neutral-700 dark:text-neutral-300">
            <MathText>{unit.microExample.prompt}</MathText>
          </p>

          {exampleOpen && (
            <div className="pt-3 border-t border-black/[0.07] dark:border-white/[0.08] space-y-3 text-[13.5px]">
              <div className="space-y-1 text-neutral-500 dark:text-neutral-400">
                {unit.microExample.given.map((line, gIdx) => (
                  <div key={gIdx}>
                    <MathText>{line}</MathText>
                  </div>
                ))}
              </div>
              <ol className="space-y-2 text-neutral-700 dark:text-neutral-200 list-decimal list-inside">
                {unit.microExample.solutionSteps.map((step, sIdx) => (
                  <li key={sIdx} className="leading-relaxed">
                    <MathText>{step}</MathText>
                  </li>
                ))}
              </ol>
              <div className="pt-2 text-neutral-950 dark:text-white font-medium">
                Result: <MathText>{unit.microExample.finalAnswer}</MathText>
              </div>
            </div>
          )}
        </div>

        {/* 5. Inline Quick Understanding Check (+5 / -1 CUET MCQ) */}
        <div className="pt-2 border-t border-black/[0.07] dark:border-white/[0.08] space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-[13px]">
              <h3 className="font-semibold text-neutral-900 dark:text-neutral-100">
                Quick Understanding Check
              </h3>
              <span aria-hidden="true" className="text-neutral-400 dark:text-neutral-600">
                ·
              </span>
              <span className="text-neutral-500 dark:text-neutral-400 font-mono-tabular text-xs">
                +5 / −1
              </span>
            </div>
            {attempt && (
              <button
                type="button"
                onClick={() => resetQuickCheck(unit.quickCheck.id)}
                className="inline-flex items-center gap-1 text-xs text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Retry</span>
              </button>
            )}
          </div>

          <p className="text-[14.5px] leading-relaxed text-neutral-800 dark:text-neutral-200">
            <MathText>{unit.quickCheck.stem}</MathText>
          </p>

          <div className="grid grid-cols-1 gap-2.5" role="group" aria-label={`Options for ${unit.title}`}>
            {unit.quickCheck.options.map((opt, optIdx) => {
              const isSelected = attempt?.selectedIndex === optIdx;
              const isCorrectOption = optIdx === unit.quickCheck.correctIndex;

              let stateClasses =
                'border-black/10 dark:border-white/10 bg-[#FAFAFA] dark:bg-[#161A24] hover:border-[#4F46E5]/50 dark:hover:border-[#6366F1]/50 hover:bg-[#4F46E5]/[0.03] dark:hover:bg-[#6366F1]/[0.06] text-neutral-800 dark:text-neutral-200';

              if (attempt) {
                if (isCorrectOption) {
                  stateClasses =
                    'border-[#10B981]/60 bg-[#10B981]/10 text-neutral-950 dark:text-white';
                } else if (isSelected && !attempt.isCorrect) {
                  stateClasses =
                    'border-[#F43F5E]/60 bg-[#F43F5E]/10 text-neutral-950 dark:text-white';
                } else {
                  stateClasses =
                    'border-black/[0.06] dark:border-white/[0.06] bg-transparent text-neutral-400 dark:text-neutral-500';
                }
              }

              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={Boolean(attempt)}
                  onClick={() => handleSelectOption(optIdx)}
                  className={`w-full text-left flex items-center justify-between gap-3 px-4 py-3 min-h-[46px] rounded-[14px] border text-[14px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6366F1] disabled:cursor-default ${stateClasses}`}
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <span
                      className={`w-6 h-6 shrink-0 rounded-lg flex items-center justify-center text-xs font-mono-tabular font-semibold border ${
                        attempt && isCorrectOption
                          ? 'border-[#10B981]/50 bg-[#10B981]/15 text-[#059669] dark:text-[#10B981]'
                          : attempt && isSelected && !attempt.isCorrect
                          ? 'border-[#F43F5E]/50 bg-[#F43F5E]/15 text-[#E11D48] dark:text-[#F43F5E]'
                          : 'border-black/10 dark:border-white/10 text-neutral-500 dark:text-neutral-400'
                      }`}
                    >
                      {opt.label}
                    </span>
                    <span className="leading-snug">
                      <MathText>{opt.text}</MathText>
                    </span>
                  </span>
                  {attempt && isCorrectOption && (
                    <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
                  )}
                  {attempt && isSelected && !attempt.isCorrect && (
                    <AlertCircle className="w-4 h-4 text-[#F43F5E] shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {attempt && (
            <div
              role="status"
              className={`rounded-[14px] p-4 border space-y-2 text-[13.5px] leading-relaxed ${
                attempt.isCorrect
                  ? 'border-[#10B981]/30 bg-[#10B981]/[0.07] text-neutral-800 dark:text-neutral-200'
                  : 'border-[#F43F5E]/30 bg-[#F43F5E]/[0.07] text-neutral-800 dark:text-neutral-200'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 font-semibold">
                <span
                  className={`inline-flex items-center gap-1.5 ${
                    attempt.isCorrect
                      ? 'text-[#059669] dark:text-[#10B981]'
                      : 'text-[#E11D48] dark:text-[#F43F5E]'
                  }`}
                >
                  {attempt.isCorrect ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Correct · +5 Marks</span>
                    </>
                  ) : (
                    <>
                      <AlertCircle className="w-4 h-4" />
                      <span>Incorrect · −1 Mark</span>
                    </>
                  )}
                </span>
                {!attempt.isCorrect && (
                  <span className="text-xs font-medium text-[#E11D48] dark:text-[#FB7185]">
                    Added to Revision queue
                  </span>
                )}
              </div>

              <p>
                <span className="font-medium text-neutral-950 dark:text-white">
                  {attempt.isCorrect ? 'Why it works: ' : `Why Option ${unit.quickCheck.options[attempt.selectedIndex].label} is wrong: `}
                </span>
                <MathText>
                  {unit.quickCheck.options[attempt.selectedIndex].distractorReason}
                </MathText>
              </p>

              {!attempt.isCorrect && (
                <p className="text-neutral-600 dark:text-neutral-300">
                  <span className="font-medium text-[#059669] dark:text-[#10B981]">
                    Correct Answer ({unit.quickCheck.options[unit.quickCheck.correctIndex].label}):{' '}
                  </span>
                  <MathText>
                    {unit.quickCheck.options[unit.quickCheck.correctIndex].distractorReason}
                  </MathText>
                </p>
              )}
            </div>
          )}
        </div>
      </div>

      {/* 6. Bottom Card Dock */}
      <div className="px-5 sm:px-7 py-4 border-t border-black/[0.08] dark:border-white/[0.08] bg-[#FAFAFA]/60 dark:bg-[#0F1219]/80 rounded-b-2xl flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              markUnitCompleted(unit.id);
              onLearnDeeper(unit.slug);
            }}
            className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] dark:bg-[#6366F1] dark:hover:bg-[#4F46E5] text-white text-[13.5px] font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6366F1] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#12151C]"
          >
            <span>Learn Deeper</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          {!isCompleted && (
            <button
              type="button"
              onClick={() => markUnitCompleted(unit.id)}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors whitespace-nowrap"
            >
              <Check className="w-3.5 h-3.5" />
              <span>Mark read</span>
            </button>
          )}
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden sm:inline text-xs font-mono-tabular text-neutral-400 dark:text-neutral-500">
            Card {index + 1} / {totalVisible}
          </span>
          <button
            type="button"
            onClick={onNextUnit}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 min-h-[42px] rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#181C26] text-neutral-800 dark:text-neutral-200 hover:border-black/25 dark:hover:border-white/25 text-[13.5px] font-medium transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6366F1]"
          >
            <span>{hasNext ? 'Next Unit' : 'Back to Top'}</span>
            <ArrowDown className={`w-3.5 h-3.5 ${hasNext ? '' : 'rotate-180'}`} />
          </button>
        </div>
      </div>
    </article>
  );
};
