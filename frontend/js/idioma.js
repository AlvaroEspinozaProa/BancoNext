
const traducciones = {
    es: {
    //no hace falta poner todas las palabras repetidas, porque se usa la misma variable.
        Ahorrar: "Ahorrar",
        Inicio: "Inicio",
        Transferir: "Transferir",
        Mis_metas: "mis metas",
        Movimientos: "Movimientos",
        Configuración: "Configuración",
        Todo_en_orden: "Todo en orden",
        Volver_al_inicio: "Volver al inicio",
        Hacé_crecer_tu_ahorro: "Hacé crecer tu ahorro",
        Un_pequeño_hábito_puede_llevarte_muy_lejos: "Un pequeño hábito puede llevarte muy lejos",
        AHORRO_AUTOMÁTICO: "AHORRO AUTOMÁTICO",
        Plantá_hoy: "Plantá hoy",
        lo_que_querés_lograr_mañana: "lo que querés lograr mañana",
        Elegí_un_monto_mensual_y_mirá_cómo_crece_tu_proyecto: "Elegí un monto mensual y mirá cómo crece tu proyecto",
        de_interés_anual_de_ejemplo: "5% de interés anual de ejemplo",
        TU_PLAN: "TU PLAN",
        Cuánto_querés_guardar: "¿Cuánto querés guardar?",
        Paso_1_de_2: "Paso 1 de 2",
        por_mes: "por mes",
        Otro_monto: "Otro monto",
        Por_cuánto_tiempo: "¿Por cuánto tiempo?",
        meses: "meses",
        Activar_ahorro_automático: "Activar ahorro automático",
        Se_separa_el_dinero_el_primer_día_del_mes: "Se separa el dinero el primer día del mes",
        Ver_mi_proyección: "Ver mi proyección",
        Esta_es_una_pantalla_de_muestra_no_mueve_dinero_real: "Esta es una pantalla de muestra: no mueve dinero real",
        TU_PROYECCIÓN: "TU PROYECCIÓN",
        En_12_meses_podrías_tener: "En 12 meses podrías tener",
        Incluye: "Incluye",
        Aporte_mensual: "Aporte mensual",
        Interés_estimado: "Interés estimado",
        Meta_recomendada: "Meta recomendada",
        Separá_primero_el_ahorro_y_después_organizá_tus_gastos: "Separá primero el ahorro y después organizá tus gastos",
        Constancia_antes_que_monto: "Constancia antes que monto",
        Ahorrar_todos_los_meses_es_más_importante_que_empezar_con_mucho: "Ahorrar todos los meses es más importante que empezar con mucho",
        Consejo_de_Dino: "Consejo de Dino",
        Tu_planta_crece_con_cada_aporte: "Tu planta crece con cada aporte",
},



    en: {
    //no hace falta poner todas las palabras repetidas, porque se usa la misma variable.
    Ahorrar: "Save",
    Inicio: "Home",
    Transferir: "Transfer",
    Mis_metas: "My goals",
    Movimientos: "Transactions",
    Configuración: "Settings",
    Todo_en_orden: "Everything is in order",
    Volver_al_inicio: "Back to home",
    Hacé_crecer_tu_ahorro: "Grow your savings",
    Un_pequeño_hábito_puede_llevarte_muy_lejos: "A small habit can take you a long way",
    AHORRO_AUTOMÁTICO: "AUTOMATIC SAVINGS",
    Plantá_hoy: "Plant today",
    lo_que_querés_lograr_mañana: "what you want to achieve tomorrow",
    Elegí_un_monto_mensual_y_mirá_cómo_crece_tu_proyecto: "Choose a monthly amount and watch your project grow",
    de_interés_anual_de_ejemplo: "Example: 5% annual interest",
    TU_PLAN: "YOUR PLAN",
    Cuánto_querés_guardar: "How much do you want to save?",
    Paso_1_de_2: "Step 1 of 2",
    por_mes: "per month",
    Otro_monto: "Other amount",
    Por_cuánto_tiempo: "For how long?",
    meses: "months",
    Activar_ahorro_automático: "Enable automatic savings",
    Se_separa_el_dinero_el_primer_día_del_mes: "Money is set aside on the first day of the month",
    Ver_mi_proyección: "View my projection",
    Esta_es_una_pantalla_de_muestra_no_mueve_dinero_real: "This is a sample screen: no real money is moved",
    TU_PROYECCIÓN: "YOUR PROJECTION",
    En_12_meses_podrías_tener: "In 12 months, you could have",
    Incluye: "Includes",
    Aporte_mensual: "Monthly contribution",
    Interés_estimado: "Estimated interest",
    Meta_recomendada: "Recommended goal",
    Separá_primero_el_ahorro_y_después_organizá_tus_gastos: "Set aside your savings first, then organize your expenses",
    Constancia_antes_que_monto: "Consistency over amount",
    Ahorrar_todos_los_meses_es_más_importante_que_empezar_con_mucho: "Saving every month is more important than starting with a large sum",
    Consejo_de_Dino: "Dino’s tip",
    Tu_planta_crece_con_cada_aporte: "Your plant grows with every contribution",
},
}

function cambiarIdioma(idioma) {
    const textos = traducciones[idioma];


    if (!textos) return;


    document.documentElement.lang = idioma;


    document.querySelectorAll("[data-idioma]").forEach(elemento => {
        const clave = elemento.dataset.idioma;


        if (textos[clave]) {
            if (clave === "horarios_contacto") {
                elemento.innerHTML = textos[clave];
            } else {
                elemento.textContent = textos[clave];
            }
        }
    });


    document.querySelectorAll("[data-placeholder]").forEach(elemento => {
        const clave = elemento.dataset.placeholder;


        if (textos[clave]) {
            elemento.placeholder = textos[clave];
        }
    });


    localStorage.setItem("idioma", idioma);
    document.dispatchEvent(
    new CustomEvent("idiomaCambiado", {
        detail: idioma
    })
);
}


const selector = document.getElementById("idioma");

if (selector) {
    const idiomaGuardado = localStorage.getItem("idioma") || "es";

    selector.value = idiomaGuardado;
    cambiarIdioma(idiomaGuardado);

    selector.addEventListener("change", function () {
        cambiarIdioma(this.value);
    });
}