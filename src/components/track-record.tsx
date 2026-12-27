import Image from "next/image";
import { ScrollReveal } from "@/components/scroll-reveal";
import { TabaanyLogo } from "@/components/tabaany-logo";
import { TrackPanel } from "@/components/track-panel";
import type { Dictionary } from "@/lib/i18n";

const STATS = [
  { value: "20,000+", key: "students" },
  { value: "50+", key: "projects" },
  { value: "12+", key: "companies" },
] as const;

const LOGOS = [
  { key: "afroEgypt", src: "/clients/afro-egypt-reversed.webp" },
  { key: "znu", src: "/clients/zagazig-national-university.webp" },
  { key: "union", src: "/clients/znu-students-union-badge.webp" },
  { key: "rsa", src: "/clients/rsa.webp" },
  { key: "tabaany", src: null },
  { key: "karma", src: "/clients/karma-electronics-light.svg" },
] as const;

/** Each digit is a 0–9 column parked on its value; TrackPanel rolls it there. */
function RollingNumber({ value }: { value: string }) {
  return (
    <>
      <span className="sr-only">{value}</span>
      <span aria-hidden dir="ltr" className="inline-flex leading-[1.15]">
        {[...value].map((char, i) =>
          /\d/.test(char) ? (
            <span key={i} className="h-[1.15em] overflow-hidden">
              <span
                data-digit={char}
                className="block text-center"
                style={{ transform: `translateY(${-10 * Number(char)}%)` }}
              >
                {[...Array(10).keys()].map((n) => (
                  <span key={n} className="block">
                    {n}
                  </span>
                ))}
              </span>
            </span>
          ) : (
            <span key={i} className={char === "+" ? "text-brand-400" : ""}>
              {char}
            </span>
          )
        )}
      </span>
    </>
  );
}

export function TrackRecord({ t }: { t: Dictionary["track"] }) {
  return (
    <section
      aria-label={t.label}
      className="border-b border-line bg-ink-2/40"
    >
      <div className="mx-auto max-w-(--container-max) px-6 lg:px-10 py-16 lg:py-24">
        <ScrollReveal>
          <TrackPanel>
            <dl className="grid grid-cols-2 gap-px md:grid-cols-[1.7fr_1fr_1fr]">
              {STATS.map(({ value, key }, i) => (
                <div
                  key={key}
                  className={`relative flex flex-col-reverse justify-end gap-2 overflow-hidden p-5 sm:p-7 lg:p-10 ${
                    i === 0
                      ? "col-span-2 md:col-span-1 bg-[linear-gradient(135deg,var(--color-brand-900),var(--color-ink-2)_70%)]"
                      : "bg-ink-2"
                  }`}
                >
                  {i === 0 ? (
                    <div className="absolute inset-0 hex-grid" aria-hidden />
                  ) : null}
                  <dt className="relative text-sm text-ink-fg-muted lg:text-base">
                    {t[key]}
                  </dt>
                  <dd className="relative font-display text-5xl font-semibold sm:text-6xl tracking-tight text-ink-fg lg:text-7xl">
                    <RollingNumber value={value} />
                  </dd>
                </div>
              ))}
            </dl>

            <h2 className="bg-ink-2 px-5 py-5 sm:px-7 text-sm font-medium text-ink-fg-muted lg:px-10">
              {t.logosTitle}
            </h2>

            <ul data-logos className="grid grid-cols-2 gap-px md:grid-cols-3 lg:grid-cols-6">
              {LOGOS.map(({ key, src }) => (
                <li
                  key={key}
                  className="group flex flex-col items-center bg-ink-2 px-4 py-8 transition-colors duration-300 hover:bg-ink-3 lg:py-10"
                >
                  <div data-logo className="flex w-full flex-col items-center">
                    <div className="relative flex h-24 w-full max-w-44 items-center justify-center transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-105">
                      {src ? (
                        <Image
                          src={src}
                          alt=""
                          fill
                          sizes="176px"
                          className="object-contain"
                        />
                      ) : (
                        <TabaanyLogo className="w-full" />
                      )}
                    </div>
                    <p className="mt-5 text-center text-xs leading-snug text-ink-fg-muted transition-colors duration-300 group-hover:text-ink-fg">
                      {t.logos[key]}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </TrackPanel>
        </ScrollReveal>
      </div>
    </section>
  );
}
