import { getDictionary, getLocale } from "@/i18n/get-dictionary";
import { Button } from "@/components/ui/Button";
import { href } from "@/i18n/config";

export default async function NotFound() {
  const [locale, { notFound }] = await Promise.all([getLocale(), getDictionary()]);

  return (
    <section className="flex min-h-[70svh] flex-col justify-center px-gutter py-16">
      <div className="mx-auto w-full max-w-site"><div className="max-w-2xl">
        <p className="mb-6 text-eyebrow uppercase text-accent">404</p>
        <h1 className="text-display">{notFound.title}</h1>
        <p className="mt-6 text-p-lg text-ink-soft">{notFound.body}</p>
        <Button href={href(locale, "")} arrow className="mt-10">
          {notFound.cta}
        </Button>
      </div></div>
    </section>
  );
}
