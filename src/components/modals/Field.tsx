import { cn } from "@/lib/utils";
import type { FieldConfig } from "@/lib/lead-fields";
import { ChevronDownIcon } from "@/components/ui/Icons";

const control =
  "w-full rounded-card border border-line bg-surface px-4 text-p-sm text-ink transition-colors placeholder:text-ink-muted hover:border-ink/40 focus:border-ink focus:outline-hidden";

export function Field({
  config,
  label,
  placeholder,
  options,
  requiredHint,
  consentLink,
}: {
  config: FieldConfig;
  label: string;
  placeholder?: string;
  options?: string[];
  requiredHint: string;
  /** Enlace al aviso de privacidad junto al consentimiento. */
  consentLink?: { href: string; label: string };
}) {
  const { name, as = "input", type = "text", required, autoComplete, wide } = config;
  const id = `field-${name}`;

  if (as === "checkbox") {
    return (
      <div className={cn("flex items-start gap-3", wide && "sm:col-span-2")}>
        <input
          id={id}
          name={name}
          type="checkbox"
          required={required}
          className="mt-1 size-5 shrink-0 accent-accent"
        />
        <label htmlFor={id} className="text-[0.9375rem] leading-snug text-ink-soft">
          {label}
          {consentLink && (
            <>
              {" "}
              <a href={consentLink.href} target="_blank" rel="noopener" className="text-accent underline">
                {consentLink.label}
              </a>
            </>
          )}
          {required && <span className="sr-only"> ({requiredHint})</span>}
        </label>
      </div>
    );
  }

  return (
    <div className={cn("flex flex-col gap-2", wide && "sm:col-span-2")}>
      <label htmlFor={id} className="text-[0.9375rem] text-ink-soft">
        {label}
        {required && (
          <span className="text-accent" title={requiredHint}>
            {" "}*<span className="sr-only"> ({requiredHint})</span>
          </span>
        )}
      </label>

      {as === "textarea" ? (
        <textarea
          id={id}
          name={name}
          required={required}
          rows={3}
          placeholder={placeholder}
          className={cn(control, "min-h-28 resize-y py-3.5 leading-[1.45]")}
        />
      ) : as === "select" ? (
        <div className="relative">
          <select
            id={id}
            name={name}
            required={required}
            defaultValue=""
            className={cn(control, "min-h-14 appearance-none pr-12")}
          >
            {/* Primera opción vacía: obliga a elegir si es obligatorio y permite omitir si no. */}
            <option value="" disabled={required}>
              {placeholder}
            </option>
            {options?.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <ChevronDownIcon className="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2" />
        </div>
      ) : (
        <input
          id={id}
          name={name}
          type={type}
          required={required}
          autoComplete={autoComplete}
          placeholder={placeholder}
          className={cn(control, "min-h-14")}
        />
      )}
    </div>
  );
}
