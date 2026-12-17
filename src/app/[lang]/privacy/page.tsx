import { getDictionary, getLocale } from "@/i18n/get-dictionary";
import { href } from "@/i18n/config";
import { pageMetadata } from "@/lib/metadata";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/sections/shared";

export const generateMetadata = () => pageMetadata("privacy", "/privacy");

export default async function PrivacyPage() {
  const [locale, dict] = await Promise.all([getLocale(), getDictionary()]);
  const { legal } = dict;
  const copy = legal.privacy;

  return (
    <>
      <PageHero eyebrow={copy.eyebrow} title={copy.title} body={legal.draftNotice} />
      <Section tone="white">
        <div className="mx-auto max-w-3xl">
          <ul className="flex flex-col gap-10">
            {copy.sections.map((section) => (
              <li key={section.title}>
                <h2 className="text-h4">{section.title}</h2>
                <p className="mt-3 text-p-md text-ink-soft">{section.body}</p>
              </li>
            ))}
          </ul>
          <p className="mt-14 text-p-md text-ink-soft">{legal.contactNote}</p>
          <div className="mt-6">
            <Button href={href(locale, "/contact")} variant="outline" arrow>
              {legal.contactCta}
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
