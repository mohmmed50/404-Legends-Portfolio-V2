import Link from "next/link";
import { ScrollReveal } from "@/components/scroll-reveal";
import { ContactForm } from "@/components/contact-form";
import type { Dictionary } from "@/lib/i18n";
import { SITE } from "@/lib/site";

export function CTA({
  t,
  problems,
}: {
  t: Dictionary["contact"];
  problems: Dictionary["hero"]["items"];
}) {
  const mailto = `mailto:${SITE.email}?subject=${encodeURIComponent(t.subject)}`;

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-b border-line bg-ink"
    >
      <div className="absolute inset-0 hex-grid opacity-40" aria-hidden />
      <div
        className="absolute left-1/2 top-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20 blur-3xl animate-pulse-slow"
        style={{
          background:
            "radial-gradient(closest-side, var(--color-brand-500), transparent)",
        }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-(--container-max) px-6 lg:px-10 py-16 md:py-24 lg:py-28 text-center">
        <ScrollReveal className="mx-auto max-w-2xl">
          <span className="font-mono text-xs tracking-widest text-brand-300">
            {t.eyebrow}
          </span>
          <h2 className="mt-4 font-display font-semibold text-3xl sm:text-4xl lg:text-5xl leading-tight tracking-tight text-ink-fg">
            {t.title}
          </h2>
          <p className="mt-6 text-lg text-ink-fg-muted">
            {t.intro}
          </p>

          <ContactForm t={t.form} problems={problems} />

          <p className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-mono text-sm text-ink-fg-muted">
            <Link
              href={mailto}
              className="py-2.5 transition-colors hover:text-brand-200"
            >
              {SITE.email}
            </Link>
            <span className="text-line" aria-hidden>
              /
            </span>
            <Link
              href={SITE.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 transition-colors hover:text-brand-200"
            >
              {t.whatsapp}
            </Link>
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
