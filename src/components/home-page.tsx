import { NavBar } from "@/components/nav-bar";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { ProblemProvider } from "@/components/problem-context";
import { Services } from "@/components/services";
import { OurProjects } from "@/components/our-projects";
import { Technology } from "@/components/technology";
import { CTA } from "@/components/cta";
import { Footer } from "@/components/footer";
import { TrackRecord } from "@/components/track-record";
import { DICTIONARY, LANG_PATH, type Lang } from "@/lib/i18n";
import { SITE } from "@/lib/site";

const jsonLd = (lang: Lang) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE.url}/#organization`,
      name: SITE.name,
      url: SITE.url,
      email: SITE.email,
      telephone: SITE.phone,
      description: DICTIONARY[lang].meta.description,
      logo: `${SITE.url}/brand/mark-512.png`,
      sameAs: [
        SITE.socials.github,
        SITE.socials.facebook,
        SITE.socials.linkedin,
      ],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        email: SITE.email,
        telephone: SITE.phone,
        availableLanguage: ["en", "ar"],
      },
      knowsAbout: [
        "Software Engineering",
        "Web Application Development",
        "Mobile Application Development",
        "System Architecture",
        "Automation",
        "Artificial Intelligence",
        "System Integration",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      url: new URL(LANG_PATH[lang], SITE.url).href,
      name: SITE.name,
      publisher: { "@id": `${SITE.url}/#organization` },
      inLanguage: lang,
    },
  ],
});

export function HomePage({ lang }: { lang: Lang }) {
  const t = DICTIONARY[lang];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(lang)) }}
      />
      <NavBar lang={lang} t={t.nav} />
      <ProblemProvider>
        <main id="main" className="flex-1">
          <Hero t={t.hero} projects={t.projects.items} />
          <TrackRecord t={t.track} />
          <OurProjects t={t.projects} />
          <Services t={t.services} />
          <About t={t.about} />
          <Technology t={t.technology} />
          <CTA t={t.contact} problems={t.hero.items} />
        </main>
      </ProblemProvider>
      <Footer t={t} />
    </>
  );
}
