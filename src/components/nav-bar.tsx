"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Languages, Menu, X } from "lucide-react";
import { LANG_PATH, type Dictionary, type Lang } from "@/lib/i18n";
import { NAV_SECTIONS } from "@/lib/site";

export function NavBar({ lang, t }: { lang: Lang; t: Dictionary["nav"] }) {
  const otherLang = lang === "en" ? "ar" : "en";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_SECTIONS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: [0, 0.25, 0.5, 1] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "bg-ink/85 backdrop-blur-md border-b border-line"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav
        aria-label={t.primary}
        className="mx-auto flex h-[4.5rem] max-w-(--container-max) items-center justify-between px-6 lg:px-10"
      >
        <Link
          href="#top"
          className="flex items-center gap-2.5 shrink-0"
          aria-label={t.home}
        >
          <Image
            src="/brand/mark.svg"
            alt=""
            width={34}
            height={34}
            priority
            className="h-8 w-8"
          />
          <span
            dir="ltr"
            className="font-display font-semibold text-[1.05rem] tracking-tight text-ink-fg"
          >
            404 <span className="text-brand-400">LEGEND</span>
          </span>
        </Link>

        <ul className="hidden md:flex items-center gap-4 lg:gap-8">
          {NAV_SECTIONS.map((id) => {
            const isActive = active === id;
            return (
              <li key={id}>
                <Link
                  href={`#${id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={`text-sm transition-colors ${
                    isActive
                      ? "text-ink-fg"
                      : "text-ink-fg-muted hover:text-ink-fg"
                  }`}
                >
                  {t[id]}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2 lg:gap-4">
          <Link
            href={LANG_PATH[otherLang]}
            hrefLang={otherLang}
            lang={otherLang}
            // A prefetch would run before the cookie is set and cache the redirect to /ar.
            prefetch={false}
            onClick={() => {
              document.cookie = `lang=${otherLang}; path=/; max-age=31536000; samesite=lax`;
            }}
            className="inline-flex h-11 items-center gap-1.5 px-2 text-sm text-ink-fg-muted transition-colors hover:text-ink-fg"
          >
            <Languages size={16} aria-hidden />
            {otherLang === "ar" ? "العربية" : "English"}
          </Link>
          <Link
            href="#contact"
            className="hidden md:inline-flex items-center whitespace-nowrap rounded-md bg-brand-500 hover:bg-brand-400 transition-colors px-4 py-2 text-sm font-medium text-white"
          >
            {t.start}
          </Link>
          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center h-11 w-11 -me-2 text-ink-fg"
            aria-label={open ? t.closeMenu : t.openMenu}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="md:hidden bg-ink border-t border-line">
          <ul className="px-6 py-4 flex flex-col gap-1">
            {NAV_SECTIONS.map((id) => (
              <li key={id}>
                <Link
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  className="block py-2.5 text-base text-ink-fg-muted hover:text-ink-fg transition-colors"
                >
                  {t[id]}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <Link
                href="#contact"
                onClick={() => setOpen(false)}
                className="inline-flex w-full items-center justify-center rounded-md bg-brand-500 px-4 py-2.5 text-sm font-medium text-white"
              >
                {t.start}
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
