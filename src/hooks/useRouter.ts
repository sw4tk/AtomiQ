import { useCallback, useEffect, useRef, useState } from 'react';

export type AppRoute =
  | { page: 'learn'; focusSlug?: string }
  | { page: 'lesson'; slug: string; fromFeed?: boolean }
  | { page: 'home' }
  | { page: 'practice'; initialSubject?: 'all' | 'physics' | 'mathematics'; initialChapterId?: string }
  | { page: 'revision'; initialTab?: 'mistakes' | 'bookmarks' | 'mastered' }
  | { page: 'bookmarks' };

function parsePathname(pathname: string): AppRoute {
  const clean = pathname.replace(/\/+$/, '') || '/learn';
  if (clean === '/' || clean === '/learn') {
    return { page: 'learn' };
  }
  if (clean.startsWith('/lesson/')) {
    const slug = decodeURIComponent(clean.slice('/lesson/'.length));
    return { page: 'lesson', slug };
  }
  if (clean === '/home') {
    return { page: 'home' };
  }
  if (clean === '/practice') {
    return { page: 'practice' };
  }
  if (clean === '/revision') {
    return { page: 'revision', initialTab: 'mistakes' };
  }
  if (clean === '/bookmarks') {
    return { page: 'bookmarks' };
  }
  return { page: 'learn' };
}

function routeToPath(route: AppRoute): string {
  switch (route.page) {
    case 'learn':
      return '/learn';
    case 'lesson':
      return `/lesson/${encodeURIComponent(route.slug)}`;
    case 'home':
      return '/home';
    case 'practice':
      return '/practice';
    case 'revision':
      return '/revision';
    case 'bookmarks':
      return '/bookmarks';
  }
}

export interface FeedReturnSnapshot {
  scrollY: number;
  activeUnitSlug: string;
}

export function useRouter() {
  const [route, setRoute] = useState<AppRoute>(() =>
    typeof window !== 'undefined' ? parsePathname(window.location.pathname) : { page: 'learn' }
  );
  const feedSnapshotRef = useRef<FeedReturnSnapshot | null>(null);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(parsePathname(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((nextRoute: AppRoute) => {
    const path = routeToPath(nextRoute);
    if (window.location.pathname !== path) {
      window.history.pushState(null, '', path);
    }
    setRoute(nextRoute);
    if (nextRoute.page !== 'learn') {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, []);

  const openLessonFromFeed = useCallback(
    (slug: string, currentScrollY: number) => {
      feedSnapshotRef.current = {
        scrollY: currentScrollY,
        activeUnitSlug: slug,
      };
      navigate({ page: 'lesson', slug, fromFeed: true });
    },
    [navigate]
  );

  const returnToFeed = useCallback(
    (fallbackSlug?: string) => {
      const snapshot = feedSnapshotRef.current;
      const targetSlug = snapshot?.activeUnitSlug ?? fallbackSlug;
      const path = '/learn';
      if (window.location.pathname !== path) {
        window.history.pushState(null, '', path);
      }
      setRoute({ page: 'learn', focusSlug: targetSlug });

      if (snapshot) {
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            window.scrollTo({ top: snapshot.scrollY, behavior: 'instant' as ScrollBehavior });
          });
        });
      }
    },
    []
  );

  const jumpToFeedUnit = useCallback(
    (slug: string) => {
      feedSnapshotRef.current = null;
      const path = '/learn';
      if (window.location.pathname !== path) {
        window.history.pushState(null, '', path);
      }
      setRoute({ page: 'learn', focusSlug: slug });
    },
    []
  );

  return {
    route,
    navigate,
    openLessonFromFeed,
    returnToFeed,
    jumpToFeedUnit,
    feedSnapshotRef,
  };
}
