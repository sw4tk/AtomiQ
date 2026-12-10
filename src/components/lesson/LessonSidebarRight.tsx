import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { FormulaSheetItem } from '../../types/curriculum';
import { useStudyStore } from '../../hooks/useStudyStore';
import { MathText } from '../math/MathText';

interface LessonSidebarRightProps {
  slug: string;
  formulaSheet: FormulaSheetItem[];
}

export const LessonSidebarRight: React.FC<LessonSidebarRightProps> = ({
  slug,
  formulaSheet,
}) => {
  const { state, saveLessonNote } = useStudyStore();
  const noteValue = state.lessonNotes[slug] ?? '';
  const [savedIndicator, setSavedIndicator] = useState(false);

  const handleChangeNote = (value: string) => {
    saveLessonNote(slug, value);
    setSavedIndicator(true);
    window.clearTimeout((window as unknown as { __noteTimer?: number }).__noteTimer);
    (window as unknown as { __noteTimer?: number }).__noteTimer = window.setTimeout(
      () => setSavedIndicator(false),
      1500
    );
  };

  return (
    <aside
      aria-label="Formula sheet and personal notes"
      className="w-full xl:w-[296px] shrink-0 space-y-5 xl:sticky xl:top-[78px]"
    >
      {/* Compact Formula Sheet */}
      <section className="rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#12151C] p-5 space-y-3.5">
        <div className="flex items-center justify-between">
          <h2 className="text-[13.5px] font-semibold text-neutral-900 dark:text-neutral-100">
            Formula Sheet
          </h2>
          <span className="text-[11.5px] font-mono-tabular text-neutral-400 dark:text-neutral-500">
            {formulaSheet.length} items
          </span>
        </div>

        <div className="divide-y divide-black/[0.06] dark:divide-white/[0.06]">
          {formulaSheet.map((item, idx) => (
            <div key={idx} className="py-3 first:pt-1 last:pb-0 space-y-1.5">
              <div className="text-[12px] font-medium text-neutral-500 dark:text-neutral-400">
                {item.name}
              </div>
              <div className="text-[13px] text-neutral-950 dark:text-neutral-100 overflow-x-auto">
                <MathText>{`$${item.latex}$`}</MathText>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Personal Quick Notes Scratchpad */}
      <section className="rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#12151C] p-5 space-y-3">
        <div className="flex items-center justify-between">
          <label
            htmlFor={`lesson-note-${slug}`}
            className="text-[13.5px] font-semibold text-neutral-900 dark:text-neutral-100"
          >
            Personal Quick Notes
          </label>
          {savedIndicator ? (
            <span className="inline-flex items-center gap-1 text-[11.5px] text-[#059669] dark:text-[#10B981]">
              <Check className="w-3 h-3" />
              Saved
            </span>
          ) : (
            <span className="text-[11px] text-neutral-400 dark:text-neutral-500">
              Auto-saved locally
            </span>
          )}
        </div>

        <textarea
          id={`lesson-note-${slug}`}
          rows={5}
          value={noteValue}
          onChange={(e) => handleChangeNote(e.target.value)}
          placeholder="Jot down mnemonics, exam traps, or steps you want to revisit before CUET..."
          className="w-full resize-y rounded-xl border border-black/10 dark:border-white/10 bg-[#FAFAFA] dark:bg-[#181C26] px-3.5 py-2.5 text-[13px] leading-relaxed text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 dark:placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-[#6366F1]"
        />
      </section>
    </aside>
  );
};
