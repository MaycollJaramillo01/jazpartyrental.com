import { link, message, validate, type Values } from './booking';
const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];
const root = document.documentElement;
root.dataset.ready = '';

// Entradas
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { rootMargin: '99999px 0px -8% 0px' /* lo que quedó arriba de un salto también entra */ });
$$('[data-in], [data-inflate]').forEach((el) => io.observe(el));

// Menú del teléfono
const menu = $<HTMLDialogElement>('[data-menu]');
$('[data-menu-open]')?.addEventListener('click', () => menu?.showModal());
$('[data-menu-close]')?.addEventListener('click', () => menu?.close());

const swapText = (el: HTMLElement, text: string) => {
  el.classList.add('is-exit');
  setTimeout(() => { el.textContent = text; el.classList.replace('is-exit', 'is-enter-start'); void el.offsetWidth; el.classList.remove('is-enter-start'); }, 150);
};

// Elegir el panel del castillo
const picker = $<HTMLFormElement>('[data-picker]');
if (picker) {
  const show = (id: string) => {
    $$('[data-panel]', picker).forEach((i) => i.classList.toggle('on', i.dataset.panel === id));
    const name = $(`label[for="p-${id}"] [data-label]`, picker)!.textContent!;
    const out = $('[data-panel-name]', picker)!; if (out.textContent !== name) swapText(out, name);
    const sel = $<HTMLSelectElement>('#b-panel'); if (sel) sel.value = id;
  };
  picker.addEventListener('change', (e) => show((e.target as HTMLInputElement).value));
  const kept = $<HTMLInputElement>('input:checked', picker); if (kept && !kept.defaultChecked) show(kept.value);
  picker.addEventListener('submit', (e) => {
    const to = $('#book'); if (!to) return;
    e.preventDefault(); show($<HTMLInputElement>('input:checked', picker)!.value);
    to.scrollIntoView(); $('#b-name')?.focus({ preventScroll: true });
  });
}

// Pestañas de color con la píldora deslizante
$$('[data-tones]').forEach((tabs) => {
  const pill = $('.pill', tabs)!; const live = $('[data-shown]')!;
  const move = (still = false) => {
    const l = $('input:checked + label', tabs)!; if (still) pill.style.transition = 'none';
    pill.style.width = `${l.offsetWidth}px`; pill.style.transform = `translateX(${l.offsetLeft}px)`;
    if (still) { void pill.offsetWidth; pill.style.transition = ''; }
  };
  tabs.addEventListener('change', (e) => {
    const v = (e.target as HTMLInputElement).value; let n = 0;
    $$('.units [data-tone]').forEach((li) => { li.hidden = v !== 'all' && li.dataset.tone !== v; if (!li.hidden) { n++; li.classList.add('is-in'); } });
    live.textContent = String(n); move();
  });
  move(true); addEventListener('resize', () => move(true)); document.fonts?.ready.then(() => move(true));
});

// Foto en grande
const zoom = $<HTMLDialogElement>('[data-zoom-dialog]');
if (zoom) {
  let at = 0; let list: HTMLAnchorElement[] = [];
  const show = (i: number) => {
    at = (i + list.length) % list.length; const a = list[at]; const src = $<HTMLImageElement>('img', a)!; const img = $<HTMLImageElement>('[data-zoom-img]', zoom)!;
    img.srcset = src.srcset; img.src = src.src; img.alt = src.alt;
    $('[data-zoom-name]', zoom)!.textContent = a.dataset.name ?? src.alt; $('[data-zoom-kind]', zoom)!.textContent = a.dataset.kind ?? '';
    const book = $<HTMLAnchorElement>('[data-zoom-book]', zoom); if (book) book.href = a.href;
  };
  const close = () => { zoom.classList.remove('is-open'); zoom.classList.add('is-closing'); setTimeout(() => { zoom.classList.remove('is-closing'); zoom.close(); }, 150); };
  document.addEventListener('click', (e) => {
    const a = (e.target as Element).closest<HTMLAnchorElement>('a[data-zoom]');
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault(); list = $$<HTMLAnchorElement>('a[data-zoom]').filter((x) => x.offsetParent); show(list.indexOf(a));
    zoom.showModal(); void zoom.offsetWidth; zoom.classList.add('is-open');
  });
  zoom.addEventListener('click', (e) => {
    const el = e.target as HTMLElement; if (el === zoom || el.closest('[data-zoom-close]')) return close();
    const s = el.closest<HTMLElement>('[data-zoom-step]'); if (s) show(at + Number(s.dataset.zoomStep));
  });
  zoom.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') show(at + 1); if (e.key === 'ArrowLeft') show(at - 1); });
  zoom.addEventListener('cancel', (e) => { e.preventDefault(); close(); });
}

// Solicitud de fecha
const form = $<HTMLFormElement>('[data-booking]');
if (form) {
  const t = JSON.parse(form.dataset.booking!);
  const field = (n: string) => form.elements.namedItem(n) as HTMLInputElement | HTMLSelectElement | null;
  const q = new URLSearchParams(location.search);
  for (const k of ['unit', 'panel']) { const s = field(k) as HTMLSelectElement; const v = q.get(k); if (v && [...s.options].some((o) => o.value === v)) s.value = v; }
  const now = new Date(); const today = new Date(now.getTime() - now.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
  (field('date') as HTMLInputElement).min = today;
  const read = () => {
    const v = Object.fromEntries(new FormData(form)) as unknown as Values;
    for (const k of ['unit', 'panel'] as const) v[k] = v[k] ? (field(k) as HTMLSelectElement).selectedOptions[0].dataset.label! : '';
    return v;
  };
  const mark = (n: string, code?: string) => {
    const f = field(n); const out = $(`[data-err="${n}"]`, form); if (!f || !out) return;
    out.textContent = code ? t.err[code] : ''; code ? f.setAttribute('aria-invalid', 'true') : f.removeAttribute('aria-invalid');
  };
  const box = $('[data-status]', form)!; const say = (text: string, msg = '') => { box.hidden = false; $('[data-status-text]', box)!.textContent = text; $('[data-status-msg]', box)!.textContent = msg; $('[data-copy]', box)!.hidden = !msg; };
  let via = 'sms';
  form.addEventListener('input', (e) => { const f = e.target as HTMLInputElement; if (f.getAttribute('aria-invalid')) mark(f.name, validate(read(), via, today)[f.name]); });
  form.addEventListener('submit', async (e) => {
    e.preventDefault(); const btn = e.submitter as HTMLButtonElement | null; via = btn?.value || 'sms';
    const v = read(); const errs = validate(v, via, today);
    ['name', 'date', 'city', 'phone'].forEach((n) => mark(n, errs[n]));
    const first = Object.keys(errs)[0];
    if (first) {
      Object.keys(errs).forEach((n) => { const w = field(n)?.closest('.t-input'); if (w) { w.classList.remove('is-shaking'); void (w as HTMLElement).offsetWidth; w.classList.add('is-shaking'); } });
      return field(first)?.focus();
    }
    const text = message(v, t.msg, t.lang);
    if (via === 'email' && t.endpoint) {
      say(t.sending); if (btn) btn.disabled = true;
      try { const r = await fetch(t.endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ ...v, message: text }) }); if (!r.ok) throw 0; say(t.sent); }
      catch { say(t.failed, text); }
      if (btn) btn.disabled = false;
      return;
    }
    say(t.opened, text);
    if (via === 'wa') window.open(link.wa(t.wa, text), '_blank', 'noopener');
    else location.href = via === 'email' ? link.email(t.email, `Jaz Party Rental: ${v.date}`, text) : link.sms(t.tel, text);
  });
  $('[data-copy]', form)?.addEventListener('click', async (e) => {
    const b = e.currentTarget as HTMLElement;
    try { await navigator.clipboard.writeText($('[data-status-msg]', form)!.textContent!); b.textContent = t.copied; setTimeout(() => (b.textContent = t.copy), 2000); }
    catch { getSelection()?.selectAllChildren($('[data-status-msg]', form)!); }
  });
}
