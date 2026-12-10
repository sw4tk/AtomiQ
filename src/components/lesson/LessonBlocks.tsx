import React, { useState } from 'react';
import {
  AlertTriangle,
  Check,
  ChevronRight,
  Copy,
  Eye,
  RotateCcw,
} from 'lucide-react';
import {
  DerivationStep,
  VariableLegendItem,
  WorkedExampleFull,
} from '../../types/curriculum';
import { MathText } from '../math/MathText';

/* 1. ObjectivesBlock */
interface ObjectivesBlockProps {
  objectives: string[];
}

export const ObjectivesBlock: React.FC<ObjectivesBlockProps> = ({ objectives }) => (
  <section
    id="section-objectives"
    className="scroll-mt-24 rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#12151C] p-5 sm:p-6 space-y-3.5"
  >
    <h2 className="text-[14px] font-semibold text-neutral-900 dark:text-neutral-100">
      Learning Objectives
    </h2>
    <ul className="space-y-2.5 text-[14.5px] leading-relaxed text-neutral-700 dark:text-neutral-300">
      {objectives.map((item, idx) => (
        <li key={idx} className="flex items-start gap-3">
          <span className="mt-1 w-5 h-5 shrink-0 rounded-md bg-[#4F46E5]/10 dark:bg-[#6366F1]/15 text-[#4F46E5] dark:text-[#A5B4FC] flex items-center justify-center text-[11px] font-mono-tabular font-semibold">
            {idx + 1}
          </span>
          <span>
            <MathText>{item}</MathText>
          </span>
        </li>
      ))}
    </ul>
  </section>
);

/* 2. DefinitionBlock */
interface DefinitionBlockProps {
  term: string;
  statement: string;
  physicalInsight: string;
}

export const DefinitionBlock: React.FC<DefinitionBlockProps> = ({
  term,
  statement,
  physicalInsight,
}) => (
  <section id="section-definition" className="scroll-mt-24 space-y-4">
    <h2 className="text-[19px] font-bold tracking-tight text-neutral-950 dark:text-white">
      {term}
    </h2>
    <div className="rounded-2xl border border-[#4F46E5]/20 dark:border-[#6366F1]/25 bg-[#4F46E5]/[0.04] dark:bg-[#6366F1]/[0.06] p-5 sm:p-6 space-y-3">
      <p className="text-[15.5px] leading-[1.7] text-neutral-900 dark:text-neutral-100 font-medium">
        <MathText>{statement}</MathText>
      </p>
      <div className="pt-3 border-t border-[#4F46E5]/15 dark:border-[#6366F1]/20 text-[14px] leading-[1.68] text-neutral-600 dark:text-neutral-300">
        <span className="font-semibold text-[#4F46E5] dark:text-[#22D3EE]">
          Physical Intuition:{' '}
        </span>
        <MathText>{physicalInsight}</MathText>
      </div>
    </div>
  </section>
);

/* 3. EquationBlock */
interface EquationBlockProps {
  title: string;
  latex: string;
  caption: string;
  variables: VariableLegendItem[];
}

export const EquationBlock: React.FC<EquationBlockProps> = ({
  title,
  latex,
  caption,
  variables,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopyLatex = async () => {
    try {
      await navigator.clipboard.writeText(latex);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div className="rounded-2xl border border-black/10 dark:border-white/10 bg-[#F4F5F7] dark:bg-[#181C26] p-5 sm:p-6 space-y-4">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-[14px] font-semibold text-neutral-900 dark:text-neutral-100">
          {title}
        </h3>
        <button
          type="button"
          onClick={handleCopyLatex}
          aria-label={`Copy LaTeX for ${title}`}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-black/10 dark:border-white/10 bg-white dark:bg-[#12151C] text-xs font-medium text-neutral-600 dark:text-neutral-300 hover:text-neutral-950 dark:hover:text-white transition-colors whitespace-nowrap"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-[#10B981]" />
              <span className="text-[#059669] dark:text-[#10B981]">Copied LaTeX</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Copy LaTeX</span>
            </>
          )}
        </button>
      </div>

      <div className="py-2 text-neutral-950 dark:text-white">
        <MathText block>{latex}</MathText>
      </div>

      <p className="text-xs text-center text-neutral-500 dark:text-neutral-400">
        <MathText>{caption}</MathText>
      </p>

      {variables.length > 0 && (
        <div className="pt-3.5 border-t border-black/[0.08] dark:border-white/[0.08] grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2">
          {variables.map((v, idx) => (
            <div
              key={idx}
              className="flex items-baseline gap-2 text-[13px] text-neutral-700 dark:text-neutral-300"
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
      )}
    </div>
  );
};

/* 4. DerivationBlock (Interactive Step-by-Step Reveal) */
interface DerivationBlockProps {
  title: string;
  setup: string;
  steps: DerivationStep[];
}

export const DerivationBlock: React.FC<DerivationBlockProps> = ({
  title,
  setup,
  steps,
}) => {
  const [revealedCount, setRevealedCount] = useState(1);
  const allRevealed = revealedCount >= steps.length;

  return (
    <section id="section-derivation" className="scroll-mt-24 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-[19px] font-bold tracking-tight text-neutral-950 dark:text-white">
            {title}
          </h2>
          <p className="text-xs font-mono-tabular text-neutral-500 dark:text-neutral-400 mt-1">
            Showing {revealedCount} of {steps.length} derivation steps
          </p>
        </div>

        <div className="flex items-center gap-2">
          {!allRevealed ? (
            <button
              type="button"
              onClick={() => setRevealedCount(steps.length)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-black/10 dark:border-white/10 text-xs font-medium text-neutral-700 dark:text-neutral-300 hover:bg-black/5 dark:hover:bg-white/5 transition-colors whitespace-nowrap"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Reveal all</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setRevealedCount(1)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-black/10 dark:border-white/10 text-xs font-medium text-neutral-700 dark:text-neutral-300 hover:bg-black/5 dark:hover:bg-white/5 transition-colors whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset steps</span>
            </button>
          )}
        </div>
      </div>

      <div className="rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#12151C] p-5 sm:p-6 space-y-5">
        <p className="text-[14.5px] leading-relaxed text-neutral-600 dark:text-neutral-300">
          <MathText>{setup}</MathText>
        </p>

        <ol className="space-y-4">
          {steps.slice(0, revealedCount).map((step, idx) => (
            <li
              key={idx}
              className="rounded-[14px] border border-black/[0.08] dark:border-white/[0.08] bg-[#FAFAFA] dark:bg-[#181C26]/70 p-4 sm:p-5 space-y-3"
            >
              <div className="flex items-center gap-2.5">
                <span className="text-xs font-mono-tabular font-semibold text-[#4F46E5] dark:text-[#818CF8]">
                  Step {String(idx + 1).padStart(2, '0')}
                </span>
                <span aria-hidden="true" className="text-neutral-400 dark:text-neutral-600">
                  ·
                </span>
                <h3 className="text-[14px] font-semibold text-neutral-900 dark:text-neutral-100">
                  <MathText>{step.title}</MathText>
                </h3>
              </div>
              <p className="text-[14px] leading-relaxed text-neutral-600 dark:text-neutral-300">
                <MathText>{step.explanation}</MathText>
              </p>
              <div className="pt-1 text-neutral-950 dark:text-white">
                <MathText block>{step.latex}</MathText>
              </div>
            </li>
          ))}
        </ol>

        {!allRevealed && (
          <button
            type="button"
            onClick={() => setRevealedCount((c) => Math.min(steps.length, c + 1))}
            className="w-full py-3 px-4 rounded-xl border border-[#4F46E5]/30 dark:border-[#6366F1]/35 bg-[#4F46E5]/[0.06] dark:bg-[#6366F1]/10 hover:bg-[#4F46E5]/[0.12] dark:hover:bg-[#6366F1]/20 text-[#4F46E5] dark:text-[#A5B4FC] text-[13.5px] font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
          >
            <span>
              Reveal Step {revealedCount + 1}: {steps[revealedCount].title}
            </span>
            <ChevronRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </section>
  );
};

/* 5. WorkedExampleBlock */
interface WorkedExampleBlockProps {
  example: WorkedExampleFull;
}

export const WorkedExampleBlock: React.FC<WorkedExampleBlockProps> = ({ example }) => {
  const [showSolution, setShowSolution] = useState(true);

  return (
    <section id="section-example" className="scroll-mt-24 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-xs text-neutral-500 dark:text-neutral-400">
            Worked NCERT / CUET Numerical · {example.difficulty}
          </div>
          <h2 className="text-[19px] font-bold tracking-tight text-neutral-950 dark:text-white mt-0.5">
            {example.title}
          </h2>
        </div>
        <button
          type="button"
          onClick={() => setShowSolution((s) => !s)}
          aria-expanded={showSolution}
          className="px-3 py-1.5 rounded-lg border border-black/10 dark:border-white/10 text-xs font-medium text-neutral-700 dark:text-neutral-300 hover:bg-black/5 dark:hover:bg-white/5 transition-colors whitespace-nowrap"
        >
          {showSolution ? 'Hide solution' : 'Show solution'}
        </button>
      </div>

      <div className="rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#12151C] p-5 sm:p-6 space-y-5">
        <p className="text-[15px] leading-[1.7] text-neutral-900 dark:text-neutral-100">
          <MathText>{example.problemStatement}</MathText>
        </p>

        <div className="text-[13.5px] leading-relaxed text-neutral-600 dark:text-neutral-400">
          <span className="font-semibold text-neutral-800 dark:text-neutral-200">Strategy: </span>
          <MathText>{example.strategy}</MathText>
        </div>

        {showSolution && (
          <div className="pt-4 border-t border-black/[0.08] dark:border-white/[0.08] space-y-4">
            {example.steps.map((step, idx) => (
              <div key={idx} className="space-y-2">
                <div className="text-[13.5px] font-semibold text-neutral-900 dark:text-neutral-100">
                  {idx + 1}. {step.label}
                </div>
                <p className="text-[14px] leading-relaxed text-neutral-600 dark:text-neutral-300">
                  <MathText>{step.detail}</MathText>
                </p>
                {step.latex && (
                  <div className="rounded-xl bg-[#F4F5F7] dark:bg-[#181C26] px-4 py-3 text-neutral-950 dark:text-white">
                    <MathText block>{step.latex}</MathText>
                  </div>
                )}
              </div>
            ))}
            <div className="rounded-xl border border-[#10B981]/30 bg-[#10B981]/[0.07] px-4 py-3 text-[14px] font-medium text-neutral-950 dark:text-white">
              <span className="text-[#059669] dark:text-[#10B981] font-semibold mr-1.5">
                Final Answer:
              </span>
              <MathText>{example.answer}</MathText>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

/* 6. PitfallCallout */
interface PitfallCalloutProps {
  title: string;
  trapDescription: string;
  correctApproach: string;
  cuetTip: string;
}

export const PitfallCallout: React.FC<PitfallCalloutProps> = ({
  title,
  trapDescription,
  correctApproach,
  cuetTip,
}) => (
  <section
    id="section-pitfall"
    className="scroll-mt-24 rounded-2xl border border-[#F43F5E]/30 bg-[#F43F5E]/[0.05] dark:bg-[#F43F5E]/[0.07] p-5 sm:p-6 space-y-3.5"
  >
    <div className="flex items-center gap-2 text-[#E11D48] dark:text-[#FB7185] text-xs font-semibold">
      <AlertTriangle className="w-4 h-4 shrink-0" />
      <span>CUET Negative-Marking Trap (−1 Alert)</span>
    </div>
    <h2 className="text-[17px] font-bold text-neutral-950 dark:text-white leading-snug">
      <MathText>{title}</MathText>
    </h2>
    <p className="text-[14.5px] leading-relaxed text-neutral-700 dark:text-neutral-300">
      <MathText>{trapDescription}</MathText>
    </p>
    <div className="pt-3 border-t border-[#F43F5E]/20 space-y-2 text-[14px] leading-relaxed">
      <p className="text-neutral-800 dark:text-neutral-200">
        <span className="font-semibold text-[#059669] dark:text-[#10B981]">Correct rule: </span>
        <MathText>{correctApproach}</MathText>
      </p>
      <p className="text-neutral-600 dark:text-neutral-300">
        <span className="font-semibold text-neutral-900 dark:text-white">Exam tip: </span>
        <MathText>{cuetTip}</MathText>
      </p>
    </div>
  </section>
);

/* 7. TakeawaysBlock */
interface TakeawaysBlockProps {
  takeaways: string[];
}

export const TakeawaysBlock: React.FC<TakeawaysBlockProps> = ({ takeaways }) => (
  <section
    id="section-takeaways"
    className="scroll-mt-24 rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#12151C] p-5 sm:p-6 space-y-3.5"
  >
    <h2 className="text-[16px] font-bold text-neutral-950 dark:text-white">
      Key Revision Takeaways
    </h2>
    <ul className="space-y-2.5 text-[14.5px] leading-relaxed text-neutral-700 dark:text-neutral-300">
      {takeaways.map((point, idx) => (
        <li key={idx} className="flex items-start gap-2.5">
          <Check className="w-4 h-4 mt-1 shrink-0 text-[#059669] dark:text-[#10B981]" />
          <span>
            <MathText>{point}</MathText>
          </span>
        </li>
      ))}
    </ul>
  </section>
);
