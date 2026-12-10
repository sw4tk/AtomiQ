import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, BookOpen, Search, X } from 'lucide-react';
import { LEARNING_UNITS } from '../../data/seedCurriculum';
import { searchCurriculumUnits } from '../../utils/scoring';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onSelectFeedUnit: (slug: string) => void;
  onSelectLesson: (slug: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  open,
  onClose,
  onSelectFeedUnit,
  onSelectLesson,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  const matches = useMemo(() => searchCurriculumUnits(LEARNING_UNITS, query), [query]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search CUET curriculum"
      className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4 bg-black/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[580px] rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#12151C] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 h-13 border-b border-black/10 dark:border-white/10">
          <Search className="w-4 h-4 text-neutral-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search concepts, equations, or chapters (e.g. Gauss, Dielectric, Adjoint)..."
            aria-label="Search curriculum topics"
            className="flex-1 bg-transparent text-sm text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 dark:placeholder:text-neutral-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[380px] overflow-y-auto divide-y divide-black/[0.06] dark:divide-white/[0.06]">
          {matches.length === 0 ? (
            <div className="px-6 py-10 text-center text-sm text-neutral-500 dark:text-neutral-400">
              No matching concepts for &ldquo;{query}&rdquo;. Try searching Electrostatics, Dipole, or Matrices.
            </div>
          ) : (
            matches.map((unit) => (
              <div
                key={unit.id}
                className="px-4 py-3 flex items-center justify-between gap-4 hover:bg-black/[0.025] dark:hover:bg-white/[0.03] transition-colors"
              >
                <button
                  type="button"
                  onClick={() => {
                    onSelectFeedUnit(unit.slug);
                    onClose();
                  }}
                  className="flex-1 text-left min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6366F1] rounded-lg"
                >
                  <div className="text-[12px] text-neutral-500 dark:text-neutral-400 flex items-center gap-1.5">
                    <span>{unit.subjectName}</span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{unit.chapterTitle}</span>
                  </div>
                  <div className="text-[14px] font-semibold text-neutral-900 dark:text-neutral-100 truncate mt-0.5">
                    {unit.title}
                  </div>
                </button>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      onSelectFeedUnit(unit.slug);
                      onClose();
                    }}
                    className="px-2.5 py-1.5 text-xs font-medium rounded-lg text-neutral-700 dark:text-neutral-300 hover:bg-black/5 dark:hover:bg-white/10 transition-colors whitespace-nowrap"
                  >
                    Feed
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectLesson(unit.slug);
                      onClose();
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-lg bg-[#4F46E5]/10 text-[#4F46E5] dark:bg-[#6366F1]/15 dark:text-[#A5B4FC] hover:bg-[#4F46E5]/20 dark:hover:bg-[#6366F1]/25 transition-colors whitespace-nowrap"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Deep Dive</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
