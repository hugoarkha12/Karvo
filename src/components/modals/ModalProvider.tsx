"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/es";
import { Dialog } from "./Dialog";
import { LeadForm } from "./LeadForm";

export type ModalName = "pay" | "business";

/**
 * Enlaces profundos: `arkha.lat/es#pay` abre directo el registro de Pay. Sirve
 * para compartir el formulario en correos o redes. `#apply` y `#diagnostic`
 * son los enlaces de la versión anterior del sitio.
 */
const HASH_TO_MODAL: Record<string, ModalName> = {
  "#pay": "pay",
  "#business": "business",
  "#apply": "pay",
  "#diagnostic": "business",
};

const ModalContext = createContext<((name: ModalName) => void) | null>(null);

export function useOpenModal() {
  const open = useContext(ModalContext);
  if (!open) throw new Error("useOpenModal debe usarse dentro de <ModalProvider>");
  return open;
}

export function ModalProvider({
  locale,
  forms,
  closeLabel,
  privacy,
  children,
}: {
  locale: Locale;
  forms: Dictionary["forms"];
  closeLabel: string;
  privacy: { href: string; label: string };
  children: React.ReactNode;
}) {
  const [active, setActive] = useState<ModalName | null>(null);
  const close = useCallback(() => setActive(null), []);

  useEffect(() => {
    const fromHash = () => {
      const name = HASH_TO_MODAL[window.location.hash];
      if (!name) return;
      setActive(name);
      // Limpia el hash para que cerrar y volver a abrir funcione igual.
      history.replaceState(null, "", window.location.pathname + window.location.search);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  return (
    <ModalContext.Provider value={setActive}>
      {children}

      <Dialog open={active === "pay"} onClose={close} closeLabel={closeLabel}>
        <LeadForm
          kind="pay"
          locale={locale}
          copy={forms.pay}
          requiredHint={forms.requiredHint}
          errorMessage={forms.error}
          closeLabel={closeLabel}
          privacy={privacy}
          onDone={close}
        />
      </Dialog>
      <Dialog open={active === "business"} onClose={close} closeLabel={closeLabel} size="lg">
        <LeadForm
          kind="business"
          locale={locale}
          copy={forms.business}
          options={{ volumeOptions: forms.business.volumeOptions }}
          requiredHint={forms.requiredHint}
          errorMessage={forms.error}
          closeLabel={closeLabel}
          privacy={privacy}
          onDone={close}
        />
      </Dialog>
    </ModalContext.Provider>
  );
}
