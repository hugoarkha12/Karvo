import type { Dictionary } from "@/i18n/dictionaries/es";
import { href, type Locale } from "@/i18n/config";
import { Container } from "@/components/ui/Container";
import { ArkhaLogo } from "@/components/ui/Logo";
import { LanguageSwitch } from "./LanguageSwitch";

export function Footer({
  locale,
  copy,
  common,
}: {
  locale: Locale;
  copy: Dictionary["footer"];
  common: Dictionary["common"];
}) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-accent px-gutter pt-16 pb-8 text-white sm:pt-20">
      <Container>
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <a href={href(locale, "")} aria-label={common.home} className="text-[1.375rem]">
              <ArkhaLogo />
            </a>
            <p className="mt-8 max-w-sm text-p-xl">{copy.tagline}</p>
          </div>

          <nav aria-label={common.footerNav} className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:col-span-7">
            {copy.columns.map((column) => (
              <div key={column.title}>
                <p className="mb-5 text-eyebrow uppercase text-on-dark-muted">{column.title}</p>
                <ul className="flex flex-col gap-3">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <a href={href(locale, link.href)} className="link-underline text-p-sm">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <p className="mt-16 max-w-3xl text-[0.9375rem] text-on-dark-soft sm:mt-20">{copy.stageNotice}</p>

        <div className="mt-8 flex flex-col gap-5 border-t border-white/30 pt-6 text-[0.9375rem] text-on-dark-soft sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} ARKHA. {copy.rights}
          </p>
          <div className="flex items-center gap-8">
            <LanguageSwitch current={locale} label={common.language} tone="light" />
            <a href="#top" className="link-underline">
              {common.backToTop}
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
