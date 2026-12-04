const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

const source = fs.readFileSync(path.join(__dirname, '../js/banca.js'), 'utf8')
    .replace('import { obtenerSupabase } from "./supabase.js";', '')
    .replace('import "./ahorro.js";', '');
const elementos = Object.fromEntries(['saldoUsuario', 'numeroCuenta', 'nombreUsuario', 'metaResumen', 'proyeccion']
    .map(id => [id, { textContent: '' }]));
elementos.listaMovimientos = { replaceChildren() {}, textContent: '' };
const pendientes = [];
const supabase = {
    auth: { getUser: async () => ({ data: { user: { id: 'u1', email: 'ana@example.com' } } }) },
    from(tabla) {
        const consulta = {
            select() { return this; }, eq() { return this; }, order() { return this; }, limit() { return this; },
            maybeSingle() { return this; },
            then(resolve) { pendientes.push({ tabla, resolve }); }
        };
        return consulta;
    }
};
let iniciar;
const context = {
    obtenerSupabase: async () => supabase,
    document: {
        body: { hidden: true },
        addEventListener(evento, fn) { if (evento === 'DOMContentLoaded') iniciar = fn; },
        getElementById(id) { return elementos[id] || null; }
    },
    location: { replace() { throw new Error('Redirección inesperada'); } },
    console
};
vm.createContext(context);
vm.runInContext(source, context);

(async () => {
    const carga = iniciar();
    await new Promise(resolve => setImmediate(resolve));
    assert.equal(context.document.body.hidden, false);
    assert.deepEqual(pendientes.map(p => p.tabla).sort(), [
        'dinbank_cuentas', 'dinbank_metas', 'dinbank_operaciones', 'dinbank_profiles', 'dinbank_simulaciones_ahorros'
    ]);
    const datos = {
        dinbank_profiles: { nombre: 'Ana' }, dinbank_cuentas: { saldo: 200000, numero: 123 },
        dinbank_operaciones: [], dinbank_metas: [], dinbank_simulaciones_ahorros: { ahorro_proyectado: 42 }
    };
    pendientes.forEach(({ tabla, resolve }) => resolve({ data: datos[tabla], error: null }));
    await carga;
    assert.match(elementos.saldoUsuario.textContent, /200.000/);
    assert.equal(elementos.numeroCuenta.textContent, '000123');
    assert.equal(elementos.nombreUsuario.textContent, 'Ana');
    assert.match(elementos.metaResumen.textContent, /Todavía/);
    assert.match(elementos.proyeccion.textContent, /42/);
    console.log('Prueba de carga paralela: OK');
})().catch(error => { console.error(error); process.exitCode = 1; });
