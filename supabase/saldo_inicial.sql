-- Cambia el saldo inicial solo para cuentas creadas a partir de ahora.
alter table public.dinbank_cuentas alter column saldo set default 200000;
