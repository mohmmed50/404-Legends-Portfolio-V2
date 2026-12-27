import Image from "next/image";
import { ScrollReveal } from "@/components/scroll-reveal";

const STATS = [
  { value: "20,000+", label: "Students served" },
  { value: "50+", label: "Projects delivered" },
  { value: "12+", label: "Factories and companies" },
];

const LOGOS = [
  { name: "Afro Egypt", src: "/clients/afro-egypt.webp" },
  {
    name: "Zagazig National University",
    src: "/clients/zagazig-national-university.webp",
  },
  { name: "ZNU Students' Union", src: "/clients/znu-students-union.webp" },
  { name: "RSA Academy", src: "/clients/rsa.webp" },
  { name: "Tabaany", src: "/clients/tabaany.webp" },
];

export function TrackRecord() {
  return (
    <section
      aria-label="Track record"
      className="border-b border-line bg-ink-2/40"
    >
      <div className="mx-auto max-w-(--container-max) px-6 lg:px-10 py-16 lg:py-20">
        <ScrollReveal>
          <dl className="grid gap-8 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-line">
            {STATS.map(({ value, label }) => (
              <div
                key={label}
                className="flex flex-col-reverse gap-1.5 sm:px-6 sm:first:pl-0 lg:px-10"
              >
                <dt className="text-sm text-ink-fg-muted">{label}</dt>
                <dd className="font-display text-5xl font-semibold tracking-tight text-ink-fg lg:text-6xl">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </ScrollReveal>

        <ScrollReveal className="mt-14 lg:mt-16">
          <h2 className="text-sm font-medium text-ink-fg-muted">
            Organizations and products we&apos;ve built for
          </h2>
          <ul className="mt-5 flex flex-wrap justify-center gap-4">
            {LOGOS.map(({ name, src }) => (
              <li
                key={name}
                className="w-[calc(50%-0.5rem)] md:w-0 md:flex-1"
              >
                <div className="relative h-28 rounded-xl bg-paper">
                  <Image
                    src={src}
                    alt=""
                    fill
                    sizes="220px"
                    className="object-contain p-4"
                  />
                </div>
                <p className="mt-2.5 text-center text-xs leading-snug text-ink-fg-muted">
                  {name}
                </p>
              </li>
            ))}
          </ul>
        </ScrollReveal>
      </div>
    </section>
  );
}
