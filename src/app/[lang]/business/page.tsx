import { getDictionary } from "@/i18n/get-dictionary";
import { pageMetadata } from "@/lib/metadata";
import { Section } from "@/components/ui/Section";
import { ModalTrigger } from "@/components/modals/ModalTrigger";
import { BusinessDashboard } from "@/components/visuals/Mockups";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { Capabilities, CtaBand, PageHero } from "@/components/sections/shared";

export const generateMetadata = () => pageMetadata("business", "/business");

export default async function BusinessPage() {
  const { business: copy, mock, common } = await getDictionary();

  return (
    <>
      <PageHero
        eyebrow={copy.hero.eyebrow}
        title={copy.hero.title}
        body={copy.hero.body}
        badges={[common.inDevelopment]}
      >
        <ModalTrigger modal="business">{copy.hero.cta}</ModalTrigger>
      </PageHero>

      <Capabilities {...copy.capabilities} />

      <Section>
        <SectionHeader
          eyebrow={copy.demo.eyebrow}
          headline={copy.demo.headline}
          aside={
            <p data-anim="copy" className="text-p-md text-ink-soft">
              {copy.demo.body}
            </p>
          }
        />
        <div className="mt-14 grid items-start gap-10 lg:grid-cols-12">
          <div data-anim="fade" className="lg:col-span-8">
            <BusinessDashboard copy={mock.business} />
            <p className="mt-4 text-[0.9375rem] text-ink-muted">{common.demo}</p>
          </div>
          <ol data-anim="stagger" className="flex flex-col gap-3 lg:col-span-4">
            {copy.demo.steps.map((step, index) => (
              <li key={step} className="flex gap-4 rounded-card border border-line bg-surface p-4">
                <span className="text-eyebrow tabular-nums text-accent">0{index + 1}</span>
                <span className="text-p-sm">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section tone="white">
        <SectionHeader eyebrow={copy.useCases.eyebrow} headline={copy.useCases.headline} />
        <ul data-anim="stagger" className="mt-14 grid gap-5 md:grid-cols-2">
          {copy.useCases.items.map((item) => (
            <li key={item.title} className="rounded-card border border-line p-6 lg:p-8">
              <h3 className="mb-6 text-h4">{item.title}</h3>
              <dl className="flex flex-col gap-4 text-p-sm">
                {(["problem", "flow", "benefit"] as const).map((key) => (
                  <div key={key}>
                    <dt className="mb-1 text-eyebrow uppercase text-accent">{copy.useCases.labels[key]}</dt>
                    <dd className="text-ink-soft">{item[key]}</dd>
                  </div>
                ))}
              </dl>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand headline={copy.cta.headline} body={copy.cta.body} note={copy.cta.note}>
        <ModalTrigger modal="business" variant="white">
          {copy.cta.button}
        </ModalTrigger>
      </CtaBand>
    </>
  );
}
