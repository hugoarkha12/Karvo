import type { Metadata } from "next";
import { getDictionary, getLocale } from "@/i18n/get-dictionary";
import { href, locales, ogLocales, type PagePath } from "@/i18n/config";

type PageKey = keyof Awaited<ReturnType<typeof getDictionary>>["meta"]["pages"];

/**
 * Metadatos por página e idioma: título, descripción, canonical, hreflang y
 * Open Graph. Cada `page.tsx` exporta `generateMetadata = () => pageMetadata(...)`.
 */
export async function pageMetadata(key: PageKey, path: PagePath): Promise<Metadata> {
  const [locale, { meta }] = await Promise.all([getLocale(), getDictionary()]);
  const page = meta.pages[key];

  return {
    title: page.title,
    description: page.description,
    keywords: meta.keywords,
    alternates: {
      canonical: href(locale, path),
      languages: {
        ...Object.fromEntries(locales.map((l) => [l, href(l, path)])),
        "x-default": href("es", path),
      },
    },
    openGraph: {
      type: "website",
      siteName: meta.siteName,
      url: href(locale, path),
      title: page.title,
      description: meta.ogDescription,
      locale: ogLocales[locale],
      alternateLocale: locales.filter((l) => l !== locale).map((l) => ogLocales[l]),
    },
    twitter: { card: "summary_large_image", title: page.title, description: meta.ogDescription },
  };
}
