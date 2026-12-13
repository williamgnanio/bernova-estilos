create table if not exists public.resenas (
  id bigint generated always as identity primary key,
  tn_product_id bigint not null,
  sku text,
  estrellas smallint not null check (estrellas between 1 and 5),
  titulo text,
  texto text,
  nombre text,
  fecha date not null default current_date,
  fotos text[] not null default '{}',
  videos text[] not null default '{}',
  origen text not null check (origen in ('mercadolibre','web')),
  id_origen text unique,
  pedido text unique,
  estado text not null default 'pendiente' check (estado in ('pendiente','aprobada','rechazada')),
  destacada boolean not null default false,
  creada_en timestamptz not null default now()
);
create index if not exists resenas_producto_idx on public.resenas (tn_product_id, estado);
alter table public.resenas enable row level security;
drop policy if exists "Se leen solo las aprobadas" on public.resenas;
create policy "Se leen solo las aprobadas" on public.resenas for select to anon, authenticated using (estado = 'aprobada');
revoke all on public.resenas from anon, authenticated;
grant select (id, tn_product_id, estrellas, titulo, texto, nombre, fecha, fotos, videos, origen, destacada) on public.resenas to anon, authenticated;
