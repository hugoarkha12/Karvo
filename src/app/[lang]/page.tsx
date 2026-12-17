import { getDictionary, getLocale } from "@/i18n/get-dictionary";
import { pageMetadata } from "@/lib/metadata";
import {
  Access,
  Hero,
  Origin,
  Products,
  TechPreview,
  Thesis,
  UseCases,
  Vision,
} from "@/components/sections/home";

export const generateMetadata = () => pageMetadata("home", "");

export default async function HomePage() {
  const [locale, dict] = await Promise.all([getLocale(), getDictionary()]);

  return (
    <>
      <Hero locale={locale} copy={dict.home.hero} common={dict.common} />
      <Thesis copy={dict.home.thesis} />
      <Products locale={locale} copy={dict.home.products} mock={dict.mock} common={dict.common} />
      <TechPreview locale={locale} copy={dict.home.tech} />
      <UseCases copy={dict.home.useCases} />
      <Vision copy={dict.home.vision} />
      <Origin locale={locale} copy={dict.home.origin} />
      <Access copy={dict.home.access} />
    </>
  );
}
