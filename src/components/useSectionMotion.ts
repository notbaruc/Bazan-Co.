import { useEffect } from 'react';

export function useSectionMotion() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let observer: IntersectionObserver | undefined;
    const configure = () => {
      observer?.disconnect();
      if (preference.matches) return;
      observer = new IntersectionObserver(
        (entries, activeObserver) => {
          for (const { target, isIntersecting } of entries) {
            if (!isIntersecting) continue;
            target.setAttribute('data-entered', '');
            activeObserver.unobserve(target);
          }
        },
        { threshold: 0.08 }
      );
      document
        .querySelectorAll('[data-reveal]:not([data-entered])')
        .forEach((el) => observer?.observe(el));
    };
    configure();
    preference.addEventListener('change', configure);
    return () => {
      observer?.disconnect();
      preference.removeEventListener('change', configure);
    };
  }, []);
}
