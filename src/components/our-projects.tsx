import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProjectSlot } from "@/components/problem-context";
import { ScrollReveal } from "@/components/scroll-reveal";
import type { Dictionary } from "@/lib/i18n";

const GITHUB_ORG = "404Leg3nd";

type Project = {
  key: keyof Dictionary["projects"]["items"];
  tags: string[];
  /** Omit when the source is private; `live` must then be set. */
  repo?: string;
  image: string;
  live?: string;
  /** Fills a whole row, so the grid has no empty cells. */
  wide?: boolean;
  /** Grid columns the card takes; one column when omitted. */
  span?: string;
};

const PROJECTS: Project[] = [
  {
    key: "hr",
    tags: [], // translated: t.hrTags
    image: "/projects/hr-system.png",
    live: "https://hr-system-ten-tawny.vercel.app",
    span: "sm:max-lg:col-span-full",
  },
  {
    key: "karma",
    tags: ["JavaScript", "Cloudflare Workers", "Cloudflare D1"],
    image: "/projects/karma-electronics.png",
    live: "https://karma-store.404legend.space",
    span: "sm:col-span-2",
  },
  {
    key: "tabaany",
    tags: ["Flutter", "Android", "Web"],
    image: "/projects/tabaany.jpg",
    live: "https://tabaany.404legend.space",
  },
  {
    key: "rsa",
    tags: ["Next.js", "Supabase", "TypeScript"],
    repo: "RSA-Acadamy",
    image: "/projects/rsa-academy.png",
    live: "https://rsa-academy-theta.vercel.app",
  },
  {
    key: "queue",
    tags: ["PySide6", "Next.js", "Supabase Realtime"],
    repo: "-ZNU_counter",
    image: "/projects/znu-queue.png",
    live: "https://znu-counter-voice.vercel.app",
  },
  {
    key: "internal",
    tags: ["Next.js", "Prisma", "PostgreSQL"],
    repo: "system-Mangment",
    image: "/projects/internal-system.png",
  },
  {
    key: "wedding",
    tags: ["HTML", "CSS", "Vanilla JS"],
    repo: "Wedding-invitation1",
    image: "/projects/wedding-invitation.png",
    live: "https://wedding-invitation1-one.vercel.app",
    wide: true,
    span: "sm:col-span-2",
  },
];

const MORE_PROJECTS = [
  { key: "airport", repo: "Airport-Semantic-Segmentation" },
  { key: "reminder", repo: "reminder-drink-prayer" },
  { key: "campus", repo: "campus_core" },
  { key: "records", repo: "dynamic--form-based-web-application" },
  { key: "attendance", repo: "AttendanceSystem" },
] as const;

function repoHref(repo: string) {
  return `https://github.com/${GITHUB_ORG}/${repo}#readme`;
}

const LINK_CLASS =
  "inline-flex min-h-11 items-center gap-1.5 rounded-md border border-line px-4 text-sm font-medium text-ink-fg transition-colors hover:border-brand-400/60 hover:text-brand-200";

export function OurProjects({ t }: { t: Dictionary["projects"] }) {
  return (
    <section id="projects" className="border-b border-line bg-ink">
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

        <div className="mt-14 grid grid-flow-dense grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, i) => (
            <ProjectSlot
              key={project.key}
              project={project.key}
              badge={t.match}
              className={project.span}
            >
              <ScrollReveal className="h-full" delay={(i % 3) * 0.06}>
                <article
                  className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-ink-2 transition-colors hover:border-brand-400/60 ${
                    project.wide ? "sm:flex-row" : ""
                  }`}
                >
                  {/* Karma shows the store and its admin panel side by side. */}
                  <div
                    className={
                      project.key === "karma"
                        ? "grid gap-px bg-line sm:grid-cols-2"
                        : project.wide
                          ? "sm:min-h-60 sm:w-1/2 sm:shrink-0"
                          : ""
                    }
                  >
                    <div
                      className={`relative aspect-16/10 overflow-hidden bg-ink-3 ${
                        project.wide ? "sm:aspect-auto sm:h-full" : ""
                      }`}
                    >
                      <Image
                        src={project.image}
                        alt={`${t.items[project.key].name} — ${t.screenshot}`}
                        fill
                        sizes={
                          project.wide
                            ? "(min-width: 640px) 50vw, 100vw"
                            : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        }
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      {project.live ? (
                        <span className="absolute start-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-brand-400/40 bg-ink/80 px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-wider text-brand-200 backdrop-blur-sm">
                          <span className="h-1.5 w-1.5 rounded-full bg-brand-400" />
                          {t.live}
                        </span>
                      ) : null}
                    </div>
                    {project.key === "karma" ? (
                      <div className="relative aspect-16/10 overflow-hidden bg-ink-3">
                        <Image
                          src="/projects/karma-admin.png"
                          alt={`${t.items.karma.name} — ${t.karmaPanel.title}`}
                          fill
                          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                        <Image
                          src="/projects/karma-admin-mobile.png"
                          alt={t.karmaPanel.phone}
                          width={780}
                          height={1688}
                          sizes="120px"
                          className="absolute -bottom-6 left-4 w-[22%] rounded-lg border-2 border-ink shadow-2xl"
                        />
                      </div>
                    ) : null}
                  </div>

                  <div
                    className={`flex flex-1 flex-col p-5 ${project.wide ? "lg:p-8" : ""}`}
                  >
                    <h3 className="font-display text-lg font-semibold text-ink-fg">
                      {t.items[project.key].name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-fg-muted">
                      {t.items[project.key].description}
                    </p>
                    {project.key === "karma" ? (
                      <div className="mt-5 border-t border-line pt-4">
                        <h4 className="text-sm font-semibold text-ink-fg">
                          {t.karmaPanel.title}
                        </h4>
                        <ul className="mt-3 grid gap-x-6 gap-y-3 text-sm leading-relaxed text-ink-fg-muted sm:grid-cols-3">
                          {t.karmaPanel.points.map((point) => (
                            <li key={point}>{point}</li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                    <ul className="mt-4 flex flex-wrap gap-1.5 pt-0.5">
                      {(project.key === "hr" ? t.hrTags : project.tags).map(
                        (tag) => (
                          <li
                            key={tag}
                            dir="auto"
                            className="rounded-md border border-line bg-ink-3 px-2 py-0.5 font-mono text-[0.7rem] text-steel-400"
                          >
                            {tag}
                          </li>
                        ),
                      )}
                    </ul>
                    <div className="mt-auto flex flex-wrap gap-2 pt-5">
                      {project.live ? (
                        <Link
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${t.items[project.key].name} — ${t.demo}`}
                          className={LINK_CLASS}
                        >
                          {t.demo}
                          <ArrowUpRight
                            size={14}
                            aria-hidden
                            className="rtl:-scale-x-100"
                          />
                        </Link>
                      ) : null}
                      {project.repo ? (
                        <Link
                          href={repoHref(project.repo)}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${t.items[project.key].name} — GitHub`}
                          className={LINK_CLASS}
                        >
                          GitHub
                          <ArrowUpRight
                            size={14}
                            aria-hidden
                            className="rtl:-scale-x-100"
                          />
                        </Link>
                      ) : null}
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            </ProjectSlot>
          ))}
        </div>

        <ScrollReveal className="mt-16">
          <h3 className="font-display text-xl font-semibold text-ink-fg">
            {t.more}
          </h3>
          <ul className="mt-5 divide-y divide-line border-y border-line">
            {MORE_PROJECTS.map((project) => (
              <li key={project.key}>
                <Link
                  href={repoHref(project.repo)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid grid-cols-[1fr_auto] gap-x-6 gap-y-1.5 py-5 md:grid-cols-[16rem_1fr_auto]"
                >
                  <span className="text-sm font-semibold text-ink-fg transition-colors group-hover:text-brand-200">
                    {t.items[project.key].name}
                  </span>
                  <span className="col-span-2 row-start-2 text-sm leading-relaxed text-ink-fg-muted md:col-span-1 md:row-start-auto">
                    {t.items[project.key].description}
                  </span>
                  <ArrowUpRight
                    size={16}
                    aria-hidden
                    className="mt-0.5 rtl:-scale-x-100 text-ink-fg-muted transition-colors group-hover:text-brand-300"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </ScrollReveal>
      </div>
    </section>
  );
}
