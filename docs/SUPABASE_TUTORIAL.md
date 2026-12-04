# Conectar DinBank con Supabase

1. En un proyecto nuevo, ejecutá en el SQL Editor `supabase/schema.sql`, luego `supabase/banca_simulada.sql` y finalmente `supabase/numeros_cuenta.sql`. En el proyecto existente de DinBank esta migración ya está aplicada.
2. En Authentication > Users creá los usuarios y confirmá sus correos según la configuración del proyecto. Supabase crea automáticamente su perfil y cuenta.
3. Verificá en `frontend/js/supabase-config.js` la URL y la clave publicable del proyecto. Nunca agregues una clave secreta al frontend.
4. Desde la raíz del repositorio ejecutá `python -m http.server 8000` y abrí http://localhost:8000/frontend/.
5. Iniciá sesión con un usuario, depositá dinero ficticio y usá el número de cuenta de otro usuario para probar una transferencia simulada.

Las cuentas nuevas empiezan con $200.000 simulados. En una base existente, ejecutá también `supabase/saldo_inicial.sql` en el SQL Editor para activar ese saldo; no modifica cuentas existentes. El dinero es ficticio. La prueba `supabase/prueba_banca.sql` termina con rollback y no conserva sus usuarios de prueba.
