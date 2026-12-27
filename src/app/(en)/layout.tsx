import { SiteDocument, siteMetadata } from "@/components/site-document";

export { viewport } from "@/components/site-document";
export const metadata = siteMetadata("en");

export default function EnglishLayout({ children }: LayoutProps<"/">) {
  return <SiteDocument lang="en">{children}</SiteDocument>;
}
