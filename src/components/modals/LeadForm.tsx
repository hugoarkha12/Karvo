"use client";

import type { Locale } from "@/i18n/config";
import { LEAD_FIELDS, HONEYPOT_FIELD, SELECT_OPTIONS, type LeadKind } from "@/lib/lead-fields";
import { DialogHeader } from "./Dialog";
import { Field } from "./Field";
import { FormFooter, SuccessState, useLeadForm } from "./lead-form";

export type LeadFormCopy = {
  eyebrow: string;
  title: string;
  subtitle: string;
  fields: Record<string, { label: string; placeholder: string }>;
  submit: string;
  submitting: string;
  successTitle: string;
  successMessage: string;
  note: string;
};

/**
 * Formulario genérico: dibuja los campos de `LEAD_FIELDS[kind]` con los textos
 * del diccionario. Sirve igual dentro de un modal o suelto en una página.
 */
export function LeadForm({
  kind,
  locale,
  copy,
  options,
  requiredHint,
  errorMessage,
  closeLabel,
  privacy,
  onDone,
  inline = false,
}: {
  kind: LeadKind;
  locale: Locale;
  copy: LeadFormCopy;
  /** Listas de opciones de los campos `select`, por clave (`volumeOptions`…). */
  options?: Record<string, string[]>;
  requiredHint: string;
  errorMessage: string;
  closeLabel: string;
  privacy: { href: string; label: string };
  onDone?: () => void;
  /** Sin encabezado de diálogo (formulario dentro de una página). */
  inline?: boolean;
}) {
  const { status, onSubmit, reset } = useLeadForm(kind, locale);
  const selects: Record<string, string> = SELECT_OPTIONS[kind as keyof typeof SELECT_OPTIONS] ?? {};

  const header = inline ? null : (
    <DialogHeader
      eyebrow={copy.eyebrow}
      title={copy.title}
      subtitle={status === "sent" ? undefined : copy.subtitle}
    />
  );

  if (status === "sent") {
    return (
      <>
        {header}
        <SuccessState
          title={copy.successTitle}
          message={copy.successMessage}
          closeLabel={closeLabel}
          onClose={() => {
            onDone?.();
            reset();
          }}
        />
      </>
    );
  }

  return (
    <form onSubmit={onSubmit} aria-label={copy.title}>
      {header}

      <div className="grid gap-x-5 gap-y-6 px-6 py-8 sm:grid-cols-2 sm:px-10 sm:py-10">
        {LEAD_FIELDS[kind].map((field) => (
          <Field
            key={field.name}
            config={field}
            label={copy.fields[field.name]?.label ?? field.name}
            placeholder={copy.fields[field.name]?.placeholder}
            options={selects[field.name] ? options?.[selects[field.name]!] : undefined}
            requiredHint={requiredHint}
            consentLink={field.as === "checkbox" ? privacy : undefined}
          />
        ))}
        {/* Señuelo anti-spam: fuera de la vista y del orden de tabulación. */}
        <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label>
            Do not fill
            <input type="text" name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" />
          </label>
        </div>
      </div>

      <FormFooter
        note={copy.note}
        submitLabel={copy.submit}
        submittingLabel={copy.submitting}
        submitting={status === "submitting"}
        error={status === "error" ? errorMessage : undefined}
      />
    </form>
  );
}
