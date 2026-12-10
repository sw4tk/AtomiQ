import React, { useMemo } from 'react';
import katex from 'katex';
import { parseMathSegments } from '../../utils/mathParser';

interface MathTextProps {
  children: string;
  className?: string;
  block?: boolean;
}

function renderLatex(latex: string, displayMode: boolean): string {
  try {
    return katex.renderToString(latex, {
      displayMode,
      throwOnError: false,
      strict: 'ignore',
      trust: false,
    });
  } catch {
    return latex;
  }
}

/**
 * Renders prose mixed with inline `$ ... $` and display `$$ ... $$` LaTeX expressions via KaTeX.
 * When `block` is true, treats the entire `children` string as a standalone display equation.
 */
export const MathText: React.FC<MathTextProps> = ({ children, className = '', block = false }) => {
  const rendered = useMemo(() => {
    if (block) {
      return [{ type: 'display' as const, html: renderLatex(children, true) }];
    }
    return parseMathSegments(children).map((segment) => {
      if (segment.type === 'text') {
        return { type: 'text' as const, text: segment.content };
      }
      return {
        type: segment.type,
        html: renderLatex(segment.content, segment.type === 'display'),
      };
    });
  }, [children, block]);

  if (block) {
    return (
      <div
        className={`w-full overflow-x-auto py-1 text-center ${className}`}
        dangerouslySetInnerHTML={{ __html: rendered[0]?.html ?? '' }}
      />
    );
  }

  return (
    <span className={className}>
      {rendered.map((part, index) => {
        if (part.type === 'text') {
          return <React.Fragment key={index}>{part.text}</React.Fragment>;
        }
        if (part.type === 'display') {
          return (
            <span
              key={index}
              className="my-3 block w-full overflow-x-auto py-1 text-center"
              dangerouslySetInnerHTML={{ __html: part.html }}
            />
          );
        }
        return (
          <span
            key={index}
            className="inline align-baseline"
            dangerouslySetInnerHTML={{ __html: part.html }}
          />
        );
      })}
    </span>
  );
};
