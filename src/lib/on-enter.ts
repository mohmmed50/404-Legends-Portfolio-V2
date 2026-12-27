/**
 * Runs `callback` once when `element` has scrolled into the viewport.
 * Unlike ScrollTrigger it keeps no stored positions, so content opening above can't break it.
 */
export function onEnter(element: Element, callback: () => void) {
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting && entry.boundingClientRect.top > 0) return;
      observer.disconnect();
      callback();
    },
    { rootMargin: "0px 0px -12% 0px" },
  );
  observer.observe(element);
  return () => observer.disconnect();
}
