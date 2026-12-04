let clientePendiente;

export async function obtenerSupabase() {
    if (!clientePendiente) {
        clientePendiente = crearCliente().catch(error => {
            clientePendiente = undefined;
            throw error;
        });
    }
    return clientePendiente;
}

async function crearCliente() {
    const [configuracion, biblioteca] = await Promise.all([
        import("./supabase-config.js").catch(() => {
            throw new Error("Falta frontend/js/supabase-config.js. Copiá supabase-config.example.js y completalo.");
        }),
        import("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm").catch(() => {
            throw new Error("No se pudo cargar Supabase. Revisá tu conexión a internet y el acceso a cdn.jsdelivr.net.");
        })
    ]);

    const { supabaseUrl, supabasePublishableKey } = configuracion;
    if (!supabaseUrl || !supabasePublishableKey || supabaseUrl.includes("TU-PROYECTO") || supabasePublishableKey.includes("TU_CLAVE")) {
        throw new Error("Completá la URL y la clave publicable de Supabase en supabase-config.js.");
    }

    return biblioteca.createClient(supabaseUrl, supabasePublishableKey);
}
