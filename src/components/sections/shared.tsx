import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Tag } from "@/components/ui/Tag";
import { CheckIcon } from "@/components/ui/Icons";
import { SectionHeader } from "./SectionHeader";

const delay = (seconds: number) => ({ "--delay": `${seconds}s` }) as React.CSSProperties;

/** Encabezado de una página interior: eyebrow, titular, texto y acciones. */
export function PageHero({
  eyebrow,
  title,
  body,
  badges,
  children,
}: {
  eyebrow: string;
  title: string;
  body?: string;
  badges?: string[];
  children?: React.ReactNode;
}) {
  return (
    <section className="px-gutter pt-8 pb-section lg:pt-14">
      <Container>
        <p className="intro-slide mb-8 text-eyebrow font-medium uppercase text-accent" style={delay(0.05)}>
          {eyebrow}
        </p>
        <h1 className="intro-rise max-w-[22ch] text-display text-balance" style={delay(0.1)}>
          {title}
        </h1>
        {body && (
          <p className="intro-slide mt-8 max-w-[42rem] text-p-lg text-ink-soft" style={delay(0.3)}>
            {body}
          </p>
        )}
        {badges && (
          <div className="intro-slide mt-6 flex flex-wrap gap-2" style={delay(0.35)}>
            {badges.map((badge, index) => (
              <Tag key={badge} variant={index === 0 ? "accent" : "soft"}>
                {badge}
              </Tag>
            ))}
          </div>
        )}
        {children && (
          <div className="intro-slide mt-10 flex flex-wrap gap-3" style={delay(0.45)}>
            {children}
          </div>
        )}
      </Container>
    </section>
  );
}

/** Lista de capacidades con marca de verificación y nota de alcance. */
export function Capabilities({
  eyebrow,
  headline,
  items,
  note,
}: {
  eyebrow: string;
  headline: string;
  items: string[];
  note: string;
}) {
  return (
    <Section tone="white">
      <SectionHeader
        eyebrow={eyebrow}
        headline={headline}
        aside={
          <p data-anim="copy" className="text-p-md text-ink-soft">
            {note}
          </p>
        }
      />
      <ul data-anim="stagger" className="mt-14 grid gap-px overflow-hidden rounded-card bg-line md:grid-cols-2">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-4 bg-surface p-6 lg:p-8">
            <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-full bg-accent/10 text-accent">
              <CheckIcon className="size-4" />
            </span>
            <span className="text-p-md">{item}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/** Bloque azul de cierre con el texto y la acción de la página. */
export function CtaBand({
  headline,
  body,
  note,
  children,
}: {
  headline: string;
  body: string;
  note: string;
  children: React.ReactNode;
}) {
  return (
    <Section tone="blue">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 data-anim="title" className="text-h2 text-balance">
            {headline}
          </h2>
          <p data-anim="copy" className="mt-6 max-w-xl text-p-lg text-on-dark-soft">
            {body}
          </p>
        </div>
        <div className="flex flex-col items-start gap-4 lg:col-span-4 lg:col-start-9 lg:justify-end">
          {children}
          <p className="text-p-sm text-on-dark-soft">{note}</p>
        </div>
      </div>
    </Section>
  );
}
