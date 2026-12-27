"use client";

import { ArrowRight, Plus } from "lucide-react";
import {
  PROBLEM_PROJECT,
  useProblem,
  type ProblemKey,
} from "@/components/problem-context";
import type { Dictionary } from "@/lib/i18n";

const KEYS = Object.keys(PROBLEM_PROJECT) as ProblemKey[];

export function ProblemPicker({
  t,
  projectNames,
}: {
  t: Dictionary["hero"];
  projectNames: Record<string, string>;
}) {
  const { pick } = useProblem();

  return (
    <>
      <div className="border-t border-line">
        {KEYS.map((key) => {
          const { quote, cost, fix } = t.items[key];
          const project = PROBLEM_PROJECT[key];
          return (
            <details
              key={key}
              name="problem"
              onToggle={(event) => {
                if (event.currentTarget.open) pick(key);
              }}
              className="problem group border-b border-line"
            >
              <summary className="flex cursor-pointer list-none items-start justify-between gap-5 py-5 [&::-webkit-details-marker]:hidden">
                <span className="font-display text-lg font-medium leading-snug text-ink-fg/80 transition-colors group-open:text-ink-fg group-hover:text-ink-fg sm:text-xl">
                  {quote}
                </span>
                <Plus
                  size={22}
                  aria-hidden
                  className="mt-0.5 shrink-0 text-brand-400 transition-transform duration-300 group-open:rotate-45"
                />
              </summary>

              <div className="pb-7">
                <div className="grid gap-5 sm:grid-cols-2 sm:gap-8">
                  <div>
                    <p className="text-sm font-semibold text-steel-400">
                      {t.costLabel}
                    </p>
                    <p className="mt-1.5 text-[0.95rem] leading-relaxed text-ink-fg-muted">
                      {cost}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-brand-300">
                      {t.fixLabel}
                    </p>
                    <p className="mt-1.5 text-[0.95rem] leading-relaxed text-ink-fg">
                      {fix}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
                  <a
                    href="#contact"
                    className="group/link inline-flex min-h-11 items-center gap-2 rounded-md bg-brand-500 px-5 text-sm font-medium text-white transition-colors hover:bg-brand-400"
                  >
                    {t.ask}
                    <ArrowRight
                      size={16}
                      aria-hidden
                      className="transition-transform group-hover/link:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover/link:-translate-x-0.5"
                    />
                  </a>
                  {project ? (
                    <a
                      href={`#project-${project}`}
                      className="inline-flex min-h-11 items-center text-sm text-ink-fg-muted underline decoration-line underline-offset-4 transition-colors hover:text-brand-200"
                    >
                      {t.proof} {projectNames[project]}
                    </a>
                  ) : null}
                </div>
              </div>
            </details>
          );
        })}
      </div>

      <p className="mt-5 text-base text-ink-fg-muted">
        {t.other}{" "}
        <a
          href="#contact"
          className="font-medium text-brand-300 underline underline-offset-4 transition-colors hover:text-brand-200"
        >
          {t.otherLink}
        </a>
      </p>
    </>
  );
}
