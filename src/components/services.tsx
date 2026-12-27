import {
  Code2,
  Globe,
  Smartphone,
  Network,
  Workflow,
  Sparkles,
  Plug,
} from "lucide-react";
import { ScrollReveal } from "@/components/scroll-reveal";
import { TiltCard } from "@/components/tilt-card";
import type { Dictionary } from "@/lib/i18n";

const SERVICES = [
  { icon: Code2, key: "software" },
  { icon: Globe, key: "web" },
  { icon: Smartphone, key: "mobile" },
  { icon: Network, key: "architecture" },
  { icon: Workflow, key: "automation" },
  { icon: Sparkles, key: "ai" },
  { icon: Plug, key: "integration" },
] as const;

export function Services({ t }: { t: Dictionary["services"] }) {
  return (
    <section id="services" className="border-b border-line bg-ink">
      <div className="mx-auto max-w-(--container-max) px-6 lg:px-10 py-16 md:py-24 lg:py-28">
        <ScrollReveal className="max-w-2xl">
          <span className="font-mono text-xs tracking-widest text-brand-300">
            {t.eyebrow}
          </span>
          <h2 className="mt-4 font-display font-semibold text-3xl sm:text-4xl leading-tight tracking-tight text-ink-fg">
            {t.title}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-ink-fg-muted">
            {t.intro}
          </p>
        </ScrollReveal>

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map(({ icon: Icon, key }, i) => (
            <ScrollReveal
              key={key}
              delay={(i % 3) * 0.06}
              className="last:sm:col-span-2 last:lg:col-span-3"
            >
              <TiltCard className="flex h-full flex-col bg-ink-2 p-7 transition-colors hover:bg-ink-3">
                <div className="flex items-center justify-between">
                  <Icon
                    size={22}
                    className="text-brand-400"
                    strokeWidth={1.75}
                  />
                  <span className="font-mono text-xs text-steel-400">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-5 font-display font-semibold text-base text-ink-fg">
                  {t.items[key].title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-fg-muted">
                  {t.items[key].description}
                </p>
              </TiltCard>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
