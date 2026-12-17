import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { getDictionary, getLocale } from "@/i18n/get-dictionary";
import { href, locales } from "@/i18n/config";
import { siteUrl } from "@/lib/site";
import { ModalProvider } from "@/components/modals/ModalProvider";
import { MotionRoot } from "@/components/motion/MotionRoot";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import "../globals.css";

// Inter: sans serif libre indicada por el documento de rediseño. next/font la
// sirve desde nuestro dominio, sin pedidos a Google.
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// Solo existen /es y /en; cualquier otro valor del segmento da 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const viewport: Viewport = {
  themeColor: "#1000ff",
};

// Título y descripción los define cada página (`lib/metadata.ts`).
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [locale, dict] = await Promise.all([getLocale(), getDictionary()]);

  return (
    <html lang={locale} className={inter.variable}>
      <body className="font-sans">
        <ModalProvider
          locale={locale}
          forms={dict.forms}
          closeLabel={dict.common.close}
          privacy={{ href: href(locale, "/privacy"), label: dict.forms.privacyLink }}
        >
          <a
            href="#contenido"
            className="sr-only z-50 rounded-full bg-accent px-5 py-3 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
          >
            {dict.common.skipToContent}
          </a>
          <span id="top" />
          <Navbar locale={locale} nav={dict.nav} common={dict.common} />
          <main id="contenido" tabIndex={-1} className="outline-hidden">
            {children}
          </main>
          <Footer locale={locale} copy={dict.footer} common={dict.common} />
          <MotionRoot />
        </ModalProvider>
      </body>
    </html>
  );
}
