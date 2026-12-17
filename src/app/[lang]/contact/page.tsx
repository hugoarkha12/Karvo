import { getDictionary, getLocale } from "@/i18n/get-dictionary";
import { href } from "@/i18n/config";
import { pageMetadata } from "@/lib/metadata";
import { Section } from "@/components/ui/Section";
import { LeadForm } from "@/components/modals/LeadForm";
import { PageHero } from "@/components/sections/shared";

export const generateMetadata = () => pageMetadata("contact", "/contact");

export default async function ContactPage() {
  const [locale, dict] = await Promise.all([getLocale(), getDictionary()]);
  const { contact: copy, forms } = dict;

  return (
    <>
      <PageHero eyebrow={copy.hero.eyebrow} title={copy.hero.title} body={copy.hero.body} />

      <Section tone="white">
        <div className="grid gap-12 lg:grid-cols-12">
          <ul data-anim="stagger" className="flex flex-col gap-6 lg:col-span-4">
            {copy.audiences.map((audience) => (
              <li key={audience.title} className="border-t border-line pt-4">
                <h2 className="text-h4">{audience.title}</h2>
                <p className="mt-2 text-p-sm text-ink-soft">{audience.desc}</p>
              </li>
            ))}
          </ul>
          <div className="overflow-hidden rounded-card border border-line bg-surface lg:col-span-8">
            <LeadForm
              kind="contact"
              inline
              locale={locale}
              copy={forms.contact}
              options={{ typeOptions: forms.contact.typeOptions }}
              requiredHint={forms.requiredHint}
              errorMessage={forms.error}
              closeLabel={dict.common.close}
              privacy={{ href: href(locale, "/privacy"), label: forms.privacyLink }}
            />
          </div>
        </div>
      </Section>
    </>
  );
}
