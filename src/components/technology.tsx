import Image from "next/image";
import { ScrollReveal } from "@/components/scroll-reveal";
import type { Dictionary } from "@/lib/i18n";

/** Logos drawn in black, shown in white so they read on the dark background. */
const DARK_LOGOS = new Set([
  "apple",
  "flask",
  "prisma",
  "pandas",
  "vercel",
  "github",
  "linux",
]);

/** File name in /public/tech → display name. Logos come from Devicon (MIT). */
const GROUPS = [
  {
    key: "interface",
    items: [
      ["react", "React"],
      ["nextjs", "Next.js"],
      ["vuejs", "Vue.js"],
      ["typescript", "TypeScript"],
      ["javascript", "JavaScript"],
      ["tailwindcss", "Tailwind CSS"],
      ["html5", "HTML5"],
      ["css3", "CSS3"],
    ],
  },
  {
    key: "apps",
    items: [
      ["flutter", "Flutter"],
      ["dart", "Dart"],
      ["android", "Android"],
      ["apple", "iOS"],
      ["kotlin", "Kotlin"],
      ["swift", "Swift"],
      ["electron", "Electron"],
      ["qt", "Qt"],
    ],
  },
  {
    key: "backend",
    items: [
      ["nodejs", "Node.js"],
      ["python", "Python"],
      ["dotnetcore", ".NET"],
      ["csharp", "C#"],
      ["laravel", "Laravel"],
      ["php", "PHP"],
      ["fastapi", "FastAPI"],
      ["flask", "Flask"],
      ["django", "Django"],
      ["nestjs", "NestJS"],
      ["wordpress", "WordPress"],
      ["prisma", "Prisma"],
    ],
  },
  {
    key: "data",
    items: [
      ["postgresql", "PostgreSQL"],
      ["mysql", "MySQL"],
      ["microsoftsqlserver", "SQL Server"],
      ["mongodb", "MongoDB"],
      ["sqlite", "SQLite"],
      ["redis", "Redis"],
      ["supabase", "Supabase"],
      ["firebase", "Firebase"],
    ],
  },
  {
    key: "ai",
    items: [
      ["pytorch", "PyTorch"],
      ["opencv", "OpenCV"],
      ["numpy", "NumPy"],
      ["pandas", "pandas"],
      ["tensorflow", "TensorFlow"],
      ["keras", "Keras"],
      ["scikitlearn", "scikit-learn"],
      ["jupyter", "Jupyter"],
    ],
  },
  {
    key: "delivery",
    items: [
      ["docker", "Docker"],
      ["kubernetes", "Kubernetes"],
      ["amazonwebservices", "AWS"],
      ["azure", "Azure"],
      ["googlecloud", "Google Cloud"],
      ["cloudflare", "Cloudflare"],
      ["vercel", "Vercel"],
      ["github", "GitHub"],
      ["git", "Git"],
      ["githubactions", "GitHub Actions"],
      ["nginx", "Nginx"],
      ["linux", "Linux"],
    ],
  },
] as const;

export function Technology({ t }: { t: Dictionary["technology"] }) {
  return (
    <section id="technology" className="border-b border-line bg-ink-2/40">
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

        <div className="mt-12 border-t border-line">
          {GROUPS.map(({ key, items }) => (
            <ScrollReveal key={key} stagger="li">
              <div className="grid gap-6 border-b border-line py-8 lg:grid-cols-[14rem_1fr] lg:items-center lg:gap-12">
                <div>
                  <h3 className="font-display text-lg font-semibold text-ink-fg">
                    {t.groups[key].title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-fg-muted">
                    {t.groups[key].note}
                  </p>
                </div>

                <ul className="grid grid-cols-4 gap-x-1 gap-y-5 min-[360px]:gap-x-2 sm:grid-cols-6 sm:gap-x-3 md:grid-cols-8">
                  {items.map(([logo, name]) => (
                    <li key={logo} className="group text-center">
                      <div className="relative mx-auto grid aspect-[13/15] max-w-20 place-items-center">
                        <svg
                          viewBox="0 0 52 60"
                          aria-hidden
                          className="absolute inset-0 h-full w-full fill-ink-3 stroke-white/15 transition-colors duration-300 group-hover:fill-brand-900 group-hover:stroke-brand-400"
                        >
                          <path
                            d="M26 1 51 15.5v29L26 59 1 44.5v-29Z"
                            strokeLinejoin="round"
                          />
                        </svg>
                        <Image
                          src={`/tech/${logo}.svg`}
                          alt=""
                          width={40}
                          height={40}
                          className={`relative h-[54%] w-[54%] object-contain transition-transform duration-300 group-hover:scale-115 ${
                            DARK_LOGOS.has(logo)
                              ? "brightness-0 invert"
                              : logo === "nextjs"
                                ? "invert"
                                : ""
                          }`}
                        />
                      </div>
                      <p
                        dir="ltr"
                        className="mt-2.5 text-[0.6875rem] leading-tight min-[360px]:text-xs text-ink-fg-muted transition-colors group-hover:text-ink-fg"
                      >
                        {name}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
