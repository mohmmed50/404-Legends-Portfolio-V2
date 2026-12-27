import { IBM_Plex_Sans_Arabic } from "next/font/google";
import { SiteDocument, siteMetadata } from "@/components/site-document";

export { viewport } from "@/components/site-document";
export const metadata = siteMetadata("ar");

// No Arial fallback: it has Latin glyphs and would win over the brand fonts.
const plexArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-plex-arabic",
  subsets: ["arabic"],
  weight: ["400", "500", "600"],
  adjustFontFallback: false,
  // Preloading would also load it on the English page.
  preload: false,
});

export default function ArabicLayout({ children }: LayoutProps<"/ar">) {
  return (
    <SiteDocument lang="ar" className={plexArabic.variable}>
      {children}
    </SiteDocument>
  );
}
