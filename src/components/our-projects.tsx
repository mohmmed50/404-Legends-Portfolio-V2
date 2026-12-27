import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ScrollReveal } from "@/components/scroll-reveal";

const GITHUB_ORG = "404Leg3nd";

type Project = {
  name: string;
  description: string;
  tags: string[];
  /** Omit when the source is private; `live` must then be set. */
  repo?: string;
  image: string;
  live?: string;
};

type RepoProject = Pick<Project, "name" | "description"> & { repo: string };

const PROJECTS: Project[] = [
  {
    name: "HR System",
    description:
      "HR platform for factories and companies: fingerprint attendance, shifts, overtime, leave, approvals, and payroll. The link opens a product tour with sample data.",
    tags: ["Attendance", "Payroll", "AI Assistant"],
    image: "/projects/hr-system.png",
    live: "https://hr-system-ten-tawny.vercel.app",
  },
  {
    name: "Tabaany",
    description:
      "App for private tutors in Egypt: QR attendance, subscriptions, payments, and grades, with parents following along. The demo runs on sample data.",
    tags: ["Flutter", "Android", "Web"],
    image: "/projects/tabaany.jpg",
    live: "https://tabaany.404legend.space",
  },
  {
    name: "RSA Academy",
    description:
      "Education platform for tutoring centres — four role-based portals, real-time grading, and scheduled payment and attendance reminders.",
    tags: ["Next.js", "Supabase", "TypeScript"],
    repo: "RSA-Acadamy",
    image: "/projects/rsa-academy.png",
    live: "https://rsa-academy-theta.vercel.app",
  },
  {
    name: "ZNU Queue & Ticket System",
    description:
      "Queue and ticket-printing system in three synced parts: a desktop printer app, a public display, and a staff call page, live over Supabase.",
    tags: ["PySide6", "Next.js", "Supabase Realtime"],
    repo: "-ZNU_counter",
    image: "/projects/znu-queue.png",
    live: "https://znu-counter-voice.vercel.app",
  },
  {
    name: "Internal Management System",
    description:
      "404 Legend's own internal tool for running the studio — clients, projects, payments, expenses, and project files, built and used in-house.",
    tags: ["Next.js", "Prisma", "PostgreSQL"],
    repo: "system-Mangment",
    image: "/projects/internal-system.png",
  },
  {
    name: "Wedding Invitation",
    description:
      "A digital wedding invitation on one page — splash screen, live countdown, calendar and maps links, fully customisable from a single config file.",
    tags: ["HTML", "CSS", "Vanilla JS"],
    repo: "Wedding-invitation1",
    image: "/projects/wedding-invitation.png",
    live: "https://wedding-invitation1-one.vercel.app",
  },
];

const MORE_PROJECTS: RepoProject[] = [
  {
    name: "Airport Semantic Segmentation",
    description:
      "Local training and inference pipeline for airport-surface semantic segmentation — U-Net with a ResNet34 encoder, built end to end in PyTorch.",
    repo: "Airport-Semantic-Segmentation",
  },
  {
    name: "Hydration & Prayer Reminder Bot",
    description:
      "Windows background bot that schedules activity-based hydration breaks around local prayer times, with an offline cache when the API is unreachable.",
    repo: "reminder-drink-prayer",
  },
  {
    name: "Campus Core",
    description:
      "Graduation project: a campus learning-management system with a Flutter app, a Laravel backend, and a machine-learning module, built by an 8-person team.",
    repo: "campus_core",
  },
  {
    name: "Student Records System",
    description:
      "ASP.NET Core system for equivalent-certificate students: automatic grade calculation per certificate, three-role review dashboards, and a full audit log.",
    repo: "dynamic--form-based-web-application",
  },
  {
    name: "QR Attendance System",
    description:
      "Desktop app that checks students in via camera QR scans, writing straight into per-course Excel sheets with automatic Google Drive sync.",
    repo: "AttendanceSystem",
  },
];

function repoHref(repo: string) {
  return `https://github.com/${GITHUB_ORG}/${repo}#readme`;
}

const LINK_CLASS =
  "inline-flex min-h-11 items-center gap-1.5 rounded-md border border-line px-4 text-sm font-medium text-ink-fg transition-colors hover:border-brand-400/60 hover:text-brand-200";

export function OurProjects() {
  return (
    <section id="projects" className="border-b border-line bg-ink">
      <div className="mx-auto max-w-(--container-max) px-6 lg:px-10 py-16 md:py-24 lg:py-28">
        <ScrollReveal className="max-w-2xl">
          <span className="font-mono text-xs tracking-widest text-brand-300">
            OUR PROJECTS
          </span>
          <h2 className="mt-4 font-display font-semibold text-3xl sm:text-4xl leading-tight tracking-tight text-ink-fg">
            Real work, shipped and running.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-ink-fg-muted">
            A selection of systems we&apos;ve engineered end to end. Try the
            live demos, or read the technical README on GitHub.
          </p>
        </ScrollReveal>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, i) => (
            <ScrollReveal key={project.name} delay={(i % 3) * 0.06}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-ink-2 transition-colors hover:border-brand-400/60">
                <div className="relative aspect-16/10 overflow-hidden bg-ink-3">
                  <Image
                    src={project.image}
                    alt={`${project.name} screenshot`}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  {project.live ? (
                    <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-brand-400/40 bg-ink/80 px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-wider text-brand-200 backdrop-blur-sm">
                      <span className="h-1.5 w-1.5 rounded-full bg-brand-400" />
                      Live
                    </span>
                  ) : null}
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-lg font-semibold text-ink-fg">
                    {project.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-fg-muted">
                    {project.description}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-1.5 pt-0.5">
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-md border border-line bg-ink-3 px-2 py-0.5 font-mono text-[0.7rem] text-steel-400"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex flex-wrap gap-2 pt-5">
                    {project.live ? (
                      <Link
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.name} live demo`}
                        className={LINK_CLASS}
                      >
                        Live demo
                        <ArrowUpRight size={14} aria-hidden />
                      </Link>
                    ) : null}
                    {project.repo ? (
                      <Link
                        href={repoHref(project.repo)}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.name} on GitHub`}
                        className={LINK_CLASS}
                      >
                        GitHub
                        <ArrowUpRight size={14} aria-hidden />
                      </Link>
                    ) : null}
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal className="mt-16">
          <h3 className="font-display text-xl font-semibold text-ink-fg">
            More on GitHub
          </h3>
          <ul className="mt-5 divide-y divide-line border-y border-line">
            {MORE_PROJECTS.map((project) => (
              <li key={project.name}>
                <Link
                  href={repoHref(project.repo)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid grid-cols-[1fr_auto] gap-x-6 gap-y-1.5 py-5 md:grid-cols-[16rem_1fr_auto]"
                >
                  <span className="text-sm font-semibold text-ink-fg transition-colors group-hover:text-brand-200">
                    {project.name}
                  </span>
                  <span className="col-span-2 row-start-2 text-sm leading-relaxed text-ink-fg-muted md:col-span-1 md:row-start-auto">
                    {project.description}
                  </span>
                  <ArrowUpRight
                    size={16}
                    aria-hidden
                    className="mt-0.5 text-ink-fg-muted transition-colors group-hover:text-brand-300"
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
