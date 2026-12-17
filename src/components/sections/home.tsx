import type { Dictionary } from "@/i18n/dictionaries/es";
import { href, type Locale } from "@/i18n/config";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Tag } from "@/components/ui/Tag";
import { ArrowIcon } from "@/components/ui/Icons";
import { ModalTrigger } from "@/components/modals/ModalTrigger";
import { NetworkVisual } from "@/components/visuals/NetworkVisual";
import { BusinessDashboard, PayHomeScreen } from "@/components/visuals/Mockups";
import { SectionHeader } from "./SectionHeader";

type Home = Dictionary["home"];
type Common = Dictionary["common"];

const delay = (seconds: number) => ({ "--delay": `${seconds}s` }) as React.CSSProperties;

export function Hero({ locale, copy, common }: { locale: Locale; copy: Home["hero"]; common: Common }) {
  return (
    <section className="px-gutter pt-6 pb-section lg:pt-10">
      <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <p className="intro-slide mb-8 text-eyebrow font-medium uppercase text-accent" style={delay(0.05)}>
            {copy.eyebrow}
          </p>
          <h1 className="text-display text-balance">
            <span className="intro-rise block" style={delay(0.1)}>
              {copy.title}
            </span>
          </h1>
          <p className="intro-slide mt-8 max-w-[40rem] text-p-lg text-ink-soft" style={delay(0.3)}>
            {copy.body}
          </p>
          <div className="intro-slide mt-10 flex flex-wrap gap-3" style={delay(0.4)}>
            <Button href={href(locale, copy.primaryHref)} arrow>
              {copy.primaryCta}
            </Button>
            <Button href={href(locale, copy.secondaryHref)} variant="outline">
              {copy.secondaryCta}
            </Button>
          </div>
        </div>
        <div className="intro-slide lg:col-span-5" style={delay(0.35)}>
          <NetworkVisual label={copy.visualAlt} caption={common.conceptual} />
        </div>
      </Container>
    </section>
  );
}

export function Thesis({ copy }: { copy: Home["thesis"] }) {
  return (
    <Section id="tesis" tone="white">
      <SectionHeader
        eyebrow={copy.eyebrow}
        headline={copy.headline}
        aside={
          <p data-anim="copy" className="text-p-lg text-ink-soft">
            {copy.body}
          </p>
        }
      />
      <ul data-anim="stagger" className="mt-14 grid gap-px overflow-hidden rounded-card bg-line md:grid-cols-3">
        {copy.points.map((point, index) => (
          <li key={point.title} className="bg-surface p-6 lg:p-8">
            <p className="mb-6 text-eyebrow tabular-nums text-accent">0{index + 1}</p>
            <h3 className="text-h4">{point.title}</h3>
            <p className="mt-3 text-p-sm text-ink-soft">{point.desc}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function Products({
  locale,
  copy,
  mock,
  common,
}: {
  locale: Locale;
  copy: Home["products"];
  mock: Dictionary["mock"];
  common: Common;
}) {
  return (
    <Section id="productos">
      <SectionHeader
        eyebrow={copy.eyebrow}
        headline={copy.headline}
        aside={
          <p data-anim="copy" className="text-p-lg text-ink-soft">
            {copy.sub}
          </p>
        }
      />
      {/* Dos tarjetas del mismo tamaño: la misma altura mínima y el mismo peso visual. */}
      <ul data-anim="stagger" className="mt-14 grid gap-5 md:grid-cols-2">
        {copy.items.map((item) => (
          <li key={item.key} className="flex">
            <a
              href={href(locale, item.href)}
              className="group flex w-full flex-col overflow-hidden rounded-card border border-line bg-surface transition-colors duration-300 hover:border-accent"
            >
              <div className="flex h-80 items-start justify-center overflow-hidden bg-canvas px-6 pt-8">
                <div className="w-full max-w-md">
                  {item.key === "pay" ? (
                    <PayHomeScreen copy={mock.pay} />
                  ) : (
                    <BusinessDashboard copy={mock.business} />
                  )}
                </div>
              </div>
              <div className="flex flex-1 flex-col p-6 lg:p-8">
                <div className="mb-4 flex flex-wrap items-center gap-2">
                  <Tag variant="accent">{common.inDevelopment}</Tag>
                  <Tag>{common.demo}</Tag>
                </div>
                <p className="text-eyebrow uppercase text-ink-muted">{item.audience}</p>
                <h3 className="mt-2 text-h3">{item.name}</h3>
                <p className="mt-3 text-p-sm text-ink-soft">{item.desc}</p>
                <span className="mt-8 inline-flex items-center gap-3 text-p-md text-accent">
                  {item.cta}
                  <ArrowIcon className="w-7 transition-transform duration-500 ease-out-expo group-hover:translate-x-2" />
                </span>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/** Pasos numerados en fila (home y tecnología). */
export function Steps({
  steps,
  tone = "light",
}: {
  steps: { title: string; desc: string }[];
  tone?: "light" | "blue";
}) {
  const blue = tone === "blue";
  return (
    <ol data-anim="stagger" className="grid gap-4 md:grid-cols-5">
      {steps.map((step, index) => (
        <li
          key={step.title}
          className={blue ? "rounded-card border border-white/30 p-5" : "rounded-card border border-line bg-surface p-5"}
        >
          <p className={blue ? "mb-5 text-eyebrow tabular-nums text-on-dark-soft" : "mb-5 text-eyebrow tabular-nums text-accent"}>
            0{index + 1}
          </p>
          <h3 className="text-p-lg">{step.title}</h3>
          <p className={blue ? "mt-2 text-p-sm text-on-dark-soft" : "mt-2 text-p-sm text-ink-soft"}>{step.desc}</p>
        </li>
      ))}
    </ol>
  );
}

export function TechPreview({ locale, copy }: { locale: Locale; copy: Home["tech"] }) {
  return (
    <Section tone="blue">
      <SectionHeader
        tone="blue"
        eyebrow={copy.eyebrow}
        headline={copy.headline}
        aside={
          <>
            <p data-anim="copy" className="text-p-lg text-on-dark-soft">
              {copy.body}
            </p>
          </>
        }
      />
      <div className="mt-14">
        <Steps steps={copy.steps} tone="blue" />
      </div>
      <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-p-sm text-on-dark-soft">{copy.note}</p>
        <Button href={href(locale, copy.href)} variant="white" arrow>
          {copy.cta}
        </Button>
      </div>
    </Section>
  );
}

export function UseCases({ copy }: { copy: Home["useCases"] }) {
  return (
    <Section>
      <SectionHeader
        eyebrow={copy.eyebrow}
        headline={copy.headline}
        aside={
          <p data-anim="copy" className="text-p-md text-ink-soft">
            {copy.note}
          </p>
        }
      />
      <div data-anim="stagger" className="mt-14 grid gap-5 md:grid-cols-2">
        {copy.groups.map((group) => (
          <div key={group.title} className="rounded-card border border-line bg-surface p-6 lg:p-8">
            <h3 className="mb-6 text-h4 text-accent">{group.title}</h3>
            <ul className="divide-y divide-line">
              {group.items.map((item) => (
                <li key={item} className="py-4 text-p-md">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function Vision({ copy }: { copy: Home["vision"] }) {
  return (
    <Section tone="white">
      <SectionHeader
        eyebrow={copy.eyebrow}
        headline={copy.headline}
        aside={
          <p data-anim="copy" className="text-p-lg text-ink-soft">
            {copy.body}
          </p>
        }
      />
      <ol data-anim="stagger" className="mt-14 grid gap-4 md:grid-cols-4">
        {copy.stages.map((stage, index) => (
          <li key={stage.title} className="relative rounded-card border border-line p-6">
            <span
              className="mb-6 block h-1.5 rounded-full bg-accent"
              style={{ width: `${(index + 1) * 25}%` }}
              aria-hidden
            />
            <h3 className="text-h4">{stage.title}</h3>
            <p className="mt-3 text-p-sm text-ink-soft">{stage.desc}</p>
          </li>
        ))}
      </ol>
      <p className="mt-8 max-w-3xl text-p-sm text-ink-muted">{copy.disclaimer}</p>
    </Section>
  );
}

export function Origin({ locale, copy }: { locale: Locale; copy: Home["origin"] }) {
  return (
    <Section>
      <SectionHeader
        eyebrow={copy.eyebrow}
        headline={copy.headline}
        aside={
          <>
            <p data-anim="copy" className="text-p-lg text-ink-soft">
              {copy.body}
            </p>
            <div>
              <Button href={href(locale, copy.href)} variant="outline" arrow>
                {copy.cta}
              </Button>
            </div>
          </>
        }
      />
    </Section>
  );
}

export function Access({ copy }: { copy: Home["access"] }) {
  return (
    <Section id="acceso" tone="blue">
      <SectionHeader
        tone="blue"
        eyebrow={copy.eyebrow}
        headline={copy.headline}
        aside={
          <p data-anim="copy" className="text-p-lg text-on-dark-soft">
            {copy.body}
          </p>
        }
      />
      <ul data-anim="stagger" className="mt-14 grid gap-5 md:grid-cols-2">
        {copy.cards.map((card) => (
          <li key={card.key} className="flex flex-col rounded-card bg-white p-6 text-ink lg:p-8">
            <h3 className="text-h3 text-accent">{card.title}</h3>
            <p className="mt-3 mb-10 text-p-md text-ink-soft">{card.desc}</p>
            <div className="mt-auto">
              <ModalTrigger modal={card.key as "pay" | "business"}>{card.cta}</ModalTrigger>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
