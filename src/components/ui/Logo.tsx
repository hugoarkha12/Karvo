import { cn } from "@/lib/utils";

// Vectorizado provisional a partir de las imágenes de marca. Cuando llegue el
// SVG maestro (ver "Pendientes de aprobación" del documento de rediseño),
// basta con reemplazar estos trazos; ningún otro componente dibuja el logo.

/** Símbolo de Arkha: una A con flecha integrada. Hereda `currentColor`. */
export function ArkhaSymbol({ className }: { className?: string }) {
  return (
    <svg
      viewBox="280 300 695 625"
      fill="currentColor"
      stroke="currentColor"
      strokeWidth={16}
      strokeLinejoin="round"
      className={className}
      aria-hidden
      focusable={false}
    >
      <path d="M627 326L950 884L936 902L663 790L659 703L768 745L627 536L486 745L596 703L592 790L318 902L304 884Z" />
    </svg>
  );
}

/** Wordmark ARKHA en letras anchas y geométricas. */
export function ArkhaWordmark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1050 155"
      fill="none"
      stroke="currentColor"
      strokeWidth={22}
      strokeLinejoin="miter"
      strokeMiterlimit={2}
      className={className}
      aria-hidden
      focusable={false}
    >
      <path d="M12 145L110 12L208 145M36 112H184" />
      <path d="M250 145V10H335A42 42 0 0 1 335 94H250M327 94L392 145" />
      <path d="M440 10V145M588 10L440 90M498 60L590 145" />
      <path d="M640 10V145M780 10V145M640 77H780" />
      <path d="M832 145L930 12L1028 145M856 112H1004" />
    </svg>
  );
}

/** Logo completo: símbolo + wordmark. El tamaño sale del `font-size` del contenedor. */
export function ArkhaLogo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-[0.55em]", className)}>
      <ArkhaSymbol className="h-[1.5em] w-auto" />
      <ArkhaWordmark className="h-[0.7em] w-auto" />
    </span>
  );
}
