"use client";

import { useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries/es";
import { href, type Locale } from "@/i18n/config";
import { cn } from "@/lib/utils";
import { ArkhaLogo } from "@/components/ui/Logo";
import { ChevronDownIcon } from "@/components/ui/Icons";
import { Button } from "@/components/ui/Button";
import { LanguageSwitch } from "./LanguageSwitch";

export function Navbar({
  locale,
  nav,
  common,
}: {
  locale: Locale;
  nav: Dictionary["nav"];
  common: Dictionary["common"];
}) {
  const [open, setOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const productsRef = useRef<HTMLLIElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  // Menú móvil abierto: bloquea el scroll del fondo, cierra con Esc (y devuelve
  // el foco al botón) y mantiene el foco dentro del menú con Tab.
  useEffect(() => {
    if (!open) return;
    document.documentElement.toggleAttribute("data-menu-open", true);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = [
        menuButtonRef.current,
        ...(menuRef.current?.querySelectorAll<HTMLElement>("a, button") ?? []),
      ].filter((el): el is HTMLElement => !!el);
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.toggleAttribute("data-menu-open", false);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Submenú de productos: cierra con Esc o al hacer clic fuera.
  useEffect(() => {
    if (!productsOpen) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setProductsOpen(false);
    const onClick = (event: MouseEvent) => {
      if (!productsRef.current?.contains(event.target as Node)) setProductsOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("click", onClick);
    };
  }, [productsOpen]);

  const close = () => setOpen(false);
  const cta = href(locale, nav.ctaHref);

  return (
    <header className="sticky top-0 z-40 bg-canvas/95 px-gutter backdrop-blur-sm">
      <div className="mx-auto flex h-(--nav-h) w-full max-w-site items-center justify-between gap-8">
        <a href={href(locale, "")} aria-label={common.home} onClick={close} className="text-[1.0625rem] text-accent lg:text-[1.1875rem]">
          <ArkhaLogo />
        </a>

        <nav aria-label={common.mainNav} className="hidden items-center gap-6 lg:flex xl:gap-10">
          <ul className="flex items-center gap-6 text-[1.0625rem] xl:gap-9 xl:text-[1.125rem]">
            <li ref={productsRef} className="relative">
              <button
                type="button"
                aria-expanded={productsOpen}
                aria-controls="products-menu"
                onClick={() => setProductsOpen((value) => !value)}
                className="link-underline inline-flex items-center gap-1.5"
              >
                {nav.products.label}
                <ChevronDownIcon
                  className={cn("size-4 transition-transform duration-300", productsOpen && "rotate-180")}
                />
              </button>
              <ul
                id="products-menu"
                hidden={!productsOpen}
                className="absolute top-full left-1/2 mt-4 w-72 -translate-x-1/2 rounded-card border border-line bg-surface p-2 shadow-[0_12px_40px_-12px_rgb(16_0_255/0.25)]"
              >
                {nav.products.items.map((item) => (
                  <li key={item.href}>
                    <a
                      href={href(locale, item.href)}
                      onClick={() => setProductsOpen(false)}
                      className="block rounded-card px-4 py-3 transition-colors hover:bg-canvas"
                    >
                      <span className="block text-p-md">{item.label}</span>
                      <span className="block text-[0.9375rem] text-ink-muted">{item.desc}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </li>
            {nav.links.map((link) => (
              <li key={link.href}>
                <a href={href(locale, link.href)} className="link-underline whitespace-nowrap">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <LanguageSwitch current={locale} label={common.language} className="text-[1.0625rem] xl:text-[1.125rem]" />
          <Button href={cta} size="sm" arrow>
            {nav.cta}
          </Button>
        </nav>

        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? common.closeMenu : common.openMenu}
          className="relative -mr-2 grid size-11 place-items-center lg:hidden"
        >
          <span
            className={cn(
              "absolute h-[1.5px] w-6 bg-ink transition-transform duration-500 ease-out-expo",
              open ? "rotate-45" : "-translate-y-[4px]",
            )}
          />
          <span
            className={cn(
              "absolute h-[1.5px] w-6 bg-ink transition-transform duration-500 ease-out-expo",
              open ? "-rotate-45" : "translate-y-[4px]",
            )}
          />
        </button>
      </div>

      <div
        id="mobile-menu"
        ref={menuRef}
        hidden={!open}
        className="fixed inset-x-0 top-(--nav-h) bottom-0 overflow-y-auto bg-canvas px-gutter pb-8 lg:hidden"
      >
        <nav aria-label={common.mainNav} className="flex min-h-full flex-col">
          <ul className="border-b border-line">
            <li className="border-t border-line py-4">
              <p className="mb-2 text-eyebrow uppercase text-ink-muted">{nav.products.label}</p>
              <ul>
                {nav.products.items.map((item, index) => (
                  <li
                    key={item.href}
                    className="intro-slide"
                    style={{ "--delay": `${index * 0.05}s` } as React.CSSProperties}
                  >
                    <a href={href(locale, item.href)} onClick={close} className="block py-2 text-h4">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </li>
            {nav.links.map((link, index) => (
              <li
                key={link.href}
                className="intro-slide border-t border-line"
                style={{ "--delay": `${(index + 2) * 0.05}s` } as React.CSSProperties}
              >
                <a href={href(locale, link.href)} onClick={close} className="block py-4 text-h4">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-auto flex flex-col gap-6 pt-10">
            <LanguageSwitch current={locale} label={common.language} className="text-p-lg" />
            <Button href={cta} onClick={close} className="w-full justify-between">
              {nav.cta}
            </Button>
          </div>
        </nav>
      </div>
    </header>
  );
}
