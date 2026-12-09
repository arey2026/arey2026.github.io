-- Kings Essence · Correcciones para la base de datos en uso.
-- Supabase > SQL Editor > New query > pegar todo > Run. Se puede repetir.

-- 1. Marcas mal escritas
update public.products set brand = 'Tom Ford' where brand = 'Tom ford';
update public.products set brand = 'Parfums de Marly' where brand = 'De marly';

-- 2. Descripciones con el mismo formato que las demás
update public.products set description = 'Extrait de Parfum · 100 ml.' where description = 'Extrait de Parfum · 100 ml .';
update public.products set description = 'Parfum · 100 ml.' where description = 'Parfum - 100 ml';

-- 3. Los pedidos nuevos usan KE- (Kings Essence) en lugar de AJ- o RP-.
--    Los pedidos anteriores y los SKU de los perfumes no cambian.
do $fix$
begin
  execute replace(pg_get_functiondef('public.create_order(jsonb,text,text)'::regprocedure),
                  'v_code := ''AJ-''', 'v_code := ''KE-''');
  execute replace(pg_get_functiondef('public.create_order(jsonb,text,text)'::regprocedure),
                  'v_code := ''RP-''', 'v_code := ''KE-''');
end $fix$;
