import Image from "next/image";
import Link from "next/link";
import { Mail } from "lucide-react";
import type { Dictionary } from "@/lib/i18n";
import { NAV_SECTIONS, SITE } from "@/lib/site";

const LINKS = [...NAV_SECTIONS, "contact"] as const;

function WhatsappMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" width={16} height={16} aria-hidden className={className}>
      <path
        fill="currentColor"
        d="M8.02 0A7.94 7.94 0 0 0 1.1 11.9L0 16l4.2-1.1A7.94 7.94 0 1 0 8.02 0Zm0 1.46a6.48 6.48 0 0 1 5.54 9.86l-.2.32.65 2.38-2.44-.64-.31.18a6.48 6.48 0 1 1-3.24-12.1Zm-2.6 3.5c-.14 0-.36.05-.55.26-.19.2-.72.7-.72 1.7s.74 1.98.84 2.12c.1.13 1.43 2.28 3.54 3.1 1.75.68 2.11.55 2.49.51.38-.03 1.22-.5 1.4-.98.17-.48.17-.9.12-.98-.05-.09-.19-.14-.4-.24-.2-.1-1.22-.6-1.41-.67-.19-.07-.33-.1-.47.1-.14.21-.53.67-.65.8-.12.14-.24.16-.44.06-.2-.1-.86-.32-1.63-1.01-.6-.54-1.01-1.2-1.13-1.4-.12-.21-.01-.32.09-.42.09-.09.2-.24.3-.36.1-.12.13-.2.2-.34.07-.14.03-.26-.02-.36-.05-.1-.45-1.12-.63-1.53-.15-.36-.3-.36-.44-.37h-.38Z"
      />
    </svg>
  );
}

function GithubMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" width={16} height={16} aria-hidden className={className}>
      <path
        fill="currentColor"
        d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"
      />
    </svg>
  );
}

function FacebookMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width={16} height={16} aria-hidden className={className}>
      <path
        fill="currentColor"
        d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.234 2.686.234v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z"
      />
    </svg>
  );
}

function LinkedinMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width={16} height={16} aria-hidden className={className}>
      <path
        fill="currentColor"
        d="M22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0zM7.12 20.452H3.56V9h3.56v11.452zM5.34 7.433a2.06 2.06 0 110-4.121 2.06 2.06 0 010 4.121zm15.112 13.019h-3.56v-5.569c0-1.328-.024-3.037-1.851-3.037-1.853 0-2.137 1.446-2.137 2.941v5.665h-3.56V9h3.417v1.561h.049c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.371 4.267 5.455v6.286z"
      />
    </svg>
  );
}

const SOCIALS = [
  { href: SITE.socials.github, key: "github", Mark: GithubMark },
  { href: SITE.socials.facebook, key: "facebook", Mark: FacebookMark },
  { href: SITE.socials.linkedin, key: "linkedin", Mark: LinkedinMark },
] as const;

export function Footer({ t }: { t: Dictionary }) {
  return (
    <footer className="border-t border-line bg-ink">
      <div className="mx-auto max-w-(--container-max) px-6 lg:px-10 py-14">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-sm">
            <Link href="#top" className="inline-flex items-center gap-2.5">
              <Image
                src="/brand/mark.svg"
                alt=""
                width={28}
                height={28}
                className="h-7 w-7"
              />
              <span
                dir="ltr"
                className="font-display font-semibold text-base text-ink-fg"
              >
                404 <span className="text-brand-400">LEGEND</span>
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-ink-fg-muted">
              {t.meta.tagline} {t.footer.blurb}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Link
                href={`mailto:${SITE.email}`}
                aria-label={t.footer.email}
                className="inline-flex h-11 items-center gap-2 rounded-md border border-line px-3 text-sm text-ink-fg-muted transition-colors hover:border-brand-400/60 hover:text-brand-200"
              >
                <Mail size={16} />
                {SITE.email}
              </Link>
              <Link
                href={SITE.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.footer.whatsapp}
                className="inline-flex h-11 items-center gap-2 rounded-md border border-line px-3 text-sm text-ink-fg-muted transition-colors hover:border-brand-400/60 hover:text-brand-200"
              >
                <WhatsappMark />
                {t.contact.whatsapp}
              </Link>
            </div>

            <div className="mt-3 flex items-center gap-2">
              {SOCIALS.map(({ href, key, Mark }) => (
                <Link
                  key={key}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t.footer[key]}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-line text-ink-fg-muted transition-colors hover:border-brand-400/60 hover:text-brand-200"
                >
                  <Mark />
                </Link>
              ))}
            </div>
          </div>

          <nav
            aria-label={t.nav.footer}
            className="grid grid-cols-2 gap-x-10 gap-y-2 sm:grid-cols-3"
          >
            {LINKS.map((id) => (
              <Link
                key={id}
                href={`#${id}`}
                className="py-2 text-sm text-ink-fg-muted hover:text-ink-fg transition-colors"
              >
                {t.nav[id]}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-xs text-ink-fg-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} <bdi>{SITE.name}</bdi>. {t.footer.rights}
          </p>
          <p className="font-mono">{t.footer.motto}</p>
        </div>
      </div>
    </footer>
  );
}
