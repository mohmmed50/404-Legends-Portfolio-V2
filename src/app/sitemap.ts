import type { MetadataRoute } from "next";
import { LANG_PATH } from "@/lib/i18n";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const languages = {
    en: new URL(LANG_PATH.en, SITE.url).href,
    ar: new URL(LANG_PATH.ar, SITE.url).href,
  };

  return [
    ...Object.values(languages).map((url) => ({
      url,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 1,
      alternates: { languages },
    })),
    ...["about", "services", "process", "projects", "technology", "contact"].map(
      (section) => ({
        url: `${SITE.url}/#${section}`,
        lastModified,
        changeFrequency: "monthly" as const,
        priority: 0.6,
      })
    ),
  ];
}
