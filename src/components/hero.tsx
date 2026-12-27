import Link from "next/link";
import { ArrowRight, ArrowDownRight } from "lucide-react";
import { HeroMark } from "@/components/hero-mark";
import { HeroIntro } from "@/components/hero-intro";
import { MagneticButton } from "@/components/magnetic-button";
import type { Dictionary } from "@/lib/i18n";

export function Hero({
  t,
  start,
}: {
  t: Dictionary["hero"];
  start: string;
}) {
  const [where, notFound, becomes, legend] = t.title;

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-line"
    >
      <div className="absolute inset-0 hex-grid opacity-50" aria-hidden />
      <div
        className="absolute -top-40 left-1/2 -translate-x-1/2 h-[36rem] w-[36rem] rounded-full opacity-25 blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, var(--color-brand-500), transparent)",
        }}
        aria-hidden
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-ink" aria-hidden />

      <HeroIntro>
        <div className="relative mx-auto max-w-(--container-max) px-6 lg:px-10 pt-40 pb-28 lg:pt-48 lg:pb-36">
          <div className="max-w-3xl">
            <div
              data-reveal
              className="inline-flex items-center gap-2 rounded-full border border-line bg-ink-2/80 px-3.5 py-1.5 font-mono text-xs tracking-wide text-brand-300"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-brand-400" />
              {t.badge}
            </div>

            <h1
              data-reveal
              className="mt-7 font-display font-semibold text-4xl sm:text-5xl lg:text-6xl leading-[1.08] tracking-tight text-ink-fg"
            >
              {where} <span className="text-gradient-brand">{notFound}</span>{" "}
              {becomes} <span className="text-gradient-brand">{legend}</span>
            </h1>

            <p
              data-reveal
              className="mt-6 text-lg leading-relaxed text-ink-fg-muted max-w-xl"
            >
              {t.intro}
            </p>

            <div data-reveal className="mt-8 flex flex-wrap items-center gap-4">
              <MagneticButton>
                <Link
                  href="#contact"
                  className="group inline-flex items-center gap-2 rounded-md bg-brand-500 hover:bg-brand-400 transition-colors px-5 py-3 text-sm font-medium text-white"
                >
                  {start}
                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
                  />
                </Link>
              </MagneticButton>
              <Link
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-md border border-line px-5 py-3 text-sm font-medium text-ink-fg hover:border-brand-400/60 hover:text-brand-200 transition-colors"
              >
                {t.explore}
                <ArrowDownRight
                  size={16}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
                />
              </Link>
            </div>

            <ul
              data-reveal
              className="mt-12 flex flex-wrap gap-x-8 gap-y-3 font-mono text-xs tracking-wide text-ink-fg-muted"
            >
              {t.points.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-brand-400" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </HeroIntro>

      <HeroMark />
    </section>
  );
}
