import React, { useEffect, useState } from 'react';
import { StudyProvider } from './hooks/useStudyStore';
import { useRouter } from './hooks/useRouter';
import { Sidebar } from './components/layout/Sidebar';
import { TopBar } from './components/layout/TopBar';
import { MobileNav } from './components/layout/MobileNav';
import { SearchModal } from './components/layout/SearchModal';
import { LearnFeedPage } from './pages/LearnFeedPage';
import { LessonPage } from './pages/LessonPage';
import { HomePage } from './pages/HomePage';
import { PracticePage } from './pages/PracticePage';
import { RevisionWorkspacePage } from './pages/RevisionWorkspacePage';

const AtomiQShell: React.FC = () => {
  const {
    route,
    navigate,
    openLessonFromFeed,
    returnToFeed,
    jumpToFeedUnit,
  } = useRouter();
  const [searchOpen, setSearchOpen] = useState(false);

  // Global Cmd+K / Ctrl+K shortcut for Quick Search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen flex bg-[#FAFAFA] dark:bg-[#0B0D11] text-[#111318] dark:text-[#F3F4F6] transition-colors duration-200">
      {/* Desktop Left Sidebar */}
      <Sidebar route={route} onNavigate={navigate} />

      {/* Right Main Column */}
      <div className="flex-1 flex flex-col min-w-0">
        <TopBar onOpenSearch={() => setSearchOpen(true)} onNavigate={navigate} />

        <main className="flex-1 min-w-0">
          {route.page === 'learn' && (
            <LearnFeedPage
              focusSlug={route.focusSlug}
              onOpenLessonFromFeed={openLessonFromFeed}
            />
          )}

          {route.page === 'lesson' && (
            <LessonPage
              slug={route.slug}
              onBackToFeed={returnToFeed}
              onOpenLesson={(slug) => navigate({ page: 'lesson', slug })}
              onPracticeChapter={(chapterId) =>
                navigate({ page: 'practice', initialChapterId: chapterId })
              }
            />
          )}

          {route.page === 'home' && (
            <HomePage
              onJumpToFeedUnit={jumpToFeedUnit}
              onOpenLesson={(slug) => navigate({ page: 'lesson', slug })}
              onOpenPractice={(chapterId) =>
                navigate({ page: 'practice', initialChapterId: chapterId })
              }
              onOpenRevision={() =>
                navigate({ page: 'revision', initialTab: 'mistakes' })
              }
            />
          )}

          {route.page === 'practice' && (
            <PracticePage
              initialChapterId={route.initialChapterId}
              onReviewConcept={(slug) => navigate({ page: 'lesson', slug })}
            />
          )}

          {(route.page === 'revision' || route.page === 'bookmarks') && (
            <RevisionWorkspacePage
              initialTab={
                route.page === 'bookmarks' ? 'bookmarks' : route.initialTab ?? 'mistakes'
              }
              onJumpToFeedUnit={jumpToFeedUnit}
              onOpenLesson={(slug) => navigate({ page: 'lesson', slug })}
              onOpenPractice={() => navigate({ page: 'practice' })}
            />
          )}
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <MobileNav route={route} onNavigate={navigate} />

      {/* Quick Search Modal */}
      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectFeedUnit={(slug) => jumpToFeedUnit(slug)}
        onSelectLesson={(slug) => navigate({ page: 'lesson', slug })}
      />
    </div>
  );
};

export default function App() {
  return (
    <StudyProvider>
      <AtomiQShell />
    </StudyProvider>
  );
}
