import type { NextConfig } from "next";

// Arab League members, as the country codes Vercel puts in x-vercel-ip-country.
const ARAB_COUNTRIES =
  "(DZ|BH|KM|DJ|EG|IQ|JO|KW|LB|LY|MA|MR|OM|PS|QA|SA|SD|SO|SY|TN|AE|YE)";

const nextConfig: NextConfig = {
  // The language switch stores the visitor's choice in the "lang" cookie, and it wins over the country.
  async redirects() {
    const toArabic = { source: "/", destination: "/ar", permanent: false };
    return [
      { ...toArabic, has: [{ type: "cookie", key: "lang", value: "ar" }] },
      {
        ...toArabic,
        has: [
          { type: "header", key: "x-vercel-ip-country", value: ARAB_COUNTRIES },
        ],
        missing: [{ type: "cookie", key: "lang", value: "en" }],
      },
    ];
  },
  turbopack: {
    root: __dirname,
  },
  images: {
    qualities: [75, 90],
  },
};

export default nextConfig;
