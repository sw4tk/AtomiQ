import React from 'react';
import {
  Bookmark,
  Compass,
  Home,
  PanelLeftClose,
  PanelLeftOpen,
  RotateCcw,
  Target,
} from 'lucide-react';
import { AppRoute } from '../../hooks/useRouter';
import { useStudyStore } from '../../hooks/useStudyStore';
import { AtomiQLogo } from './AtomiQLogo';

interface SidebarProps {
  route: AppRoute;
  onNavigate: (route: AppRoute) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ route, onNavigate }) => {
  const { state, toggleSidebarCollapsed } = useStudyStore();
  const collapsed = state.sidebarCollapsed;
  const dueCount = state.wrongQuestionIds.length;
  const bookmarkCount = state.bookmarkedUnitIds.length + state.bookmarkedQuestionIds.length;

  const navItems: {
    key: 'learn' | 'home' | 'practice' | 'revision' | 'bookmarks';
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
    {
      key: 'bookmarks',
      label: 'Bookmarks',
      icon: Bookmark,
      target: { page: 'bookmarks' },
      count: bookmarkCount,
    },
  ];

  const isActive = (key: string) => {
    if (key === 'learn') return route.page === 'learn' || route.page === 'lesson';
    return route.page === key;
  };

  return (
    <aside
      aria-label="Primary sidebar"
      className={`hidden md:flex flex-col shrink-0 sticky top-0 h-screen border-r border-black/10 dark:border-white/10 bg-[#FFFFFF] dark:bg-[#0E1117] transition-[width] duration-200 ${
        collapsed ? 'w-[72px]' : 'w-[228px]'
      }`}
    >
      <div
        className={`flex items-center h-14 px-4 border-b border-black/10 dark:border-white/10 ${
          collapsed ? 'justify-center' : 'justify-between'
        }`}
      >
        <button
          type="button"
          onClick={() => onNavigate({ page: 'learn' })}
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6366F1] rounded-lg"
          aria-label="AtomiQ Learning Feed"
        >
          <AtomiQLogo compact={collapsed} />
        </button>
        {!collapsed && (
          <button
            type="button"
            onClick={toggleSidebarCollapsed}
            aria-label="Collapse sidebar"
            className="p-1.5 rounded-lg text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
          >
            <PanelLeftClose className="w-4 h-4" />
          </button>
        )}
      </div>

      <nav className="flex-1 py-4 px-2.5 space-y-1" aria-label="Main navigation">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.key);
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => onNavigate(item.target)}
              aria-current={active ? 'page' : undefined}
              title={collapsed ? item.label : undefined}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[14px] font-medium transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6366F1] ${
                collapsed ? 'justify-center' : 'justify-between'
              } ${
                active
                  ? 'bg-[#4F46E5]/10 text-[#4F46E5] dark:bg-[#6366F1]/15 dark:text-[#A5B4FC]'
                  : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-neutral-100 hover:bg-black/[0.04] dark:hover:bg-white/[0.05]'
              }`}
            >
              <span className="flex items-center gap-3 min-w-0">
                <Icon className="w-[18px] h-[18px] shrink-0" />
                {!collapsed && <span className="truncate">{item.label}</span>}
              </span>
              {!collapsed && item.count !== undefined && item.count > 0 && (
                <span
                  className={`text-xs font-mono-tabular ${
                    item.key === 'revision'
                      ? 'text-[#F43F5E]'
                      : 'text-neutral-500 dark:text-neutral-400'
                  }`}
                >
                  {item.count}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="p-3 border-t border-black/10 dark:border-white/10">
        {collapsed ? (
          <button
            type="button"
            onClick={toggleSidebarCollapsed}
            aria-label="Expand sidebar"
            className="w-full flex items-center justify-center p-2 rounded-lg text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
          >
            <PanelLeftOpen className="w-4 h-4" />
          </button>
        ) : (
          <div className="px-2 py-1 text-xs text-neutral-500 dark:text-neutral-400 space-y-1">
            <div className="flex items-center justify-between">
              <span>Marking Scheme</span>
              <span className="font-mono-tabular text-neutral-700 dark:text-neutral-300">
                +5 / −1
              </span>
            </div>
            <div className="text-[11px] text-neutral-400 dark:text-neutral-500">
              CUET (UG) · Science Stream
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};
