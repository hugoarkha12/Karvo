import type { MetadataRoute } from "next";
import { href, locales, pages } from "@/i18n/config";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.flatMap((path) => {
    const languages = Object.fromEntries(locales.map((locale) => [locale, `${siteUrl}${href(locale, path)}`]));
    return locales.map((locale) => ({
      url: `${siteUrl}${href(locale, path)}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.7,
      alternates: { languages },
    }));
  });
}
