import { getDictionary } from "@/i18n/get-dictionary";
import { pageMetadata } from "@/lib/metadata";
import { Section } from "@/components/ui/Section";
import { ModalTrigger } from "@/components/modals/ModalTrigger";
import { PayHomeScreen, PayQuoteScreen, PayReviewScreen } from "@/components/visuals/Mockups";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { Capabilities, CtaBand, PageHero } from "@/components/sections/shared";

export const generateMetadata = () => pageMetadata("pay", "/pay");

export default async function PayPage() {
  const { pay: copy, mock, common } = await getDictionary();
  const screens = [PayHomeScreen, PayQuoteScreen, PayReviewScreen];

  return (
    <>
      <PageHero
        eyebrow={copy.hero.eyebrow}
        title={copy.hero.title}
        body={copy.hero.body}
        badges={[common.inDevelopment]}
      >
        <ModalTrigger modal="pay">{copy.hero.cta}</ModalTrigger>
      </PageHero>

      <Capabilities {...copy.capabilities} />

      <Section>
        <SectionHeader
          eyebrow={copy.screens.eyebrow}
          headline={copy.screens.headline}
          aside={
            <p data-anim="copy" className="text-p-md text-ink-soft">
              {copy.screens.body}
            </p>
          }
        />
        <ul data-anim="stagger" className="mt-14 grid gap-10 md:grid-cols-3">
          {screens.map((Screen, index) => (
            <li key={copy.screens.labels[index]}>
              <Screen copy={mock.pay} />
              <p className="mt-5 text-center text-p-sm text-ink-soft">{copy.screens.labels[index]}</p>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-center text-[0.9375rem] text-ink-muted">{common.demo}</p>
      </Section>

      <Section tone="white">
        <SectionHeader
          eyebrow={copy.useCases.eyebrow}
          headline={copy.useCases.headline}
          aside={
            <p data-anim="copy" className="text-p-md text-ink-soft">
              {copy.useCases.note}
            </p>
          }
        />
        <ul data-anim="stagger" className="mt-14 grid gap-5 md:grid-cols-3">
          {copy.useCases.items.map((item) => (
            <li key={item.title} className="rounded-card border border-line p-6 lg:p-8">
              <h3 className="text-h4">{item.title}</h3>
              <p className="mt-3 text-p-sm text-ink-soft">{item.desc}</p>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand headline={copy.cta.headline} body={copy.cta.body} note={copy.cta.note}>
        <ModalTrigger modal="pay" variant="white">
          {copy.cta.button}
        </ModalTrigger>
      </CtaBand>
    </>
  );
}
