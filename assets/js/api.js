// js/api.js  (usar como ES Module)
/**
 * Configuración
 * Cambia baseURL si tu API corre en otra IP/puerto.
 */
const baseURL = "http://127.0.0.1:5000/api";

/**
 * Helper genérico para GET y POST
 */
async function httpGet(path, params = {}) {
  const url = new URL(baseURL + path);
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== null) url.searchParams.set(k, v);
  });

  const res = await fetch(url.toString(), { method: "GET" });
  if (!res.ok) throw new Error(`GET ${url} -> ${res.status}`);
  return res.json();
}

async function httpPost(path, body = {}) {
  const url = baseURL + path;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const txt = await res.text().catch(() => "");
    throw new Error(`POST ${url} -> ${res.status} ${txt}`);
  }
  return res.json();
}

/**
 * Utilidades de fechas
 */
export function todayISO() {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

/**
 * Endpoints de salud (opcional)
 */
export async function apiHealth() {
  // requiere tener health_controller en backend; si no lo tienes, omite esta función
  return httpGet("/health");
}

/**
 * INSERTS
 * Respeta los ENUM EXACTOS definidos en tu BD:
 * - parpadeos: 'Abierto' | 'Cerrado'
 * - cejas:     'Neutrales' | 'Alzadas'
 * - bocas:     'Abierta' | 'Cerrada'
 */
export async function insertParpadeo({ status, occurred_at = null, source = "web-client", note = "" }) {
  return httpPost("/parpadeos", { status, occurred_at, source, note });
}

export async function insertCeja({ status, occurred_at = null, source = "web-client", note = "" }) {
  return httpPost("/cejas", { status, occurred_at, source, note });
}

export async function insertBoca({ status, occurred_at = null, source = "web-client", note = "" }) {
  return httpPost("/bocas", { status, occurred_at, source, note });
}

/**
 * LAST (GET)
 */
export async function lastParpadeo() { return httpGet("/parpadeos/last"); }
export async function lastCeja()     { return httpGet("/cejas/last"); }
export async function lastBoca()     { return httpGet("/bocas/last"); }

/**
 * RECENT (GET)
 */
export async function recentParpadeo(limit = 5) { return httpGet("/parpadeos/recent", { limit }); }
export async function recentCeja(limit = 5)     { return httpGet("/cejas/recent",     { limit }); }
export async function recentBoca(limit = 5)     { return httpGet("/bocas/recent",     { limit }); }

/**
 * COUNT BY DAY (GET)
 * day = 'YYYY-MM-DD'
 */
export async function countParpadeoDay(status, day) { 
  return httpGet("/parpadeos/count/day", { status, day }); 
}
export async function countCejaDay(status, day) { 
  return httpGet("/cejas/count/day", { status, day }); 
}
export async function countBocaDay(status, day) { 
  return httpGet("/bocas/count/day", { status, day }); 
}

/**
 * COUNT RANGE BY DAY (GET)
 * from/to en formato 'YYYY-MM-DD HH:MM:SS' (to es EXCLUSIVO)
 */
export async function countParpadeoRange(status, from, to) {
  return httpGet("/parpadeos/count/range", { status, from, to });
}
export async function countCejaRange(status, from, to) {
  return httpGet("/cejas/count/range", { status, from, to });
}
export async function countBocaRange(status, from, to) {
  return httpGet("/bocas/count/range", { status, from, to });
}
