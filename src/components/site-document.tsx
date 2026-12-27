import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import type { ReactNode } from "react";
import { DICTIONARY, LANG_PATH, type Lang } from "@/lib/i18n";
import { SITE } from "@/lib/site";
import "@/app/globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export function siteMetadata(lang: Lang): Metadata {
  const { locale, tagline, description, keywords } = DICTIONARY[lang].meta;
  const title = `${SITE.name} — ${tagline}`;

  return {
    metadataBase: new URL(SITE.url),
    title: { default: title, template: `%s — ${SITE.name}` },
    description,
    applicationName: SITE.name,
    keywords,
    authors: [{ name: SITE.name, url: SITE.url }],
    creator: SITE.name,
    publisher: SITE.name,
    alternates: {
      canonical: LANG_PATH[lang],
      languages: { ...LANG_PATH, "x-default": LANG_PATH.en },
    },
    openGraph: {
      type: "website",
      siteName: SITE.name,
      title,
      description,
      url: LANG_PATH[lang],
      locale,
      // Set here because the image file sits above both root layouts.
      images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image", title, description },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    icons: {
      icon: [
        { url: "/brand/favicon-32.png", sizes: "32x32", type: "image/png" },
        { url: "/brand/favicon-16.png", sizes: "16x16", type: "image/png" },
      ],
      apple: "/brand/mark-192.png",
    },
    category: "technology",
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0c" },
    { media: "(prefers-color-scheme: light)", color: "#0a0a0c" },
  ],
  colorScheme: "dark",
};

export function SiteDocument({
  lang,
  className = "",
  children,
}: {
  lang: Lang;
  className?: string;
  children: ReactNode;
}) {
  const t = DICTIONARY[lang];

  return (
    <html
      lang={lang}
      dir={t.dir}
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} ${className} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-ink text-ink-fg">
        <noscript>
          <style>{`[data-splash]{display:none !important}[style*="opacity"]{opacity:1 !important}`}</style>
        </noscript>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:start-4 focus:z-[100] focus:rounded-md focus:bg-brand-500 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          {t.skip}
        </a>
        {children}
      </body>
    </html>
  );
}
