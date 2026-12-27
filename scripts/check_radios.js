#!/usr/bin/env node
'use strict';

// Verificador de salud del catálogo de 40 radios (js/radios-catalog.js)
// Uso:
//   node scripts/check_radios.js           # Valida estructura + prueba conexión HTTPS en vivo
//   node scripts/check_radios.js --offline # Solo valida esquema, IDs únicos y HTTPS

const fs = require('fs');
const path = require('path');

global.window = global;
require(path.join(__dirname, '..', 'js', 'radios-catalog.js'));

const catalog = global.SmartWall && global.SmartWall.RADIO_CATALOG;
if (!Array.isArray(catalog) || catalog.length === 0) {
  console.error('Error: No se pudo cargar SmartWall.RADIO_CATALOG');
  process.exit(1);
}

const offlineOnly = process.argv.includes('--offline');
const seenIds = new Set();
const seenUrls = new Set();
let schemaErrors = 0;

for (const st of catalog) {
  if (!st.id || !st.name || !st.url || !st.cat || !st.color) {
    console.error('✗ Estación incompleta:', st);
    schemaErrors++;
  }
  if (seenIds.has(st.id)) {
    console.error('✗ ID duplicado:', st.id);
    schemaErrors++;
  }
  seenIds.add(st.id);

  if (seenUrls.has(st.url)) {
    console.error('✗ URL duplicada:', st.url);
    schemaErrors++;
  }
  seenUrls.add(st.url);

  if (!st.url.startsWith('https://')) {
    console.error('✗ URL no es HTTPS (bloqueado en GitHub Pages / iOS):', st.id, st.url);
    schemaErrors++;
  }
}

if (schemaErrors > 0) {
  console.error(`\nFallaron ${schemaErrors} validaciones de catálogo.`);
  process.exit(1);
}

console.log(`✓ Esquema válido: ${catalog.length} estaciones HTTPS únicas.`);
if (offlineOnly) {
  process.exit(0);
}

async function probeStation(st, timeoutMs = 9000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(st.url, {
      method: 'GET',
      redirect: 'follow',
      signal: controller.signal,
      headers: {
        'User-Agent': 'Mozilla/5.0 (iPad; CPU OS 12_5_7 like Mac OS X) AppleWebKit/605.1.15',
        'Icy-MetaData': '0'
      }
    });
    const ct = res.headers.get('content-type') || '';
    if (res.body && typeof res.body.cancel === 'function') {
      res.body.cancel().catch(() => {});
    }
    return {
      id: st.id,
      name: st.name,
      ok: res.ok,
      status: res.status,
      contentType: ct
    };
  } catch (err) {
    return {
      id: st.id,
      name: st.name,
      ok: false,
      status: 0,
      error: err && err.name === 'AbortError' ? 'TIMEOUT' : String(err && err.message ? err.message : err)
    };
  } finally {
    clearTimeout(timer);
  }
}

(async () => {
  console.log('Verificando streams en vivo...\n');
  const concurrency = 8;
  const results = [];
  for (let i = 0; i < catalog.length; i += concurrency) {
    const batch = catalog.slice(i, i + concurrency);
    const batchRes = await Promise.all(batch.map(st => probeStation(st)));
    for (const r of batchRes) {
      results.push(r);
      const badge = r.ok ? '✓ OK  ' : '✗ FAIL';
      const detail = r.ok ? `HTTP ${r.status} (${r.contentType || 'stream'})` : (r.error || `HTTP ${r.status}`);
      console.log(`${badge}  ${r.id.padEnd(18)} ${r.name.padEnd(24)} ${detail}`);
    }
  }

  const failed = results.filter(r => !r.ok);
  console.log(`\nResumen: ${results.length - failed.length}/${results.length} streams activos.`);
  if (failed.length > 0) {
    process.exitCode = 1;
  }
})();
