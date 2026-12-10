import React from 'react';

interface AtomiQLogoProps {
  compact?: boolean;
}

export const AtomiQLogo: React.FC<AtomiQLogoProps> = ({ compact = false }) => {
  return (
    <span className="inline-flex items-center gap-2.5 select-none whitespace-nowrap shrink-0">
      <svg
        width="26"
        height="26"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1.5"
          y="1.5"
          width="25"
          height="25"
          rx="7"
          className="fill-[#4F46E5]/10 stroke-[#4F46E5]/40 dark:fill-[#6366F1]/15 dark:stroke-[#6366F1]/45"
          strokeWidth="1.25"
        />
        <circle
          cx="14"
          cy="14"
          r="6.25"
          className="stroke-[#4F46E5] dark:stroke-[#818CF8]"
          strokeWidth="1.75"
        />
        <ellipse
          cx="14"
          cy="14"
          rx="10"
          ry="4"
          transform="rotate(-32 14 14)"
          className="stroke-[#0891B2] dark:stroke-[#22D3EE]"
          strokeWidth="1.25"
          strokeOpacity="0.85"
        />
        <circle cx="14" cy="14" r="2" className="fill-[#111318] dark:fill-white" />
        <path
          d="M18.2 18.2L21.5 21.5"
          className="stroke-[#4F46E5] dark:stroke-[#818CF8]"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
      </svg>
      {!compact && (
        <span className="text-[17px] font-bold tracking-tight text-[#111318] dark:text-[#F3F4F6]">
          Atomi<span className="text-[#4F46E5] dark:text-[#6366F1]">Q</span>
        </span>
      )}
    </span>
  );
};
