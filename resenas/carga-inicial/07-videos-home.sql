-- Carrusel de la home: 2 reseñas con video (177 entre las primeras 4, 235 más al fondo). Willy 13/12.
update public.resenas set orden_home = null;
update public.resenas set orden_home = o.n from (values
 (258,1),(177,2),(312,3),(416,4),(337,5),(300,6),(508,7),(241,8),(235,9),(344,10),(462,11),(172,12),(6,13),(486,14)
) as o(id,n) where resenas.id = o.id;
select id, orden_home from public.resenas where orden_home is not null order by orden_home;
