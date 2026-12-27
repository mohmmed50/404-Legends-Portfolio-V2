"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { onEnter } from "@/lib/on-enter";

type ScrollRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  /** Selector for children to reveal one after another instead of all at once. */
  stagger?: string;
};

export function ScrollReveal({
  children,
  className,
  delay = 0,
  y = 24,
  stagger,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(el, { opacity: 1, y: 0 });
      return;
    }

    const targets = stagger ? el.querySelectorAll(stagger) : el;
    if (stagger) gsap.set(el, { opacity: 1 });
    gsap.set(targets, { opacity: 0, y });
    const stop = onEnter(el, () => {
      gsap.to(targets, {
        opacity: 1,
        y: 0,
        duration: 0.7,
        delay,
        ease: "power2.out",
        stagger: stagger ? 0.05 : 0,
      });
    });

    return () => {
      stop();
      gsap.killTweensOf(targets);
    };
  }, [delay, y, stagger]);

  return (
    <div ref={ref} className={className} style={{ opacity: 0 }}>
      {children}
    </div>
  );
}
