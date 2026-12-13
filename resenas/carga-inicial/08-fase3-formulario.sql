-- Bernova reseñas · Fase 3: reseñas de clientes de la web (formulario + moderación)
-- Las reseñas nuevas entran como 'pendiente' y solo se publican al aprobarlas.

-- 1) Un pedido puede reseñar cada producto una vez (antes: una vez por pedido).
alter table public.resenas drop constraint if exists resenas_pedido_key;
create unique index if not exists resenas_pedido_producto on public.resenas (pedido, tn_product_id) where pedido is not null;
alter table public.resenas add column if not exists email text;      -- privado, no se publica
alter table public.resenas add column if not exists revisada_en timestamptz;

-- 2) Clave de moderación (no la puede leer nadie desde la web).
create table if not exists public.moderacion (id int primary key default 1 check (id = 1), clave text not null);
alter table public.moderacion enable row level security;
revoke all on public.moderacion from anon, authenticated;
insert into public.moderacion (clave) values (replace(gen_random_uuid()::text, '-', '') || replace(gen_random_uuid()::text, '-', '')) on conflict (id) do nothing;

-- 3) Guardar una reseña nueva (la llama el formulario).
create or replace function public.crear_resena(
  p_producto bigint, p_pedido text, p_estrellas int, p_texto text, p_nombre text,
  p_titulo text default null, p_email text default null,
  p_fotos text[] default '{}', p_videos text[] default '{}'
) returns json language plpgsql security definer set search_path = public as $$
declare
  base text := 'https://hotrrpamxncjqvrmiybr.supabase.co/storage/v1/object/public/resenas/web/';
  v_linea text; u text;
begin
  p_pedido := regexp_replace(coalesce(p_pedido, ''), '[^0-9]', '', 'g');
  if p_pedido = '' or length(p_pedido) > 12 then return json_build_object('ok', false, 'motivo', 'pedido'); end if;
  select linea into v_linea from productos where id = p_producto;
  if not found then return json_build_object('ok', false, 'motivo', 'producto'); end if;
  if p_estrellas is null or p_estrellas < 1 or p_estrellas > 5 then return json_build_object('ok', false, 'motivo', 'estrellas'); end if;
  p_texto := btrim(coalesce(p_texto, '')); p_nombre := btrim(coalesce(p_nombre, ''));
  if length(p_texto) < 10 or length(p_texto) > 2000 then return json_build_object('ok', false, 'motivo', 'texto'); end if;
  if length(p_nombre) < 2 or length(p_nombre) > 60 then return json_build_object('ok', false, 'motivo', 'nombre'); end if;
  if coalesce(array_length(p_fotos, 1), 0) > 6 or coalesce(array_length(p_videos, 1), 0) > 1 then return json_build_object('ok', false, 'motivo', 'archivos'); end if;
  foreach u in array coalesce(p_fotos, '{}') || coalesce(p_videos, '{}') loop
    if left(u, length(base)) <> base then return json_build_object('ok', false, 'motivo', 'archivos'); end if;
  end loop;
  insert into resenas (tn_product_id, estrellas, titulo, texto, nombre, fecha, fotos, videos, origen, pedido, estado, email, linea, id_origen)
  values (p_producto, p_estrellas, nullif(btrim(coalesce(p_titulo, '')), ''), p_texto, p_nombre, current_date,
          coalesce(p_fotos, '{}'), coalesce(p_videos, '{}'), 'web', p_pedido, 'pendiente', nullif(btrim(coalesce(p_email, '')), ''), v_linea,
          'web-' || p_pedido || '-' || p_producto);
  return json_build_object('ok', true);
exception when unique_violation then
  return json_build_object('ok', false, 'motivo', 'repetida');
end $$;
revoke all on function public.crear_resena(bigint, text, int, text, text, text, text, text[], text[]) from public;
grant execute on function public.crear_resena(bigint, text, int, text, text, text, text, text[], text[]) to anon, authenticated;

-- 4) Moderación: listar pendientes y aprobar/rechazar (solo con la clave).
create or replace function public.resenas_pendientes(p_clave text) returns setof json language plpgsql security definer set search_path = public as $$
begin
  if not exists (select 1 from moderacion where clave = p_clave) then raise exception 'clave'; end if;
  return query select json_build_object('id', r.id, 'pedido', r.pedido, 'email', r.email, 'nombre', r.nombre, 'estrellas', r.estrellas,
      'titulo', r.titulo, 'texto', r.texto, 'fotos', r.fotos, 'videos', r.videos, 'fecha', r.creada_en, 'producto', p.nombre, 'url', p.url)
    from resenas r left join productos p on p.id = r.tn_product_id
    where r.origen = 'web' and r.estado = 'pendiente' order by r.creada_en;
end $$;
create or replace function public.moderar_resena(p_clave text, p_id bigint, p_estado text) returns json language plpgsql security definer set search_path = public as $$
begin
  if not exists (select 1 from moderacion where clave = p_clave) then raise exception 'clave'; end if;
  if p_estado not in ('aprobada', 'rechazada') then raise exception 'estado'; end if;
  update resenas set estado = p_estado, revisada_en = now() where id = p_id and origen = 'web';
  return json_build_object('ok', found);
end $$;
revoke all on function public.resenas_pendientes(text) from public;
revoke all on function public.moderar_resena(text, bigint, text) from public;
grant execute on function public.resenas_pendientes(text) to anon, authenticated;
grant execute on function public.moderar_resena(text, bigint, text) to anon, authenticated;

-- 5) Fotos y videos de clientes: se pueden subir solo a resenas/web/, solo imágenes o videos, hasta 50 MB.
update storage.buckets set file_size_limit = 52428800 where id = 'resenas';
drop policy if exists "Clientes suben fotos de reseñas" on storage.objects;
create policy "Clientes suben fotos de reseñas" on storage.objects for insert to anon, authenticated
  with check (bucket_id = 'resenas' and (storage.foldername(name))[1] = 'web'
              and lower(storage.extension(name)) in ('jpg', 'jpeg', 'png', 'webp', 'heic', 'mp4', 'mov'));

-- Resultado: la clave de moderación (para el link de Willy y Ana; no se guarda en el repo).
select clave from public.moderacion;
