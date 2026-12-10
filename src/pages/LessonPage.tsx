import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Bookmark, Check, Target } from 'lucide-react';
import { LEARNING_UNITS } from '../data/seedCurriculum';
import { useStudyStore } from '../hooks/useStudyStore';
import {
  DefinitionBlock,
  DerivationBlock,
  EquationBlock,
  ObjectivesBlock,
  PitfallCallout,
  TakeawaysBlock,
  WorkedExampleBlock,
} from '../components/lesson/LessonBlocks';
import { LessonSidebarRight } from '../components/lesson/LessonSidebarRight';

interface LessonPageProps {
  slug: string;
  onBackToFeed: (slug: string) => void;
  onOpenLesson: (slug: string) => void;
  onPracticeChapter: (chapterId: string) => void;
}

const TOC_ITEMS = [
  { id: 'section-objectives', label: 'Objectives' },
  { id: 'section-definition', label: 'Core Concept' },
  { id: 'section-equations', label: 'Key Equations' },
  { id: 'section-derivation', label: 'Step Derivation' },
  { id: 'section-example', label: 'Worked Example' },
  { id: 'section-pitfall', label: 'CUET Trap' },
  { id: 'section-takeaways', label: 'Key Takeaways' },
];

export const LessonPage: React.FC<LessonPageProps> = ({
  slug,
  onBackToFeed,
  onOpenLesson,
  onPracticeChapter,
}) => {
  const { state, toggleUnitBookmark, markUnitCompleted, setLastViewedUnitSlug } = useStudyStore();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('section-objectives');

  const unitIndex = LEARNING_UNITS.findIndex((u) => u.slug === slug);
  const unit = unitIndex >= 0 ? LEARNING_UNITS[unitIndex] : LEARNING_UNITS[0];
  const nextUnit = unitIndex >= 0 ? LEARNING_UNITS[unitIndex + 1] : undefined;

  const isBookmarked = state.bookmarkedUnitIds.includes(unit.id);
  const isCompleted = state.completedUnitIds.includes(unit.id);

  useEffect(() => {
    setLastViewedUnitSlug(unit.slug);
  }, [unit.slug, setLastViewedUnitSlug]);

  // Reading progress bar & active TOC section tracking
  useEffect(() => {
    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
      setScrollProgress(pct);

      for (let i = TOC_ITEMS.length - 1; i >= 0; i--) {
        const el = document.getElementById(TOC_ITEMS[i].id);
        if (el && el.getBoundingClientRect().top <= 140) {
          setActiveSection(TOC_ITEMS[i].id);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [unit.slug]);

  return (
    <div className="relative">
      {/* Top sticky reading progress hairline */}
      <div
        className="sticky top-[54px] md:top-14 z-20 h-[2px] w-full bg-black/[0.05] dark:bg-white/[0.06]"
        role="progressbar"
        aria-valuenow={Math.round(scrollProgress)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Lesson reading progress"
      >
        <div
          className="h-full bg-[#4F46E5] dark:bg-[#6366F1] transition-[width] duration-100"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <div className="max-w-[1320px] mx-auto px-4 md:px-6 pt-5 pb-24 md:pb-16">
        {/* Top Action Row: Back to Feed + Bookmark + Complete */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-black/10 dark:border-white/10">
          <button
            type="button"
            onClick={() => onBackToFeed(unit.slug)}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#12151C] text-neutral-800 dark:text-neutral-200 hover:border-black/25 dark:hover:border-white/25 text-[13.5px] font-medium transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6366F1]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Feed</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => markUnitCompleted(unit.id)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-medium transition-colors whitespace-nowrap ${
                isCompleted
                  ? 'border-[#10B981]/35 bg-[#10B981]/10 text-[#059669] dark:text-[#10B981]'
                  : 'border-black/10 dark:border-white/10 bg-white dark:bg-[#12151C] text-neutral-700 dark:text-neutral-300 hover:border-black/25 dark:hover:border-white/25'
              }`}
            >
              <Check className="w-3.5 h-3.5" />
              <span>{isCompleted ? 'Completed' : 'Mark Completed'}</span>
            </button>

            <button
              type="button"
              onClick={() => toggleUnitBookmark(unit.id)}
              aria-pressed={isBookmarked}
              aria-label={isBookmarked ? 'Remove lesson bookmark' : 'Bookmark lesson'}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-medium transition-colors whitespace-nowrap ${
                isBookmarked
                  ? 'border-[#4F46E5]/35 dark:border-[#22D3EE]/35 bg-[#4F46E5]/10 dark:bg-[#22D3EE]/10 text-[#4F46E5] dark:text-[#22D3EE]'
                  : 'border-black/10 dark:border-white/10 bg-white dark:bg-[#12151C] text-neutral-700 dark:text-neutral-300 hover:border-black/25 dark:hover:border-white/25'
              }`}
            >
              <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-current' : ''}`} />
              <span>{isBookmarked ? 'Bookmarked' : 'Bookmark'}</span>
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Inline TOC Jump Bar */}
        <nav
          aria-label="Lesson sections"
          className="lg:hidden flex items-center gap-2 overflow-x-auto pb-4 mb-5 -mx-1 px-1"
        >
          {TOC_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                activeSection === item.id
                  ? 'bg-[#4F46E5]/10 text-[#4F46E5] dark:bg-[#6366F1]/15 dark:text-[#A5B4FC]'
                  : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* 3-Column Textbook Reader Layout */}
        <div className="flex flex-col xl:flex-row items-start gap-8">
          {/* Left Sticky Table of Contents (Desktop lg+) */}
          <nav
            aria-label="Table of contents"
            className="hidden lg:block w-[188px] shrink-0 sticky top-[78px] space-y-3"
          >
            <div className="text-[11.5px] font-semibold text-neutral-500 dark:text-neutral-400 px-2">
              On this page
            </div>
            <ul className="space-y-0.5 text-[13px]">
              {TOC_ITEMS.map((item) => {
                const active = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className={`block px-2.5 py-1.5 rounded-lg transition-colors ${
                        active
                          ? 'bg-[#4F46E5]/10 dark:bg-[#6366F1]/15 text-[#4F46E5] dark:text-[#A5B4FC] font-medium'
                          : 'text-neutral-500 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-neutral-100'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
            <div className="pt-3 mt-3 border-t border-black/10 dark:border-white/10 px-2 text-xs font-mono-tabular text-neutral-400 dark:text-neutral-500">
              {Math.round(scrollProgress)}% read
            </div>
          </nav>

          {/* Center Editorial Reading Column (max-w-[740px]) */}
          <article className="w-full max-w-[740px] flex-1 space-y-10 min-w-0">
            <header className="space-y-3">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-neutral-500 dark:text-neutral-400">
                <span className="font-semibold text-[#4F46E5] dark:text-[#818CF8]">
                  {unit.subjectName}
                </span>
                <span aria-hidden="true">·</span>
                <span>{unit.chapterTitle}</span>
                <span aria-hidden="true">·</span>
                <span>{unit.deepDive.readingTimeMinutes} min deep dive</span>
              </div>

              <h1 className="text-[28px] sm:text-[34px] font-bold tracking-tight text-neutral-950 dark:text-white leading-[1.18]">
                {unit.title}
              </h1>

              <p className="text-[16px] leading-relaxed text-neutral-600 dark:text-neutral-400">
                {unit.subtitle}
              </p>
            </header>

            <ObjectivesBlock objectives={unit.deepDive.objectives} />

            <DefinitionBlock
              term={unit.deepDive.definition.term}
              statement={unit.deepDive.definition.statement}
              physicalInsight={unit.deepDive.definition.physicalInsight}
            />

            <section id="section-equations" className="scroll-mt-24 space-y-4">
              <h2 className="text-[19px] font-bold tracking-tight text-neutral-950 dark:text-white">
                Key Equations &amp; Variable Breakdown
              </h2>
              <div className="space-y-4">
                {unit.deepDive.keyEquations.map((eq, idx) => (
                  <EquationBlock
                    key={idx}
                    title={eq.title}
                    latex={eq.latex}
                    caption={eq.caption}
                    variables={eq.variables}
                  />
                ))}
              </div>
            </section>

            <DerivationBlock
              title={unit.deepDive.derivation.title}
              setup={unit.deepDive.derivation.setup}
              steps={unit.deepDive.derivation.steps}
            />

            <WorkedExampleBlock example={unit.deepDive.workedExample} />

            <PitfallCallout
              title={unit.deepDive.pitfall.title}
              trapDescription={unit.deepDive.pitfall.trapDescription}
              correctApproach={unit.deepDive.pitfall.correctApproach}
              cuetTip={unit.deepDive.pitfall.cuetTip}
            />

            <TakeawaysBlock takeaways={unit.deepDive.takeaways} />

            {/* Lesson Footer Actions */}
            <footer className="pt-6 border-t border-black/10 dark:border-white/10 flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => onPracticeChapter(unit.chapterId)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#12151C] text-neutral-800 dark:text-neutral-200 hover:border-[#4F46E5]/50 dark:hover:border-[#6366F1]/50 text-[13.5px] font-medium transition-colors whitespace-nowrap"
              >
                <Target className="w-4 h-4 text-[#4F46E5] dark:text-[#818CF8]" />
                <span>Practice {unit.chapterTitle}</span>
              </button>

              {nextUnit && (
                <button
                  type="button"
                  onClick={() => onOpenLesson(nextUnit.slug)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] dark:bg-[#6366F1] dark:hover:bg-[#4F46E5] text-white text-[13.5px] font-semibold transition-colors whitespace-nowrap"
                >
                  <span>Next Lesson: {nextUnit.title}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </footer>
          </article>

          {/* Right Sticky Formula Sheet & Personal Quick Notes */}
          <LessonSidebarRight slug={unit.slug} formulaSheet={unit.deepDive.formulaSheet} />
        </div>
      </div>
    </div>
  );
};
