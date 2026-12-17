import { getDictionary } from "@/i18n/get-dictionary";
import { pageMetadata } from "@/lib/metadata";
import { Section } from "@/components/ui/Section";
import { Tag } from "@/components/ui/Tag";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { Steps, Vision } from "@/components/sections/home";
import { PageHero } from "@/components/sections/shared";

export const generateMetadata = () => pageMetadata("technology", "/technology");

export default async function TechnologyPage() {
  const dict = await getDictionary();
  const { technology: copy, common } = dict;

  return (
    <>
      <PageHero eyebrow={copy.hero.eyebrow} title={copy.hero.title} body={copy.hero.body} badges={[common.inDevelopment]} />

      <Section tone="blue">
        <SectionHeader
          tone="blue"
          eyebrow={copy.engine.eyebrow}
          headline={copy.engine.headline}
          aside={
            <p data-anim="copy" className="text-p-lg text-on-dark-soft">
              {copy.engine.body}
            </p>
          }
        />
        <div className="mt-14">
          <Steps steps={copy.engine.steps} tone="blue" />
        </div>
        <p className="mt-6 text-p-sm text-on-dark-soft">
          {copy.engine.legend.planned}: {copy.engine.steps.length} / {copy.engine.legend.implemented}: 0
        </p>
      </Section>

      <Section>
        <SectionHeader eyebrow={copy.modules.eyebrow} headline={copy.modules.headline} />
        <ul data-anim="stagger" className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {copy.modules.items.map((item) => (
            <li key={item.key} className="rounded-card border border-line bg-surface p-6 lg:p-8">
              <Tag className="mb-6">{common.planned}</Tag>
              <h3 className="text-h4">{item.title}</h3>
              <p className="mt-3 text-p-sm text-ink-soft">{item.desc}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Vision copy={dict.home.vision} />

      <Section>
        <SectionHeader
          eyebrow={copy.validation.eyebrow}
          headline={copy.validation.headline}
          aside={
            <p data-anim="copy" className="text-p-lg text-ink-soft">
              {copy.validation.body}
            </p>
          }
        />
      </Section>
    </>
  );
}
