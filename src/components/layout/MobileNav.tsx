import React from 'react';
import { Compass, Home, RotateCcw, Target } from 'lucide-react';
import { AppRoute } from '../../hooks/useRouter';
import { useStudyStore } from '../../hooks/useStudyStore';

interface MobileNavProps {
  route: AppRoute;
  onNavigate: (route: AppRoute) => void;
}

export const MobileNav: React.FC<MobileNavProps> = ({ route, onNavigate }) => {
  const { state } = useStudyStore();
  const dueCount = state.wrongQuestionIds.length;

  const items: {
    key: 'learn' | 'home' | 'practice' | 'revision';
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    target: AppRoute;
    count?: number;
  }[] = [
    { key: 'learn', label: 'Learn', icon: Compass, target: { page: 'learn' } },
    { key: 'home', label: 'Home', icon: Home, target: { page: 'home' } },
    { key: 'practice', label: 'Practice', icon: Target, target: { page: 'practice' } },
    {
      key: 'revision',
      label: 'Revision',
      icon: RotateCcw,
      target: { page: 'revision', initialTab: 'mistakes' },
      count: dueCount,
    },
  ];

  const isActive = (key: string) => {
    if (key === 'learn') return route.page === 'learn' || route.page === 'lesson';
    if (key === 'revision') return route.page === 'revision' || route.page === 'bookmarks';
    return route.page === key;
  };

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 h-[60px] border-t border-black/10 dark:border-white/10 bg-[#FFFFFF]/95 dark:bg-[#0E1117]/95 backdrop-blur-md"
    >
      <div className="h-full grid grid-cols-4 px-2">
        {items.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.key);
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => onNavigate(item.target)}
              aria-current={active ? 'page' : undefined}
              className={`relative flex flex-col items-center justify-center gap-1 min-h-[44px] rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6366F1] ${
                active
                  ? 'text-[#4F46E5] dark:text-[#818CF8]'
                  : 'text-neutral-500 dark:text-neutral-400'
              }`}
            >
              <span className="relative">
                <Icon className="w-[19px] h-[19px]" />
                {item.count !== undefined && item.count > 0 && (
                  <span className="absolute -top-1.5 -right-2.5 text-[10px] font-mono-tabular font-semibold text-[#F43F5E]">
                    {item.count}
                  </span>
                )}
              </span>
              <span className="text-[11px] font-medium leading-none">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
