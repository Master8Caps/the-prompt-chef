import { useCallback } from 'react';

/**
 * Returns a function that smooth-scrolls to a section by ID,
 * accounting for the fixed navbar height.
 */
export function useSmoothScroll() {
  const scrollTo = useCallback((sectionId) => {
    const element = document.getElementById(sectionId);
    if (!element) return;

    const navbarHeight = parseInt(
      getComputedStyle(document.documentElement)
        .getPropertyValue('--navbar-height'),
      10
    ) || 64;

    const top = element.getBoundingClientRect().top + window.scrollY - navbarHeight;

    window.scrollTo({
      top,
      behavior: 'smooth',
    });
  }, []);

  return scrollTo;
}
