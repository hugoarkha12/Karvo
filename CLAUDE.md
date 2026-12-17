@AGENTS.md

# ARKHA — sitio corporativo

Sitio bilingüe (ES/EN) de ARKHA: compañía de tecnología blockchain e inteligencia artificial que construye una nueva arquitectura para mover valor. Pagos internacionales como punto de entrada. Fuente: "ARKHA · Rediseño de arkha.lat" V1.1 (Hugo Ontiveros).

**Reglas de contenido (no negociables):** ARKHA es la marca matriz; Pay y Business tienen igual peso. Los prototipos y la tecnología se muestran como "En desarrollo"; no afirmar disponibilidad, licencias, clientes, socios, tarifas ni tiempos no demostrados. Las pantallas demo usan datos ficticios y lo dicen. Tokenización, ARKHA Protocol y ARKHA Intelligence son posibilidades futuras, nunca productos. El sitio no pide documentos ni datos bancarios.

## Stack

- Next.js 16 (App Router, Turbopack), React 19, TypeScript 7 (`next build` usa el `tsc` nativo del proyecto).
- Tailwind CSS v4: los tokens viven en `src/app/globals.css` (`@theme`). No hay `tailwind.config`.
- GSAP + ScrollTrigger + SplitText (`gsap`, `@gsap/react`) para las animaciones de scroll.
- Fuente Inter (`next/font/google`).

## Arquitectura

- **i18n por ruta.** `src/app/[lang]/` genera `/es` y `/en` como HTML estático (SSG). `src/proxy.ts` redirige `/` según: cookie `NEXT_LOCALE` (elección manual) → país (`cf-ipcountry` / `x-vercel-ip-country`) → `Accept-Language` → `es`.
  - Rutas (`src/i18n/config.ts` → `pages`): `/`, `/pay`, `/business`, `/technology`, `/about`, `/contact`, `/privacy`, `/terms`, cada una bajo `/es` y `/en`. `href(locale, path)` arma las URLs y `lib/metadata.ts` (`pageMetadata`) da título, canonical y hreflang por página. Navbar, Footer y `ModalProvider` viven en `[lang]/layout.tsx`.
  - Textos en `src/i18n/dictionaries/{es,en}.ts`. `es.ts` es la fuente de verdad y `en.ts` está tipado con `Dictionary`, así TypeScript marca claves faltantes. Ningún texto visible se escribe dentro de los componentes.
  - `getDictionary()` y `getLocale()` (`src/i18n/get-dictionary.ts`) leen el idioma con `next/root-params`.
- **Server Components por defecto.** Islas cliente: `Navbar`, `LanguageSwitch` (conserva la ruta al cambiar de idioma), `ModalProvider` / `ModalTrigger` / `LeadForm` y `MotionRoot`.
- **Animaciones.** Las secciones marcan elementos con `data-anim="title|copy|fade|stagger|zoom|draw"` y `src/components/motion/MotionRoot.tsx` (un solo componente) aplica GSAP. El hero usa CSS (`intro-rise`, `intro-slide`) para no depender de JavaScript. Todo respeta `prefers-reduced-motion`.
- **Modales.** `<dialog>` nativo (`Dialog.tsx`). Se abren con `<ModalTrigger modal="pay|business">` o con los enlaces `#pay`, `#business` (y los antiguos `#apply`, `#diagnostic`).
- **Formularios.** `submitLead()` (`src/lib/leads.ts`) es una Server Action y el único punto de envío: valida en el servidor con `src/lib/lead-fields.ts` (las mismas reglas que dibujan `LeadForm`), exige consentimiento, descarta bots con un campo señuelo, guarda en Supabase y, después de responder (`after()`), avisa en Discord. **Supabase es la fuente de verdad; Discord solo notifica.**
  - Tres formularios: `pay` (acceso anticipado), `business` y `contact`, en las tablas `pay_waitlist`, `business_requests` y `contact_messages` (`supabase/migrations/20261217000000_rediseno_lead_tables.sql`, se aplica en el SQL Editor). Las tablas antiguas (`founder_applications`, `diagnostic_requests`) se conservan sin uso. RLS activo y sin políticas.
  - Las opciones de los `select` se guardan siempre en español.
  - Variables `SUPABASE_URL`, `SUPABASE_SECRET_KEY` y `DISCORD_WEBHOOK_URL` (ver `.env.example`), todas secretas.
- **Logo.** `src/components/ui/Logo.tsx` y `app/icon.svg`: vectorizado provisional del símbolo (A con flecha) y del wordmark. Reemplazar por el SVG maestro cuando exista.
- **Mockups.** `components/visuals/Mockups.tsx` (pantallas demo en HTML) y `NetworkVisual.tsx` (hero). Sustituir por capturas reales de prototipos cuando estén aprobadas.

## Design system

- Colores: `accent #1000FF` (azul eléctrico) y blanco; `canvas #f5f6ff`, `surface #fff`, `ink #14172b` (gris oscuro azulado), `ink-soft`, `ink-muted #666666` (solo texto secundario), `line`, `danger`. **Sin fondos negros**: las secciones oscuras son azules (`Section tone="blue"`).
- Tipografía fluida: `text-display`, `text-h2…h4`, `text-p-xl…p-sm`, `text-eyebrow`. Titulares en peso 400 y en oración, no en MAYÚSCULAS.
- Radio `rounded-card` (6px) y botones píldora.
- Titulares ~36–72 px. Primitivas en `src/components/ui/`: `Section`, `Container`, `Button`, `Tag`, `Eyebrow`, `Icons`, `Logo`. Encabezado estándar de sección: `sections/SectionHeader.tsx`.
- `cn()` (`src/lib/utils.ts`) registra la escala tipográfica en tailwind-merge. Si agregas un tamaño en `@theme`, agrégalo también ahí.
- Clases arbitrarias de Tailwind sin espacios (usa `_`), porque Tailwind separa las clases por espacios.

## Flujo de trabajo

- Ramas por persona (`rama-alexv`, …) y `main` como rama principal.
- Commits con Conventional Commits en español (`feat:`, `fix:`, `chore:`, `build:`, `docs:`, `refactor:`).
- Antes de subir: `npm run typecheck` y `npm run build`.
- Despliegue: **no se usa Vercel**; el sitio vive en un hosting con dominio propio. El build necesita `NEXT_PUBLIC_SITE_URL` (dominio público) y un servidor Node (`next start`) para `proxy.ts` y la Server Action; el servidor necesita además las variables de Supabase y Discord. Detén el servidor con `SIGTERM` (no `kill -9`) para que termine los avisos pendientes de `after()`.
