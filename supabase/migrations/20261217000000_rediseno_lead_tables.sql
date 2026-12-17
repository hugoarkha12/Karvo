-- Formularios del rediseño (ver src/lib/leads.ts): acceso anticipado de ARKHA
-- Pay, solicitudes de ARKHA Business y mensajes de contacto.
--
-- Seguridad: igual que las tablas anteriores, RLS activo y SIN políticas. Con
-- la llave pública nadie puede leer ni escribir; solo el servidor inserta, con
-- la llave secreta. Las tablas anteriores (founder_applications,
-- diagnostic_requests) se conservan intactas: ya no reciben registros nuevos.

create table public.pay_waitlist (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  locale text not null check (locale in ('es', 'en')),

  email text not null,
  country text not null,
  use_case text,
  consent text not null
);

create table public.business_requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  locale text not null check (locale in ('es', 'en')),

  name text not null,
  email text not null,
  company text not null,
  country text not null,
  volume text, -- siempre en español
  need text not null,
  consent text not null
);

create table public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  locale text not null check (locale in ('es', 'en')),

  name text not null,
  email text not null,
  type text not null, -- siempre en español
  message text not null,
  consent text not null
);

alter table public.pay_waitlist enable row level security;
alter table public.business_requests enable row level security;
alter table public.contact_messages enable row level security;

revoke all on public.pay_waitlist, public.business_requests, public.contact_messages from anon, authenticated;
grant select, insert, update, delete on public.pay_waitlist, public.business_requests, public.contact_messages to service_role;
