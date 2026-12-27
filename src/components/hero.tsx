import { HeroIntro } from "@/components/hero-intro";
import { HeroMark } from "@/components/hero-mark";
import { ProblemPicker } from "@/components/problem-picker";
import type { Dictionary } from "@/lib/i18n";

export function Hero({
  t,
  projects,
}: {
  t: Dictionary["hero"];
  projects: Dictionary["projects"]["items"];
}) {
  return (
    <section id="top" className="relative overflow-hidden border-b border-line">
      <div className="absolute inset-0 hex-grid opacity-50" aria-hidden />
      <div
        className="absolute -top-40 left-1/2 -translate-x-1/2 h-[36rem] w-[36rem] rounded-full opacity-25 blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, var(--color-brand-500), transparent)",
        }}
        aria-hidden
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-ink"
        aria-hidden
      />
      <HeroMark />

      <HeroIntro>
        <div className="relative mx-auto grid max-w-(--container-max) gap-10 px-6 pt-28 pb-16 lg:min-h-svh lg:grid-cols-[1fr_1.25fr] lg:items-start lg:content-start lg:gap-16 lg:px-10 lg:pt-[max(8rem,22svh)] lg:pb-20">
          <div data-reveal>
            <h1 className="font-display text-4xl font-semibold leading-[1.08] tracking-tight text-ink-fg sm:text-5xl lg:text-6xl">
              {t.title}
            </h1>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-ink-fg-muted">
              {t.intro}
            </p>
          </div>

          <div data-reveal>
            <ProblemPicker
              t={t}
              projectNames={Object.fromEntries(
                Object.entries(projects).map(([key, { name }]) => [key, name]),
              )}
            />
          </div>
        </div>
      </HeroIntro>
    </section>
  );
}
