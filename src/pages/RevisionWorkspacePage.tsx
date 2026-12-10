import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Bookmark,
  BookOpen,
  Check,
  CheckCircle2,
  Play,
  X,
} from 'lucide-react';
import { ALL_PRACTICE_QUESTIONS, LEARNING_UNITS } from '../data/seedCurriculum';
import { LearningUnit, QuickCheckQuestion } from '../types/curriculum';
import { useStudyStore } from '../hooks/useStudyStore';
import { getMasteredUnits } from '../utils/scoring';
import { MathText } from '../components/math/MathText';

type WorkspaceTab = 'mistakes' | 'bookmarks' | 'mastered';

interface RevisionWorkspacePageProps {
  initialTab: WorkspaceTab;
  onJumpToFeedUnit: (slug: string) => void;
  onOpenLesson: (slug: string) => void;
  onOpenPractice: () => void;
}

type SprintItem =
  | { kind: 'question'; question: QuickCheckQuestion }
  | { kind: 'unit'; unit: LearningUnit };

export const RevisionWorkspacePage: React.FC<RevisionWorkspacePageProps> = ({
  initialTab,
  onJumpToFeedUnit,
  onOpenLesson,
  onOpenPractice,
}) => {
  const {
    state,
    resolveRevisionQuestion,
    toggleUnitBookmark,
    toggleQuestionBookmark,
  } = useStudyStore();

  const [activeTab, setActiveTab] = useState<WorkspaceTab>(initialTab);
  const [sprintItems, setSprintItems] = useState<SprintItem[] | null>(null);
  const [sprintIndex, setSprintIndex] = useState(0);
  const [sprintSelected, setSprintSelected] = useState<number | null>(null);
  const [sprintFeedback, setSprintFeedback] = useState<'correct' | 'wrong' | null>(null);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  const mistakeQuestions = useMemo(
    () =>
      state.wrongQuestionIds
        .map((id) => ALL_PRACTICE_QUESTIONS.find((q) => q.id === id))
        .filter((q): q is QuickCheckQuestion => Boolean(q)),
    [state.wrongQuestionIds]
  );

  const bookmarkedUnits = useMemo(
    () => LEARNING_UNITS.filter((u) => state.bookmarkedUnitIds.includes(u.id)),
    [state.bookmarkedUnitIds]
  );

  const bookmarkedQuestions = useMemo(
    () => ALL_PRACTICE_QUESTIONS.filter((q) => state.bookmarkedQuestionIds.includes(q.id)),
    [state.bookmarkedQuestionIds]
  );

  const masteredUnits = useMemo(() => getMasteredUnits(LEARNING_UNITS, state), [state]);

  const sprintPool: SprintItem[] = useMemo(() => {
    const items: SprintItem[] = [];
    const seenQuestionIds = new Set<string>();
    for (const q of mistakeQuestions) {
      items.push({ kind: 'question', question: q });
      seenQuestionIds.add(q.id);
    }
    for (const q of bookmarkedQuestions) {
      if (!seenQuestionIds.has(q.id)) {
        items.push({ kind: 'question', question: q });
        seenQuestionIds.add(q.id);
      }
    }
    for (const u of bookmarkedUnits) {
      items.push({ kind: 'unit', unit: u });
    }
    return items;
  }, [mistakeQuestions, bookmarkedQuestions, bookmarkedUnits]);

  const startSprint = () => {
    if (sprintPool.length === 0) return;
    setSprintItems(sprintPool);
    setSprintIndex(0);
    setSprintSelected(null);
    setSprintFeedback(null);
  };

  const exitSprint = () => {
    setSprintItems(null);
    setSprintIndex(0);
    setSprintSelected(null);
    setSprintFeedback(null);
  };

  const advanceSprint = () => {
    if (!sprintItems) return;
    if (sprintIndex + 1 >= sprintItems.length) {
      exitSprint();
    } else {
      setSprintIndex((i) => i + 1);
      setSprintSelected(null);
      setSprintFeedback(null);
    }
  };

  // Active Revision Sprint UI
  if (sprintItems && sprintItems[sprintIndex]) {
    const current = sprintItems[sprintIndex];
    return (
      <div className="max-w-[760px] mx-auto px-4 md:px-6 pt-6 pb-24 md:pb-16 space-y-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs text-[#4F46E5] dark:text-[#818CF8] font-semibold">
              Revision Sprint
            </p>
            <h1 className="text-[20px] font-bold text-neutral-950 dark:text-white font-mono-tabular">
              Item {sprintIndex + 1} of {sprintItems.length}
            </h1>
          </div>
          <button
            type="button"
            onClick={exitSprint}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-black/10 dark:border-white/10 text-xs font-medium text-neutral-700 dark:text-neutral-300 hover:bg-black/5 dark:hover:bg-white/5"
          >
            <X className="w-3.5 h-3.5" />
            <span>Exit Sprint</span>
          </button>
        </div>

        <div className="h-1.5 w-full rounded-full bg-black/[0.06] dark:bg-white/[0.08] overflow-hidden">
          <div
            className="h-full rounded-full bg-[#4F46E5] dark:bg-[#6366F1] transition-[width] duration-300"
            style={{ width: `${((sprintIndex + 1) / sprintItems.length) * 100}%` }}
          />
        </div>

        {current.kind === 'question' ? (
          <section className="rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#12151C] p-6 space-y-5">
            <div className="text-xs text-neutral-500 dark:text-neutral-400">
              Mistake Recovery Check · Answer correctly to resolve from queue
            </div>

            <p className="text-[16px] leading-relaxed font-medium text-neutral-950 dark:text-white">
              <MathText>{current.question.stem}</MathText>
            </p>

            <div className="space-y-2.5">
              {current.question.options.map((opt, idx) => {
                const isSelected = sprintSelected === idx;
                const isRight = idx === current.question.correctIndex;
                let cls =
                  'border-black/10 dark:border-white/10 bg-[#FAFAFA] dark:bg-[#161A24] hover:border-[#4F46E5]/50 text-neutral-800 dark:text-neutral-200';
                if (sprintFeedback) {
                  if (isRight) {
                    cls = 'border-[#10B981]/60 bg-[#10B981]/10 text-neutral-950 dark:text-white';
                  } else if (isSelected && !isRight) {
                    cls = 'border-[#F43F5E]/60 bg-[#F43F5E]/10 text-neutral-950 dark:text-white';
                  } else {
                    cls = 'border-black/[0.06] dark:border-white/[0.06] text-neutral-400';
                  }
                }

                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={sprintFeedback !== null}
                    onClick={() => {
                      setSprintSelected(idx);
                      if (idx === current.question.correctIndex) {
                        setSprintFeedback('correct');
                        resolveRevisionQuestion(current.question.id);
                      } else {
                        setSprintFeedback('wrong');
                      }
                    }}
                    className={`w-full text-left flex items-center justify-between gap-3 px-4 py-3.5 rounded-[14px] border text-[14.5px] transition-colors ${cls}`}
                  >
                    <span className="flex items-center gap-3">
                      <span className="w-6 h-6 shrink-0 rounded-lg border border-black/10 dark:border-white/10 flex items-center justify-center text-xs font-mono-tabular font-semibold">
                        {opt.label}
                      </span>
                      <span>
                        <MathText>{opt.text}</MathText>
                      </span>
                    </span>
                    {sprintFeedback && isRight && (
                      <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
                    )}
                    {sprintFeedback && isSelected && !isRight && (
                      <AlertCircle className="w-4 h-4 text-[#F43F5E] shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {sprintFeedback && (
              <div className="pt-3 border-t border-black/10 dark:border-white/10 space-y-4">
                <div
                  role="status"
                  className={`text-sm font-semibold flex items-center gap-2 ${
                    sprintFeedback === 'correct'
                      ? 'text-[#059669] dark:text-[#10B981]'
                      : 'text-[#E11D48] dark:text-[#F43F5E]'
                  }`}
                >
                  {sprintFeedback === 'correct' ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Resolved — removed from Revision queue</span>
                    </>
                  ) : (
                    <>
                      <AlertCircle className="w-4 h-4" />
                      <span>Still needs work — kept in Revision queue</span>
                    </>
                  )}
                </div>

                <p className="text-[14px] leading-relaxed text-neutral-600 dark:text-neutral-300">
                  <MathText>
                    {current.question.options[current.question.correctIndex].distractorReason}
                  </MathText>
                </p>

                <div className="flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenLesson(current.question.unitSlug)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4F46E5] dark:text-[#A5B4FC] hover:underline"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Open Deep Dive</span>
                  </button>

                  <button
                    type="button"
                    onClick={advanceSprint}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] dark:bg-[#6366F1] dark:hover:bg-[#4F46E5] text-white text-[13.5px] font-semibold transition-colors"
                  >
                    <span>
                      {sprintIndex + 1 >= sprintItems.length ? 'Finish Sprint' : 'Next Item'}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </section>
        ) : (
          <section className="rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#12151C] p-6 space-y-5">
            <div className="text-xs text-neutral-500 dark:text-neutral-400">
              Bookmarked Concept Recall · {current.unit.subjectName} · {current.unit.chapterTitle}
            </div>
            <h2 className="text-[22px] font-bold text-neutral-950 dark:text-white">
              {current.unit.title}
            </h2>
            <p className="text-[15px] leading-relaxed text-neutral-600 dark:text-neutral-300">
              <MathText>{current.unit.summary}</MathText>
            </p>
            <div className="rounded-xl bg-[#F4F5F7] dark:bg-[#181C26] p-4 text-neutral-950 dark:text-white">
              <MathText block>{current.unit.primaryEquation.latex}</MathText>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <button
                type="button"
                onClick={() => onOpenLesson(current.unit.slug)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4F46E5] dark:text-[#A5B4FC] hover:underline"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Read Deep Dive</span>
              </button>
              <button
                type="button"
                onClick={advanceSprint}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] dark:bg-[#6366F1] dark:hover:bg-[#4F46E5] text-white text-[13.5px] font-semibold transition-colors"
              >
                <Check className="w-4 h-4" />
                <span>
                  {sprintIndex + 1 >= sprintItems.length ? 'Finish Sprint' : 'Reviewed · Next'}
                </span>
              </button>
            </div>
          </section>
        )}
      </div>
    );
  }

  // Standard Revision & Bookmarks Workspace
  const tabs: { id: WorkspaceTab; label: string; count: number }[] = [
    { id: 'mistakes', label: 'Due for Revision', count: mistakeQuestions.length },
    {
      id: 'bookmarks',
      label: 'Bookmarked Units',
      count: bookmarkedUnits.length + bookmarkedQuestions.length,
    },
    { id: 'mastered', label: 'Mastered Topics', count: masteredUnits.length },
  ];

  return (
    <div className="max-w-[960px] mx-auto px-4 md:px-6 pt-6 pb-24 md:pb-16 space-y-7">
      {/* Header + Start Revision Sprint CTA */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs text-neutral-500 dark:text-neutral-400">
            Mistake Recovery &amp; Saved Concepts
          </p>
          <h1 className="text-[26px] font-bold tracking-tight text-neutral-950 dark:text-white">
            Revision Workspace
          </h1>
        </div>

        <button
          type="button"
          disabled={sprintPool.length === 0}
          onClick={startSprint}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] dark:bg-[#6366F1] dark:hover:bg-[#4F46E5] disabled:opacity-40 disabled:cursor-not-allowed text-white text-[13.5px] font-semibold transition-colors whitespace-nowrap"
        >
          <Play className="w-4 h-4 fill-current" />
          <span>Start Revision Sprint ({sprintPool.length})</span>
        </button>
      </div>

      {/* Interactive Tabs */}
      <div
        role="tablist"
        aria-label="Revision categories"
        className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-black/[0.05] dark:bg-white/[0.06] border border-black/[0.06] dark:border-white/[0.08] w-fit"
      >
        {tabs.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3.5 py-2 rounded-[10px] text-xs font-medium transition-colors whitespace-nowrap flex items-center gap-2 ${
                active
                  ? 'bg-white dark:bg-[#181C26] text-neutral-950 dark:text-white shadow-xs'
                  : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-neutral-200'
              }`}
            >
              <span>{tab.label}</span>
              <span className="font-mono-tabular opacity-75">{tab.count}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: Due for Revision (Mistakes) */}
      {activeTab === 'mistakes' && (
        <section aria-label="Due for revision" className="space-y-4">
          {mistakeQuestions.length === 0 ? (
            <div className="rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#12151C] p-10 text-center space-y-3">
              <div className="text-[16px] font-semibold text-neutral-900 dark:text-white">
                Revision queue is clear
              </div>
              <p className="text-sm text-neutral-500 dark:text-neutral-400 max-w-md mx-auto">
                Missed Quick Checks and Practice questions automatically appear here with full
                distractor breakdowns so you can resolve them before exam day.
              </p>
              <button
                type="button"
                onClick={onOpenPractice}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-black/10 dark:border-white/10 bg-[#FAFAFA] dark:bg-[#181C26] text-xs font-semibold text-neutral-900 dark:text-white hover:border-black/25 dark:hover:border-white/25"
              >
                <span>Go to Practice</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            mistakeQuestions.map((q) => {
              const relatedUnit = LEARNING_UNITS.find((u) => u.slug === q.unitSlug);
              return (
                <article
                  key={q.id}
                  className="rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#12151C] p-5 sm:p-6 space-y-3.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2 text-neutral-500 dark:text-neutral-400">
                      <span className="font-semibold text-[#E11D48] dark:text-[#FB7185]">
                        Missed (−1)
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{relatedUnit?.title ?? q.unitSlug}</span>
                      <span aria-hidden="true">·</span>
                      <span>{q.difficulty}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => resolveRevisionQuestion(q.id)}
                      className="text-xs font-medium text-neutral-500 dark:text-neutral-400 hover:text-[#059669] dark:hover:text-[#10B981] transition-colors"
                    >
                      Mark resolved
                    </button>
                  </div>

                  <p className="text-[15px] leading-relaxed text-neutral-900 dark:text-neutral-100">
                    <MathText>{q.stem}</MathText>
                  </p>

                  <div className="rounded-xl bg-[#FAFAFA] dark:bg-[#181C26] px-4 py-3 text-[13.5px] text-neutral-700 dark:text-neutral-300">
                    <span className="font-semibold text-[#059669] dark:text-[#10B981] mr-1.5">
                      Correct ({q.options[q.correctIndex].label}):
                    </span>
                    <MathText>{q.options[q.correctIndex].text}</MathText>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-1">
                    <button
                      type="button"
                      onClick={() => onOpenLesson(q.unitSlug)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4F46E5] dark:text-[#A5B4FC] hover:underline"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Review Deep-Dive Lesson</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onJumpToFeedUnit(q.unitSlug)}
                      className="text-xs font-medium text-neutral-500 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white"
                    >
                      Open in Feed →
                    </button>
                  </div>
                </article>
              );
            })
          )}
        </section>
      )}

      {/* Tab 2: Bookmarked Units & Questions */}
      {activeTab === 'bookmarks' && (
        <section aria-label="Bookmarked items" className="space-y-4">
          {bookmarkedUnits.length === 0 && bookmarkedQuestions.length === 0 ? (
            <div className="rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#12151C] p-10 text-center space-y-2.5">
              <div className="text-[16px] font-semibold text-neutral-900 dark:text-white">
                No bookmarks yet
              </div>
              <p className="text-sm text-neutral-500 dark:text-neutral-400 max-w-md mx-auto">
                Bookmark any Learning Feed card, Deep-Dive lesson, or Practice MCQ to build your
                high-yield last-week revision stack.
              </p>
            </div>
          ) : (
            <>
              {bookmarkedUnits.map((unit) => (
                <article
                  key={unit.id}
                  className="rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#12151C] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5 min-w-0">
                    <div className="text-xs text-neutral-500 dark:text-neutral-400">
                      <span className="font-semibold text-[#4F46E5] dark:text-[#818CF8]">
                        {unit.subjectName}
                      </span>{' '}
                      · {unit.chapterTitle}
                    </div>
                    <h2 className="text-[17px] font-bold text-neutral-950 dark:text-white">
                      {unit.title}
                    </h2>
                    <div className="text-sm text-neutral-700 dark:text-neutral-300 overflow-x-auto pt-1">
                      <MathText>{`$${unit.primaryEquation.latex}$`}</MathText>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onOpenLesson(unit.slug)}
                      className="px-3.5 py-2 rounded-xl bg-[#4F46E5]/10 text-[#4F46E5] dark:bg-[#6366F1]/15 dark:text-[#A5B4FC] text-xs font-semibold hover:bg-[#4F46E5]/20 transition-colors whitespace-nowrap"
                    >
                      Deep Dive
                    </button>
                    <button
                      type="button"
                      onClick={() => onJumpToFeedUnit(unit.slug)}
                      className="px-3.5 py-2 rounded-xl border border-black/10 dark:border-white/10 text-xs font-medium text-neutral-700 dark:text-neutral-300 hover:border-black/25 dark:hover:border-white/25 whitespace-nowrap"
                    >
                      Feed
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleUnitBookmark(unit.id)}
                      aria-label={`Remove bookmark for ${unit.title}`}
                      className="p-2 rounded-xl text-[#4F46E5] dark:text-[#22D3EE] hover:bg-black/5 dark:hover:bg-white/5"
                    >
                      <Bookmark className="w-4 h-4 fill-current" />
                    </button>
                  </div>
                </article>
              ))}

              {bookmarkedQuestions.map((q) => (
                <article
                  key={q.id}
                  className="rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#12151C] p-5 sm:p-6 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-neutral-500 dark:text-neutral-400">
                    <span>Bookmarked CUET Question · {q.difficulty}</span>
                    <button
                      type="button"
                      onClick={() => toggleQuestionBookmark(q.id)}
                      aria-label="Remove question bookmark"
                      className="text-[#4F46E5] dark:text-[#22D3EE] hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                  <p className="text-[14.5px] leading-relaxed text-neutral-900 dark:text-neutral-100">
                    <MathText>{q.stem}</MathText>
                  </p>
                </article>
              ))}
            </>
          )}
        </section>
      )}

      {/* Tab 3: Mastered Topics */}
      {activeTab === 'mastered' && (
        <section aria-label="Mastered topics" className="space-y-4">
          {masteredUnits.length === 0 ? (
            <div className="rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#12151C] p-10 text-center space-y-2.5">
              <div className="text-[16px] font-semibold text-neutral-900 dark:text-white">
                No mastered topics yet
              </div>
              <p className="text-sm text-neutral-500 dark:text-neutral-400 max-w-md mx-auto">
                Complete a concept card and score +5 on its Quick Understanding Check to move it
                into your Mastered Topics archive.
              </p>
            </div>
          ) : (
            masteredUnits.map((unit) => (
              <article
                key={unit.id}
                className="rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#12151C] p-5 flex items-center justify-between gap-4"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="inline-flex items-center gap-1 text-[#059669] dark:text-[#10B981] font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Mastered
                    </span>
                    <span aria-hidden="true" className="text-neutral-400">
                      ·
                    </span>
                    <span className="text-neutral-500 dark:text-neutral-400">
                      {unit.subjectName} · {unit.chapterTitle}
                    </span>
                  </div>
                  <h2 className="text-[16px] font-semibold text-neutral-950 dark:text-white truncate">
                    {unit.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenLesson(unit.slug)}
                  className="text-xs font-medium text-[#4F46E5] dark:text-[#818CF8] hover:underline whitespace-nowrap shrink-0"
                >
                  Revisit Lesson →
                </button>
              </article>
            ))
          )}
        </section>
      )}
    </div>
  );
};
