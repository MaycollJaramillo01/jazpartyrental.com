// Comprueba el sitio compilado: enlaces, imágenes, idiomas, datos estructurados y la lógica de reservas.
// Uso: npm run build && npm run check
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { link, message, validate } from '../src/scripts/booking.ts';

const dist = 'dist'; const site = 'https://jazpartyrental.com'; const bad = [];
const files = readdirSync(dist, { recursive: true }).map(String).filter((f) => f.endsWith('.html'));
const url = (f) => '/' + f.replaceAll('\\', '/').replace(/index\.html$/, '');
const pages = new Map(files.map((f) => [url(f), readFileSync(join(dist, f), 'utf8')]));
const text = (s) => s.replaceAll('&amp;', '&').replaceAll('&#38;', '&');
const all = (h, re) => [...h.matchAll(re)].map((m) => text(m[1]));
const exists = (p) => pages.has(p) || (!p.endsWith('/') && existsSync(join(dist, decodeURIComponent(p))));
let links = 0; let images = 0; let real = 0;

for (const [u, h] of pages) {
  const no = (m) => bad.push(`${u}: ${m}`);
  const jump = h.match(/http-equiv="refresh" content="\d+;\s*url=([^"]+)"/i);
  if (jump) { if (!exists(new URL(jump[1], site).pathname)) no(`redirección rota a ${jump[1]}`); continue; }
  real++;
  for (const l of all(h, /<a\b[^>]*?\shref="([^"]*)"/g)) {
    links++;
    if (/^(tel:\+18324751172|https:\/\/(facebook|instagram)\.com\/jazpartyrental)$/.test(l)) continue;
    const t = new URL(l, site + u);
    if (t.origin !== site) no(`enlace externo inesperado ${l}`);
    else if (!exists(t.pathname)) no(`enlace roto ${l}`);
    else if (t.hash.length > 1 && !pages.get(t.pathname)?.includes(`id="${t.hash.slice(1)}"`)) no(`ancla sin destino ${l}`);
  }
  const srcs = [...all(h, /\s(?:src|poster)="([^"]+)"/g), ...all(h, /\ssrcset="([^"]+)"/g).flatMap((s) => s.split(',').map((x) => x.trim().split(' ')[0]))];
  for (const s of srcs) { images++; if (s.startsWith('/') && !existsSync(join(dist, s))) no(`falta el archivo ${s}`); }
  if (/<img(?![^>]*\salt)[^>]*>/.test(h)) no('imagen sin alt');
  if (all(h, /(<h1\b)/g).length !== 1) no('debe tener un solo h1');
  const ids = all(h, /\sid="([^"]+)"/g); if (new Set(ids).size !== ids.length) no('ids repetidos');
  for (const f of all(h, /<label\b[^>]*\sfor="([^"]+)"/g)) if (!ids.includes(f)) no(`label sin campo ${f}`);
  const ld = JSON.parse(h.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]);
  const biz = ld['@graph'].find((g) => g['@type'] === 'LocalBusiness');
  if (biz.telephone !== '+18324751172' || biz.areaServed.length !== 13) no('datos del negocio incorrectos');
  if (u === '/404.html') continue;
  if (!h.includes(`rel="canonical" href="${site}${u}"`)) no('canonical incorrecto');
  const title = text(h.match(/<title>(.*?)<\/title>/)[1]); const desc = text(h.match(/name="description" content="([^"]*)"/)[1]);
  if (title.length > 75) no(`título de ${title.length} caracteres`); if (desc.length < 70 || desc.length > 170) no(`descripción de ${desc.length} caracteres`);
  for (const [, l, href] of h.matchAll(/hreflang="(en|es)" href="([^"]+)"/g)) {
    const other = pages.get(new URL(href).pathname);
    if (!other?.includes(`<html lang="${l}"`) || !other.includes(`href="${site}${u}"`)) no(`hreflang ${l} no es recíproco`);
  }
  if (!readFileSync(join(dist, 'sitemap-0.xml'), 'utf8').includes(`<loc>${site}${u}</loc>`)) no('no está en el sitemap');
}
for (const old of ['446379028', '446379054', '446379060', '446403570', '446403077/446481633', '446403077/446378884', '446403077/446403090', '446403077/446403092', '446403077/446403093', '446403077/446403104', '446403077/446403119'])
  if (!pages.has(`/${old}/`)) bad.push(`falta la redirección de /${old}`);

const m = { hi: 'Hi Jaz! I am', ask: 'Ask.', date: 'Date', city: 'City', unit: 'Rental', panel: 'Panel', kids: 'Kids', phone: 'Phone', notes: 'Notes' };
const v = { name: ' Ana & Co ', date: '2027-01-09', city: 'Pearland', unit: 'Combo 3 in 1 Boy Circus', panel: '', notes: '100% ready?' };
assert.deepEqual(validate({}, 'sms', '2027-01-01'), { name: 'name', date: 'date', city: 'city' });
assert.deepEqual(validate(v, 'sms', '2027-01-10'), { date: 'past' });
assert.deepEqual(validate(v, 'wa', '2027-01-09'), {});
assert.deepEqual(validate({ ...v, phone: '475-1172' }, 'email', '2027-01-01'), { phone: 'phone' });
assert.equal(message(v, m, 'en'), 'Hi Jaz! I am Ana & Co. Ask.\nDate: Saturday, January 9, 2027\nCity: Pearland\nRental: Combo 3 in 1 Boy Circus\nNotes: 100% ready?');
assert.match(message(v, m, 'es'), /sábado, 9 de enero de 2027/);
assert.equal(new URL(link.wa('18324751172', message(v, m, 'en'))).searchParams.get('text'), message(v, m, 'en'));
assert.equal(link.sms('+18324751172', 'a & b'), 'sms:+18324751172?&body=a%20%26%20b');

if (bad.length) { console.error(bad.join('\n')); process.exit(1); }
console.log(`OK: ${real} páginas, ${pages.size - real} redirecciones, ${links} enlaces, ${images} imágenes, reservas correctas`);
