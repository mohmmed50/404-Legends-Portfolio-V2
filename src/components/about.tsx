import { ScrollReveal } from "@/components/scroll-reveal";
import type { Dictionary } from "@/lib/i18n";

export function About({ t }: { t: Dictionary["about"] }) {
  return (
    <section id="about" className="border-b border-line bg-ink">
      <div className="mx-auto max-w-(--container-max) px-6 lg:px-10 py-16 md:py-24 lg:py-28">
        <ScrollReveal className="max-w-2xl">
          <span className="font-mono text-xs tracking-widest text-brand-300">
            {t.eyebrow}
          </span>
          <h2 className="mt-4 font-display font-semibold text-3xl sm:text-4xl leading-tight tracking-tight text-ink-fg">
            {t.title}
          </h2>
          <p className="mt-6 text-base leading-relaxed text-ink-fg-muted">
            {t.body}
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.05}>
          <div className="mt-12 flex flex-col gap-4 rounded-2xl border border-line bg-ink-2 p-6 sm:flex-row sm:items-center sm:gap-8">
            <span className="font-mono text-xs tracking-widest text-brand-300 whitespace-nowrap">
              {t.builtTitle}
            </span>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {t.built.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-sm text-ink-fg-muted"
                >
                  <span className="h-1 w-1 shrink-0 rounded-full bg-brand-400" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
