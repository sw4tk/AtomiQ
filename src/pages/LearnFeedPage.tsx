import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { LEARNING_UNITS } from '../data/seedCurriculum';
import { useStudyStore } from '../hooks/useStudyStore';
import { filterUnitsBySubject } from '../utils/scoring';
import { FeedCard } from '../components/feed/FeedCard';
import { FeedContextRail } from '../components/feed/FeedContextRail';

interface LearnFeedPageProps {
  focusSlug?: string;
  onOpenLessonFromFeed: (slug: string, currentScrollY: number) => void;
}

export const LearnFeedPage: React.FC<LearnFeedPageProps> = ({
  focusSlug,
  onOpenLessonFromFeed,
}) => {
  const { state, setLastViewedUnitSlug } = useStudyStore();

  const visibleUnits = useMemo(
    () => filterUnitsBySubject(LEARNING_UNITS, state.activeSubjectFilter),
    [state.activeSubjectFilter]
  );

  const [activeIndex, setActiveIndex] = useState<number>(() => {
    const targetSlug = focusSlug ?? state.lastViewedUnitSlug;
    const found = visibleUnits.findIndex((u) => u.slug === targetSlug);
    return found >= 0 ? found : 0;
  });

  const hasHandledFocusRef = useRef<string | undefined>(undefined);

  // Keep activeIndex valid when subject filter changes
  useEffect(() => {
    if (activeIndex >= visibleUnits.length) {
      setActiveIndex(0);
    }
  }, [visibleUnits.length, activeIndex]);

  const activeUnit = visibleUnits[activeIndex] ?? visibleUnits[0];

  // Record last viewed unit slug in study state
  useEffect(() => {
    if (activeUnit) {
      setLastViewedUnitSlug(activeUnit.slug);
    }
  }, [activeUnit, setLastViewedUnitSlug]);

  const scrollToUnitByIndex = useCallback(
    (targetIdx: number) => {
      const clamped = Math.max(0, Math.min(visibleUnits.length - 1, targetIdx));
      setActiveIndex(clamped);
      const targetUnit = visibleUnits[clamped];
      if (!targetUnit) return;
      const el = document.getElementById(`feed-unit-${targetUnit.slug}`);
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - 76;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      }
    },
    [visibleUnits]
  );

  const scrollToUnitBySlug = useCallback(
    (slug: string) => {
      const idx = visibleUnits.findIndex((u) => u.slug === slug);
      if (idx >= 0) {
        scrollToUnitByIndex(idx);
      }
    },
    [visibleUnits, scrollToUnitByIndex]
  );

  // Jump to requested focusSlug if navigated from Home / Search / Revision
  useEffect(() => {
    if (!focusSlug || hasHandledFocusRef.current === focusSlug) return;
    hasHandledFocusRef.current = focusSlug;
    const idx = visibleUnits.findIndex((u) => u.slug === focusSlug);
    if (idx >= 0) {
      setActiveIndex(idx);
      requestAnimationFrame(() => {
        const el = document.getElementById(`feed-unit-${focusSlug}`);
        if (el) {
          const y = el.getBoundingClientRect().top + window.scrollY - 76;
          window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
        }
      });
    }
  }, [focusSlug, visibleUnits]);

  // Track which card is currently centered while scrolling
  useEffect(() => {
    const cards = visibleUnits
      .map((u) => document.getElementById(`feed-unit-${u.slug}`))
      .filter((el): el is HTMLElement => Boolean(el));

    if (cards.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        let bestEntry: IntersectionObserverEntry | null = null;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            if (!bestEntry || entry.intersectionRatio > bestEntry.intersectionRatio) {
              bestEntry = entry;
            }
          }
        }
        if (bestEntry) {
          const slug = bestEntry.target.getAttribute('data-unit-slug');
          const idx = visibleUnits.findIndex((u) => u.slug === slug);
          if (idx >= 0) {
            setActiveIndex(idx);
          }
        }
      },
      { rootMargin: '-18% 0px -45% 0px', threshold: [0.15, 0.4, 0.7] }
    );

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, [visibleUnits]);

  // Keyboard navigation: ArrowDown/J, ArrowUp/K, L for Learn Deeper
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.key === 'ArrowDown' || e.key === 'j' || e.key === 'J') {
        e.preventDefault();
        if (activeIndex < visibleUnits.length - 1) {
          scrollToUnitByIndex(activeIndex + 1);
        }
      } else if (e.key === 'ArrowUp' || e.key === 'k' || e.key === 'K') {
        e.preventDefault();
        if (activeIndex > 0) {
          scrollToUnitByIndex(activeIndex - 1);
        }
      } else if ((e.key === 'l' || e.key === 'L') && activeUnit) {
        e.preventDefault();
        onOpenLessonFromFeed(activeUnit.slug, window.scrollY);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, visibleUnits.length, activeUnit, scrollToUnitByIndex, onOpenLessonFromFeed]);

  if (!activeUnit) {
    return (
      <div className="max-w-[680px] mx-auto py-16 text-center text-sm text-neutral-500 dark:text-neutral-400">
        No learning units match this filter.
      </div>
    );
  }

  return (
    <div className="max-w-[1060px] mx-auto px-4 md:px-6 pt-5 pb-24 md:pb-16 flex items-start justify-center gap-8">
      {/* Center Focused Learning Feed Column */}
      <div className="w-full max-w-[680px] space-y-6">
        {/* Compact Feed Header & Prev/Next controls */}
        <div className="flex items-center justify-between gap-4">
          <div className="min-w-0">
            <h1 className="text-[15px] font-semibold text-neutral-900 dark:text-neutral-100 truncate">
              Syllabus Learning Feed
            </h1>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 font-mono-tabular mt-0.5">
              Unit {activeIndex + 1} of {visibleUnits.length} · {activeUnit.chapterTitle}
            </p>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              disabled={activeIndex === 0}
              onClick={() => scrollToUnitByIndex(activeIndex - 1)}
              aria-label="Previous learning unit"
              className="w-9 h-9 flex items-center justify-center rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#12151C] text-neutral-700 dark:text-neutral-300 hover:border-black/25 dark:hover:border-white/25 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronUp className="w-4 h-4" />
            </button>
            <button
              type="button"
              disabled={activeIndex >= visibleUnits.length - 1}
              onClick={() => scrollToUnitByIndex(activeIndex + 1)}
              aria-label="Next learning unit"
              className="w-9 h-9 flex items-center justify-center rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#12151C] text-neutral-700 dark:text-neutral-300 hover:border-black/25 dark:hover:border-white/25 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Sequential Concept Cards */}
        <div className="space-y-6">
          {visibleUnits.map((unit, idx) => (
            <FeedCard
              key={unit.id}
              unit={unit}
              index={idx}
              totalVisible={visibleUnits.length}
              isActive={idx === activeIndex}
              hasNext={idx < visibleUnits.length - 1}
              onActivate={() => setActiveIndex(idx)}
              onLearnDeeper={(slug) => onOpenLessonFromFeed(slug, window.scrollY)}
              onNextUnit={() => {
                if (idx < visibleUnits.length - 1) {
                  scrollToUnitByIndex(idx + 1);
                } else {
                  scrollToUnitByIndex(0);
                }
              }}
            />
          ))}
        </div>
      </div>

      {/* Right Contextual Rail */}
      <FeedContextRail
        activeUnit={activeUnit}
        visibleUnits={visibleUnits}
        onSelectUnit={scrollToUnitBySlug}
      />
    </div>
  );
};
