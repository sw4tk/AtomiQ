import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Lightbulb,
} from 'lucide-react';
import {
  ALL_PRACTICE_QUESTIONS,
  CHAPTERS,
  LEARNING_UNITS,
} from '../data/seedCurriculum';
import { SubjectFilter } from '../types/curriculum';
import { useStudyStore } from '../hooks/useStudyStore';
import { MathText } from '../components/math/MathText';

interface PracticePageProps {
  initialChapterId?: string;
  onReviewConcept: (slug: string) => void;
}

export const PracticePage: React.FC<PracticePageProps> = ({
  initialChapterId,
  onReviewConcept,
}) => {
  const {
    state,
    recordPracticeAttempt,
    toggleQuestionBookmark,
  } = useStudyStore();

  const [subjectScope, setSubjectScope] = useState<SubjectFilter>(state.activeSubjectFilter);
  const [chapterScope, setChapterScope] = useState<string>(initialChapterId ?? 'all');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [pendingOption, setPendingOption] = useState<number | null>(null);
  const [showHint, setShowHint] = useState(false);

  // Sync top bar subject filter if changed
  useEffect(() => {
    setSubjectScope(state.activeSubjectFilter);
    if (state.activeSubjectFilter !== 'all') {
      const validChapter = CHAPTERS.some(
        (c) => c.id === chapterScope && c.subjectId === state.activeSubjectFilter
      );
      if (!validChapter) setChapterScope('all');
    }
  }, [state.activeSubjectFilter, chapterScope]);

  const availableChapters = useMemo(
    () =>
      subjectScope === 'all'
        ? CHAPTERS
        : CHAPTERS.filter((ch) => ch.subjectId === subjectScope),
    [subjectScope]
  );

  const filteredQuestions = useMemo(() => {
    return ALL_PRACTICE_QUESTIONS.filter((q) => {
      if (subjectScope !== 'all' && q.subjectId !== subjectScope) return false;
      if (chapterScope !== 'all' && q.chapterId !== chapterScope) return false;
      return true;
    });
  }, [subjectScope, chapterScope]);

  useEffect(() => {
    setCurrentIndex(0);
    setPendingOption(null);
    setShowHint(false);
  }, [subjectScope, chapterScope]);

  const question = filteredQuestions[currentIndex] ?? filteredQuestions[0];
  const savedAttempt = question ? state.practiceAttempts[question.id] : undefined;
  const isBookmarked = question ? state.bookmarkedQuestionIds.includes(question.id) : false;

  const relatedUnit = question
    ? LEARNING_UNITS.find((u) => u.slug === question.unitSlug)
    : undefined;

  const handleSubmit = () => {
    if (!question || pendingOption === null) return;
    recordPracticeAttempt(question, pendingOption);
  };

  const handleMove = (nextIdx: number) => {
    setCurrentIndex(nextIdx);
    setPendingOption(null);
    setShowHint(false);
  };

  // Session tallies for filtered set
  const sessionStats = useMemo(() => {
    let attempted = 0;
    let marks = 0;
    for (const q of filteredQuestions) {
      const a = state.practiceAttempts[q.id];
      if (a) {
        attempted += 1;
        marks += a.marksDelta;
      }
    }
    return { attempted, marks };
  }, [filteredQuestions, state.practiceAttempts]);

  if (!question) {
    return (
      <div className="max-w-[760px] mx-auto px-4 py-16 text-center text-sm text-neutral-500 dark:text-neutral-400">
        No CUET practice questions available for this filter.
      </div>
    );
  }

  const chapterMeta = CHAPTERS.find((c) => c.id === question.chapterId);

  return (
    <div className="max-w-[820px] mx-auto px-4 md:px-6 pt-6 pb-24 md:pb-16 space-y-6">
      {/* Focused Header & Chapter Filter */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs text-neutral-500 dark:text-neutral-400">
            Focused CUET Practice · +5 Correct / −1 Incorrect
          </p>
          <h1 className="text-[24px] font-bold tracking-tight text-neutral-950 dark:text-white">
            Question Solver
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <label htmlFor="practice-chapter-select" className="sr-only">
            Filter by chapter
          </label>
          <select
            id="practice-chapter-select"
            value={chapterScope}
            onChange={(e) => setChapterScope(e.target.value)}
            className="h-9 px-3 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#12151C] text-xs font-medium text-neutral-800 dark:text-neutral-200 focus:outline-none focus:ring-2 focus:ring-[#6366F1]"
          >
            <option value="all">All Chapters ({filteredQuestions.length})</option>
            {availableChapters.map((ch) => (
              <option key={ch.id} value={ch.id}>
                {ch.title}
              </option>
            ))}
          </select>

          <div className="text-xs font-mono-tabular text-neutral-500 dark:text-neutral-400 px-2">
            Net:{' '}
            <span
              className={`font-semibold ${
                sessionStats.marks > 0
                  ? 'text-[#059669] dark:text-[#10B981]'
                  : sessionStats.marks < 0
                  ? 'text-[#E11D48] dark:text-[#F43F5E]'
                  : 'text-neutral-800 dark:text-neutral-200'
              }`}
            >
              {sessionStats.marks > 0 ? `+${sessionStats.marks}` : sessionStats.marks}
            </span>
          </div>
        </div>
      </div>

      {/* Main Solver Card */}
      <section className="rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#12151C] overflow-hidden">
        {/* Card Metadata Bar */}
        <div className="px-5 sm:px-7 py-4 border-b border-black/[0.07] dark:border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400">
            <span className="font-mono-tabular font-semibold text-neutral-900 dark:text-neutral-100">
              Question {String(currentIndex + 1).padStart(2, '0')} /{' '}
              {String(filteredQuestions.length).padStart(2, '0')}
            </span>
            <span aria-hidden="true">·</span>
            <span className="text-[#4F46E5] dark:text-[#818CF8] font-medium">
              {chapterMeta?.title ?? 'CUET Science'}
            </span>
            <span aria-hidden="true">·</span>
            <span>{question.difficulty}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowHint((h) => !h)}
              aria-expanded={showHint}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                showHint
                  ? 'bg-[#4F46E5]/10 text-[#4F46E5] dark:bg-[#6366F1]/15 dark:text-[#A5B4FC]'
                  : 'text-neutral-500 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white'
              }`}
            >
              <Lightbulb className="w-3.5 h-3.5" />
              <span>{showHint ? 'Hide hint' : 'Hint'}</span>
            </button>

            <button
              type="button"
              onClick={() => toggleQuestionBookmark(question.id)}
              aria-pressed={isBookmarked}
              aria-label={isBookmarked ? 'Remove question bookmark' : 'Bookmark question'}
              className={`p-1.5 rounded-lg transition-colors ${
                isBookmarked
                  ? 'text-[#4F46E5] dark:text-[#22D3EE] bg-[#4F46E5]/10 dark:bg-[#22D3EE]/10'
                  : 'text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
            </button>
          </div>
        </div>

        {/* Question Body */}
        <div className="p-5 sm:p-7 space-y-6">
          <p className="text-[16px] sm:text-[17px] leading-[1.68] font-medium text-neutral-950 dark:text-neutral-50">
            <MathText>{question.stem}</MathText>
          </p>

          {showHint && (
            <div className="rounded-xl border border-[#4F46E5]/25 dark:border-[#6366F1]/30 bg-[#4F46E5]/[0.05] dark:bg-[#6366F1]/[0.08] px-4 py-3 text-[13.5px] leading-relaxed text-neutral-700 dark:text-neutral-200">
              <span className="font-semibold text-[#4F46E5] dark:text-[#22D3EE] mr-1.5">
                Hint:
              </span>
              <MathText>{question.hint}</MathText>
            </div>
          )}

          {/* Options */}
          <div className="space-y-2.5" role="radiogroup" aria-label="Answer choices">
            {question.options.map((opt, idx) => {
              const isChosen = savedAttempt
                ? savedAttempt.selectedIndex === idx
                : pendingOption === idx;
              const isCorrectOption = idx === question.correctIndex;

              let classes =
                'border-black/10 dark:border-white/10 bg-[#FAFAFA] dark:bg-[#161A24] hover:border-[#4F46E5]/45 dark:hover:border-[#6366F1]/45 text-neutral-800 dark:text-neutral-200';

              if (!savedAttempt && isChosen) {
                classes =
                  'border-[#4F46E5] dark:border-[#6366F1] bg-[#4F46E5]/[0.07] dark:bg-[#6366F1]/15 text-neutral-950 dark:text-white';
              } else if (savedAttempt) {
                if (isCorrectOption) {
                  classes =
                    'border-[#10B981]/60 bg-[#10B981]/10 text-neutral-950 dark:text-white';
                } else if (isChosen && !savedAttempt.isCorrect) {
                  classes =
                    'border-[#F43F5E]/60 bg-[#F43F5E]/10 text-neutral-950 dark:text-white';
                } else {
                  classes =
                    'border-black/[0.06] dark:border-white/[0.06] bg-transparent text-neutral-500 dark:text-neutral-500';
                }
              }

              return (
                <button
                  key={opt.id}
                  type="button"
                  role="radio"
                  aria-checked={isChosen}
                  disabled={Boolean(savedAttempt)}
                  onClick={() => setPendingOption(idx)}
                  className={`w-full text-left flex items-center justify-between gap-3 px-4 py-3.5 min-h-[50px] rounded-[14px] border text-[14.5px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6366F1] disabled:cursor-default ${classes}`}
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <span
                      className={`w-6 h-6 shrink-0 rounded-lg flex items-center justify-center text-xs font-mono-tabular font-semibold border ${
                        savedAttempt && isCorrectOption
                          ? 'border-[#10B981]/50 bg-[#10B981]/15 text-[#059669] dark:text-[#10B981]'
                          : savedAttempt && isChosen && !savedAttempt.isCorrect
                          ? 'border-[#F43F5E]/50 bg-[#F43F5E]/15 text-[#E11D48] dark:text-[#F43F5E]'
                          : !savedAttempt && isChosen
                          ? 'border-[#4F46E5] dark:border-[#6366F1] bg-[#4F46E5] dark:bg-[#6366F1] text-white'
                          : 'border-black/10 dark:border-white/10 text-neutral-500 dark:text-neutral-400'
                      }`}
                    >
                      {opt.label}
                    </span>
                    <span>
                      <MathText>{opt.text}</MathText>
                    </span>
                  </span>
                  {savedAttempt && isCorrectOption && (
                    <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
                  )}
                  {savedAttempt && isChosen && !savedAttempt.isCorrect && (
                    <AlertCircle className="w-4 h-4 text-[#F43F5E] shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Submit Row (before submission) */}
          {!savedAttempt && (
            <div className="flex items-center justify-between pt-2">
              <span className="text-xs text-neutral-500 dark:text-neutral-400">
                Select one option to grade with CUET marking
              </span>
              <button
                type="button"
                disabled={pendingOption === null}
                onClick={handleSubmit}
                className="px-5 py-2.5 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] dark:bg-[#6366F1] dark:hover:bg-[#4F46E5] disabled:opacity-40 disabled:cursor-not-allowed text-white text-[14px] font-semibold transition-colors whitespace-nowrap"
              >
                Submit Answer
              </button>
            </div>
          )}

          {/* Post-Submission Breakdown Panel */}
          {savedAttempt && (
            <div className="pt-4 border-t border-black/10 dark:border-white/10 space-y-5">
              {/* Verdict Banner */}
              <div
                role="status"
                className={`rounded-xl px-4 py-3.5 border flex flex-wrap items-center justify-between gap-3 ${
                  savedAttempt.isCorrect
                    ? 'border-[#10B981]/35 bg-[#10B981]/[0.08]'
                    : 'border-[#F43F5E]/35 bg-[#F43F5E]/[0.08]'
                }`}
              >
                <div
                  className={`flex items-center gap-2 font-semibold text-[14px] ${
                    savedAttempt.isCorrect
                      ? 'text-[#059669] dark:text-[#10B981]'
                      : 'text-[#E11D48] dark:text-[#F43F5E]'
                  }`}
                >
                  {savedAttempt.isCorrect ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Correct Answer · +5 Marks</span>
                    </>
                  ) : (
                    <>
                      <AlertCircle className="w-4 h-4" />
                      <span>Incorrect · −1 Mark · Added to Revision Queue</span>
                    </>
                  )}
                </div>

                {relatedUnit && (
                  <button
                    type="button"
                    onClick={() => onReviewConcept(relatedUnit.slug)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4F46E5] dark:text-[#A5B4FC] hover:underline whitespace-nowrap"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Review Related Concept</span>
                  </button>
                )}
              </div>

              {/* Step-by-Step Solution */}
              <div className="space-y-2.5">
                <h2 className="text-[13.5px] font-semibold text-neutral-900 dark:text-neutral-100">
                  Step-by-Step Solution
                </h2>
                <ol className="space-y-2 list-decimal list-inside text-[14px] leading-relaxed text-neutral-700 dark:text-neutral-300">
                  {question.solutionSteps.map((step, sIdx) => (
                    <li key={sIdx}>
                      <MathText>{step}</MathText>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Distractor Analysis */}
              <div className="space-y-2.5 pt-2 border-t border-black/[0.06] dark:border-white/[0.06]">
                <h2 className="text-[13.5px] font-semibold text-neutral-900 dark:text-neutral-100">
                  Why Incorrect Options Fail
                </h2>
                <div className="space-y-2 text-[13.5px]">
                  {question.options.map((opt, idx) => {
                    if (idx === question.correctIndex) return null;
                    return (
                      <div
                        key={opt.id}
                        className="rounded-xl bg-[#FAFAFA] dark:bg-[#181C26] px-3.5 py-2.5 text-neutral-600 dark:text-neutral-300 leading-relaxed"
                      >
                        <span className="font-mono-tabular font-semibold text-neutral-900 dark:text-neutral-100 mr-2">
                          Option {opt.label}:
                        </span>
                        <MathText>{opt.distractorReason}</MathText>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Pagination */}
        <div className="px-5 sm:px-7 py-4 border-t border-black/[0.08] dark:border-white/[0.08] bg-[#FAFAFA]/70 dark:bg-[#0F1219]/80 flex items-center justify-between gap-3">
          <button
            type="button"
            disabled={currentIndex === 0}
            onClick={() => handleMove(currentIndex - 1)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#181C26] text-neutral-800 dark:text-neutral-200 disabled:opacity-40 disabled:cursor-not-allowed text-[13.5px] font-medium transition-colors whitespace-nowrap"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Previous</span>
          </button>

          <span className="text-xs font-mono-tabular text-neutral-500 dark:text-neutral-400">
            {sessionStats.attempted} / {filteredQuestions.length} solved
          </span>

          <button
            type="button"
            disabled={currentIndex >= filteredQuestions.length - 1}
            onClick={() => handleMove(currentIndex + 1)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#181C26] text-neutral-800 dark:text-neutral-200 disabled:opacity-40 disabled:cursor-not-allowed text-[13.5px] font-medium transition-colors whitespace-nowrap"
          >
            <span>Next</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>
    </div>
  );
};
