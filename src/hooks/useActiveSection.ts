import { useState, useEffect, useCallback } from 'react';

export const PAGE_SECTION_IDS = [
  'top',
  'narrative',
  'experience',
  'works',
  'capabilities',
  'professional-experience',
  'contact',
] as const;

export type PageSectionId = (typeof PAGE_SECTION_IDS)[number];

export const SECTION_TO_PATH: Record<PageSectionId, string> = {
  top: '/',
  narrative: '/education',
  experience: '/leadership',
  works: '/research',
  capabilities: '/skills',
  'professional-experience': '/experience',
  contact: '/contact',
};

export const PATH_TO_SECTION: Record<string, PageSectionId> = {
  '/': 'top',
  '/education': 'narrative',
  '/leadership': 'experience',
  '/research': 'works',
  '/skills': 'capabilities',
  '/experience': 'professional-experience',
  '/contact': 'contact',
};

/**
 * Deterministic scroll-spy + clean SPA route mapping (`/`, `/education`,
 * `/leadership`, `/research`, `/skills`, `/experience`, `/contact`).
 */
export function useActiveSection() {
  const [activeId, setActiveId] = useState<PageSectionId>(() => {
    const cleanPath = window.location.pathname.replace(/\/+$/, '') || '/';
    return PATH_TO_SECTION[cleanPath] ?? 'top';
  });

  const navigateToSection = useCallback((sectionId: PageSectionId) => {
    const targetPath = SECTION_TO_PATH[sectionId] ?? '/';
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    if (window.location.pathname !== targetPath) {
      window.history.pushState(null, '', targetPath);
    }
    setActiveId(sectionId);
  }, []);

  // Scroll to matching section on initial route load or browser Back/Forward
  useEffect(() => {
    const syncInitialOrPopState = () => {
      const cleanPath = window.location.pathname.replace(/\/+$/, '') || '/';
      const hashId = window.location.hash.replace('#', '') as PageSectionId;
      const targetId =
        PATH_TO_SECTION[cleanPath] ??
        (PAGE_SECTION_IDS.includes(hashId) ? hashId : 'top');

      if (targetId !== 'top') {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'auto', block: 'start' });
        }
        setActiveId(targetId);
      }
    };

    syncInitialOrPopState();
    window.addEventListener('popstate', syncInitialOrPopState);
    return () => window.removeEventListener('popstate', syncInitialOrPopState);
  }, []);

  useEffect(() => {
    let rafId = 0;

    const computeActive = () => {
      rafId = 0;

      if (window.scrollY < 80) {
        setActiveId('top');
        return;
      }

      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;
      if (nearBottom) {
        setActiveId('contact');
        return;
      }

      const anchorY = Math.min(Math.max(window.innerHeight * 0.28, 120), 260);
      let current: PageSectionId = 'top';

      for (const id of PAGE_SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= anchorY) {
          current = id;
        }
      }

      setActiveId(current);
    };

    const onScrollOrResize = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(computeActive);
      }
    };

    computeActive();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, []);

  return { activeSection: activeId, navigateToSection };
}
