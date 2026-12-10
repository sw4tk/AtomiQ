import React from 'react';
import { Moon, Search, Sun } from 'lucide-react';
import { SubjectFilter } from '../../types/curriculum';
import { useStudyStore } from '../../hooks/useStudyStore';
import { AtomiQLogo } from './AtomiQLogo';
import { AppRoute } from '../../hooks/useRouter';

interface TopBarProps {
  onOpenSearch: () => void;
  onNavigate: (route: AppRoute) => void;
}

const SUBJECT_FILTERS: { value: SubjectFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'physics', label: 'Physics' },
  { value: 'mathematics', label: 'Mathematics' },
];

export const TopBar: React.FC<TopBarProps> = ({ onOpenSearch, onNavigate }) => {
  const { state, setSubjectFilter, toggleTheme } = useStudyStore();

  return (
    <header className="sticky top-0 z-30 h-[54px] md:h-14 border-b border-black/10 dark:border-white/10 bg-[#FAFAFA]/90 dark:bg-[#0B0D11]/90 backdrop-blur-md">
      <div className="h-full max-w-[1360px] mx-auto px-3 sm:px-4 md:px-6 flex items-center justify-between gap-2 sm:gap-4">
        {/* Left Zone: Mobile logo or quiet desktop exam context */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'learn' })}
            className="md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6366F1] rounded-lg"
            aria-label="AtomiQ Home"
          >
            <span className="sm:hidden">
              <AtomiQLogo compact />
            </span>
            <span className="hidden sm:inline-flex">
              <AtomiQLogo />
            </span>
          </button>
          <div className="hidden md:flex items-center gap-2 text-[13px] text-neutral-600 dark:text-neutral-400 whitespace-nowrap">
            <span className="font-semibold text-neutral-900 dark:text-neutral-100">CUET UG</span>
            <span aria-hidden="true" className="text-neutral-400 dark:text-neutral-600">
              ·
            </span>
            <span>Science</span>
          </div>
        </div>

        {/* Center Zone: Interactive Subject Filter Segmented Control */}
        <div
          role="group"
          aria-label="Filter curriculum by subject"
          className="flex items-center p-0.5 rounded-xl bg-black/[0.05] dark:bg-white/[0.06] border border-black/[0.06] dark:border-white/[0.08] min-w-0"
        >
          {SUBJECT_FILTERS.map((opt) => {
            const active = state.activeSubjectFilter === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => setSubjectFilter(opt.value)}
                aria-pressed={active}
                className={`px-2.5 sm:px-3 py-1.5 text-[11.5px] sm:text-xs font-medium rounded-[10px] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6366F1] ${
                  active
                    ? 'bg-white dark:bg-[#181C26] text-neutral-950 dark:text-white shadow-xs'
                    : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-neutral-200'
                }`}
              >
                {opt.value === 'mathematics' ? (
                  <>
                    <span className="sm:hidden">Math</span>
                    <span className="hidden sm:inline">Mathematics</span>
                  </>
                ) : (
                  opt.label
                )}
              </button>
            );
          })}
        </div>

        {/* Right Zone: Search Trigger & Dark/Light Theme Toggle */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search curriculum topics"
            className="flex items-center justify-center gap-2 h-9 w-9 sm:w-auto sm:px-3 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#12151C] text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white hover:border-black/20 dark:hover:border-white/20 transition-colors text-xs whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6366F1]"
          >
            <Search className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden lg:inline">Search topics</span>
            <kbd className="hidden lg:inline-block ml-1 text-[11px] font-mono-tabular text-neutral-400 dark:text-neutral-500">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={state.theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="w-9 h-9 flex items-center justify-center rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#12151C] text-neutral-700 dark:text-neutral-300 hover:text-neutral-950 dark:hover:text-white hover:border-black/20 dark:hover:border-white/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6366F1]"
          >
            {state.theme === 'dark' ? (
              <Sun className="w-4 h-4" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
