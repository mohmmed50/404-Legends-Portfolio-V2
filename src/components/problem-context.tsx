"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import type { Dictionary } from "@/lib/i18n";

export type ProblemKey = keyof Dictionary["hero"]["items"];

/** The project that proves we've solved each problem. */
export const PROBLEM_PROJECT = {
  payroll: "hr",
  scattered: "internal",
  queues: "queue",
  parents: "tabaany",
  disconnected: null,
} as const satisfies Record<
  ProblemKey,
  keyof Dictionary["projects"]["items"] | null
>;

const ProblemContext = createContext<{
  picked: ProblemKey | null;
  pick: (key: ProblemKey) => void;
}>({ picked: null, pick: () => {} });

export const useProblem = () => useContext(ProblemContext);

/** Remembers the problem the visitor picked so the rest of the page can respond to it. */
export function ProblemProvider({ children }: { children: ReactNode }) {
  const [picked, pick] = useState<ProblemKey | null>(null);
  return <ProblemContext value={{ picked, pick }}>{children}</ProblemContext>;
}

/** Grid slot that moves to the front, with a badge, when it solves the picked problem. */
export function ProjectSlot({
  project,
  badge,
  className = "",
  children,
}: {
  project: string;
  badge: string;
  className?: string;
  children: ReactNode;
}) {
  const { picked } = useProblem();
  const matches = picked !== null && PROBLEM_PROJECT[picked] === project;

  return (
    <div
      id={`project-${project}`}
      className={`scroll-mt-28 ${className} ${
        matches
          ? "relative -order-1 rounded-2xl ring-2 ring-brand-400 ring-offset-4 ring-offset-ink"
          : ""
      }`}
    >
      {matches ? (
        <p className="absolute -top-4 start-5 z-10 rounded-full bg-brand-500 px-3 py-1 text-xs font-medium text-white">
          {badge}
        </p>
      ) : null}
      {children}
    </div>
  );
}
