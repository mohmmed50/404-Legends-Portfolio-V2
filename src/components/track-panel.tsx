"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { onEnter } from "@/lib/on-enter";

// How far the pupil can travel inside the eye, in SVG units.
const GAZE_X = 24;
const GAZE_Y = 12;

/** Rolls the numbers in, lights the grid lines near the pointer, and aims the Tabaany eye at it. */
export function TrackPanel({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const panel = ref.current;
    const eye = panel?.querySelector("[data-eye]");
    const pupil = panel?.querySelector("[data-pupil]");
    if (!panel || !eye || !pupil) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const digits = gsap.utils.toArray<HTMLElement>(
      panel.querySelectorAll("[data-digit]"),
    );
    const logos = panel.querySelectorAll("[data-logo]");
    const stops: (() => void)[] = [];

    if (!reduced) {
      gsap.set(digits, { yPercent: 0, y: 0 });
      stops.push(
        onEnter(panel, () => {
          digits.forEach((column, i) => {
            gsap.to(column, {
              yPercent: -10 * Number(column.dataset.digit),
              duration: 1.6,
              delay: i * 0.08,
              ease: "power3.inOut",
            });
          });
        }),
      );

      gsap.set(logos, { opacity: 0, y: 28, scale: 0.85 });
      stops.push(
        onEnter(logos[0], () => {
          gsap.to(logos, {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.7,
            stagger: 0.09,
            ease: "back.out(1.6)",
          });
        }),
      );
    }

    const duration = reduced ? 0 : 0.35;
    const lookX = gsap.quickTo(pupil, "x", { duration, ease: "power3" });
    const lookY = gsap.quickTo(pupil, "y", { duration, ease: "power3" });

    // Until the pointer moves (or on touch), the eye watches the screen centre while scrolling.
    let pointerX = window.innerWidth / 2;
    let pointerY = window.innerHeight / 2;

    const update = () => {
      const box = panel.getBoundingClientRect();
      if (box.bottom < 0 || box.top > window.innerHeight) return;
      panel.style.setProperty("--spot-x", `${pointerX - box.left}px`);
      panel.style.setProperty("--spot-y", `${pointerY - box.top}px`);

      const eyeBox = eye.getBoundingClientRect();
      const dx = pointerX - (eyeBox.left + eyeBox.width / 2);
      const dy = pointerY - (eyeBox.top + eyeBox.height / 2);
      const distance = Math.hypot(dx, dy);
      const reach = Math.min(distance / 160, 1) / (distance || 1);
      lookX(dx * reach * GAZE_X);
      lookY(dy * reach * GAZE_Y);
    };

    const onPointer = (event: PointerEvent) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      update();
    };

    update();
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("pointerdown", onPointer, { passive: true });
    window.addEventListener("scroll", update, { passive: true });

    return () => {
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("pointerdown", onPointer);
      window.removeEventListener("scroll", update);
      stops.forEach((stop) => stop());
      gsap.killTweensOf([pupil, ...digits, ...logos]);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="spotlight-grid relative grid gap-px overflow-hidden rounded-2xl border border-line"
    >
      {children}
    </div>
  );
}
