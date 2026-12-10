export type MathSegmentType = 'text' | 'inline' | 'display';

export interface MathSegment {
  type: MathSegmentType;
  content: string;
}

/**
 * Splits a string containing LaTeX delimiters (`$$...$$` for display math and `$...$` for inline math)
 * into structured segments while respecting escaped dollar signs (`\$`).
 */
export function parseMathSegments(input: string): MathSegment[] {
  if (!input) return [];

  const segments: MathSegment[] = [];
  let buffer = '';
  let i = 0;

  const flushText = () => {
    if (buffer.length > 0) {
      segments.push({ type: 'text', content: buffer });
      buffer = '';
    }
  };

  while (i < input.length) {
    // Handle escaped dollar sign
    if (input[i] === '\\' && input[i + 1] === '$') {
      buffer += '$';
      i += 2;
      continue;
    }

    // Handle display math $$...$$
    if (input[i] === '$' && input[i + 1] === '$') {
      const closingIndex = findClosingDelimiter(input, i + 2, '$$');
      if (closingIndex !== -1) {
        flushText();
        const latex = input.slice(i + 2, closingIndex).trim();
        if (latex.length > 0) {
          segments.push({ type: 'display', content: latex });
        }
        i = closingIndex + 2;
        continue;
      }
    }

    // Handle inline math $...$
    if (input[i] === '$') {
      const closingIndex = findClosingDelimiter(input, i + 1, '$');
      if (closingIndex !== -1) {
        flushText();
        const latex = input.slice(i + 1, closingIndex).trim();
        if (latex.length > 0) {
          segments.push({ type: 'inline', content: latex });
        }
        i = closingIndex + 1;
        continue;
      }
    }

    buffer += input[i];
    i += 1;
  }

  flushText();
  return segments;
}

function findClosingDelimiter(input: string, startIndex: number, delimiter: '$' | '$$'): number {
  let idx = startIndex;
  while (idx < input.length) {
    if (input[idx] === '\\' && input[idx + 1] === '$') {
      idx += 2;
      continue;
    }
    if (delimiter === '$$') {
      if (input[idx] === '$' && input[idx + 1] === '$') {
        return idx;
      }
    } else if (input[idx] === '$' && input[idx + 1] !== '$') {
      return idx;
    }
    idx += 1;
  }
  return -1;
}
