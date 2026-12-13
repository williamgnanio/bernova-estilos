-- Bernova reseñas: líneas (ML junta las opiniones de todos los tamaños/colores de una línea) y orden del carrusel de la home
alter table public.resenas add column if not exists linea text;
alter table public.resenas add column if not exists orden_home int;
alter table public.productos add column if not exists linea text;
grant select (linea, orden_home) on public.resenas to anon;
grant select (linea) on public.productos to anon;
update public.resenas set linea = case
  when sku like '1000-%' then 'classic-1'
  when sku like '3000-%' then 'classic-2'
  when sku like '2000-5%' or sku like '2001-5%' then 'pocket'
  when sku like '2000-%' or sku like '2001-%' then 'duo'
  when sku like '0010-%' then 'tolva' end;
update public.productos set linea='classic-1' where id in (348527704,348531395,348535390,369256648,369256835,369257094);
update public.productos set linea='classic-2' where id in (349185592,349194198,349204059,349207624,349380362,364379438,364380039,369003757,369004891,369004995,369005042,369005085,369005125,369005166,369005211);
update public.productos set linea='duo' where id in (348684063,348685818,348688622,368983264,368983280,368983324,368983353,368983380,368983413);
update public.productos set linea='pocket' where id in (290919640,369041578,369041606);
update public.productos set linea='tolva' where id in (363396844,363396882,369299313);
-- Fotos que no coincidían con el producto (revisadas a ojo 13/12)
update public.resenas set tn_product_id=349207624 where id=337; -- Classic 2 cajones 100 Olmo (Willy)
update public.resenas set tn_product_id=349204059 where id=300; -- foto olmo, Classic 2 cajones
update public.resenas set tn_product_id=369003757 where id=344; -- foto blanco, Classic 2 cajones
update public.resenas set tn_product_id=363396844 where id=486; -- tolva olmo
update public.resenas set orden_home=null;
update public.resenas set orden_home=1 where id=258;
update public.resenas set orden_home=2 where id=312;
update public.resenas set orden_home=3 where id=416;
update public.resenas set orden_home=4 where id=337;
update public.resenas set orden_home=5 where id=300;
update public.resenas set orden_home=6 where id=508;
update public.resenas set orden_home=7 where id=241;
update public.resenas set orden_home=8 where id=344;
update public.resenas set orden_home=9 where id=462;
update public.resenas set orden_home=10 where id=172;
update public.resenas set orden_home=11 where id=6;
update public.resenas set orden_home=12 where id=486;
select (select count(*) from public.resenas where linea is not null) con_linea, (select count(*) from public.productos where linea is not null) productos_con_linea, (select count(*) from public.resenas where orden_home is not null) en_home;
