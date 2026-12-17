// Campos de los formularios. Viven aquí (y no dentro de los componentes)
// porque los usan dos lados: el navegador para dibujar el formulario y el
// servidor (`leads.ts`) para validar lo que llega. Así un campo nuevo o un
// `required` se cambia en un solo lugar.

export type LeadKind = "pay" | "business" | "contact";

/** Tabla de Supabase donde se guarda cada formulario (`supabase/migrations/`). */
export const LEAD_TABLES = {
  pay: "pay_waitlist",
  business: "business_requests",
  contact: "contact_messages",
} as const satisfies Record<LeadKind, string>;

export type FieldConfig = {
  name: string;
  as?: "input" | "textarea" | "select" | "checkbox";
  type?: "text" | "email" | "url";
  required?: boolean;
  autoComplete?: string;
  /** Ocupa las dos columnas en pantallas medianas. */
  wide?: boolean;
};

/**
 * Campos `select`: de qué lista del diccionario (`forms.<kind>.<clave>`) salen
 * sus opciones. El servidor guarda siempre la opción en español.
 */
export const SELECT_OPTIONS = {
  business: { volume: "volumeOptions" },
  contact: { type: "typeOptions" },
} as const;

/** Nombre del campo señuelo anti-spam: las personas no lo ven; los bots lo llenan. */
export const HONEYPOT_FIELD = "contactPreference";

const CONSENT: FieldConfig = { name: "consent", as: "checkbox", required: true, wide: true };

export const LEAD_FIELDS: Record<LeadKind, FieldConfig[]> = {
  pay: [
    { name: "email", type: "email", required: true, autoComplete: "email", wide: true },
    { name: "country", required: true, autoComplete: "country-name" },
    { name: "useCase" },
    CONSENT,
  ],
  business: [
    { name: "name", required: true, autoComplete: "name" },
    { name: "email", type: "email", required: true, autoComplete: "email" },
    { name: "company", required: true, autoComplete: "organization" },
    { name: "country", required: true, autoComplete: "country-name" },
    { name: "volume", as: "select" },
    { name: "need", as: "textarea", required: true, wide: true },
    CONSENT,
  ],
  contact: [
    { name: "name", required: true, autoComplete: "name" },
    { name: "email", type: "email", required: true, autoComplete: "email" },
    { name: "type", as: "select", required: true, wide: true },
    { name: "message", as: "textarea", required: true, wide: true },
    CONSENT,
  ],
};
