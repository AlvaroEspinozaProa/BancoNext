begin;
insert into auth.users (id, email, raw_user_meta_data) values
 ('f0000000-0000-0000-0000-000000000001','dinbank-test-one@example.invalid','{"nombre":"Prueba"}'),
 ('f0000000-0000-0000-0000-000000000002','dinbank-test-two@example.invalid','{}');
do $$ begin if not exists (select 1 from public.dinbank_profiles where id = 'f0000000-0000-0000-0000-000000000001' and nombre = 'Prueba') then raise exception 'Perfil no creado'; end if; end $$;
select set_config('dinbank.numero_prueba', (select numero::text from public.dinbank_cuentas where user_id = 'f0000000-0000-0000-0000-000000000002'), true);
set local role authenticated;
select set_config('request.jwt.claim.sub','f0000000-0000-0000-0000-000000000001',true);
do $$ begin
 if (select count(*) from public.dinbank_cuentas) <> 1 then raise exception 'RLS cuentas falló'; end if;
 if (select saldo from public.dinbank_cuentas) <> 200000 then raise exception 'Saldo inicial incorrecto'; end if;
 perform public.dinbank_depositar(100);
 perform public.dinbank_transferir_numero(current_setting('dinbank.numero_prueba')::bigint,30);
 if (select saldo from public.dinbank_cuentas) <> 200070 then raise exception 'Saldo emisor incorrecto'; end if;
 if (select count(*) from public.dinbank_operaciones) <> 2 then raise exception 'Historial emisor incorrecto'; end if;
 begin perform public.dinbank_transferir_numero(current_setting('dinbank.numero_prueba')::bigint,200071); raise exception 'Permitió sobregiro'; exception when raise_exception then if sqlerrm <> 'Saldo insuficiente' then raise; end if; end;
 begin update public.dinbank_cuentas set saldo=999; raise exception 'Permitió modificar saldo directamente'; exception when insufficient_privilege then null; end;
end $$;
select set_config('request.jwt.claim.sub','f0000000-0000-0000-0000-000000000002',true);
do $$ begin
 if (select saldo from public.dinbank_cuentas) <> 200030 then raise exception 'Saldo receptor incorrecto'; end if;
 if (select count(*) from public.dinbank_operaciones) <> 1 then raise exception 'RLS historial falló'; end if;
end $$;
rollback;
