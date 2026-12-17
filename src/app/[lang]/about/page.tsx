import { getDictionary, getLocale } from "@/i18n/get-dictionary";
import { href } from "@/i18n/config";
import { pageMetadata } from "@/lib/metadata";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { PageHero } from "@/components/sections/shared";

export const generateMetadata = () => pageMetadata("about", "/about");

export default async function AboutPage() {
  const [locale, dict] = await Promise.all([getLocale(), getDictionary()]);
  const { about: copy } = dict;

  return (
    <>
      <PageHero eyebrow={copy.hero.eyebrow} title={copy.hero.title} body={copy.hero.body} />

      <Section tone="white">
        <SectionHeader
          eyebrow={copy.origin.eyebrow}
          headline={copy.origin.headline}
          aside={
            <p data-anim="copy" className="text-p-lg text-ink-soft">
              {copy.origin.body}
            </p>
          }
        />
      </Section>

      <Section tone="blue">
        <p className="mb-6 text-eyebrow uppercase text-on-dark-soft">{copy.mission.eyebrow}</p>
        <ul data-anim="stagger" className="grid gap-10 md:grid-cols-2">
          {copy.mission.items.map((item) => (
            <li key={item.title}>
              <h2 className="text-h2">{item.title}</h2>
              <p className="mt-4 max-w-xl text-p-lg text-on-dark-soft">{item.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <SectionHeader eyebrow={copy.principles.eyebrow} headline={copy.principles.headline} />
        <ul data-anim="stagger" className="mt-14 grid gap-5 md:grid-cols-3">
          {copy.principles.items.map((item, index) => (
            <li key={item} className="rounded-card border border-line bg-surface p-6 lg:p-8">
              <p className="mb-6 text-eyebrow tabular-nums text-accent">0{index + 1}</p>
              <p className="text-p-md">{item}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="white">
        <SectionHeader eyebrow={copy.team.eyebrow} headline={copy.team.headline} />
        <ul data-anim="stagger" className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {copy.team.members.map((member) => (
            <li key={member.name} className="rounded-card border border-line p-6">
              {/* Sin fotos ni enlaces hasta confirmar nombres completos y cargos. */}
              <div className="mb-8 grid aspect-square place-items-center rounded-card bg-accent/10 text-h2 text-accent">
                {member.name.charAt(0)}
              </div>
              <h3 className="text-p-lg">{member.name}</h3>
              <p className="mt-1 text-p-sm text-ink-muted">{member.role}</p>
            </li>
          ))}
        </ul>
        <div className="mt-12">
          <Button href={href(locale, "/contact")} arrow>
            {dict.footer.columns[1]?.links[2]?.label ?? "Contact"}
          </Button>
        </div>
      </Section>
    </>
  );
}
