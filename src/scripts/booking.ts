/** Lógica pura de la solicitud; la prueba scripts/check-dist.mjs. */
export type Values = Record<'name' | 'date' | 'city' | 'unit' | 'panel' | 'kids' | 'phone' | 'notes', string>;
export type Msg = Record<'hi' | 'ask' | 'date' | 'city' | 'unit' | 'panel' | 'kids' | 'phone' | 'notes', string>;

export function validate(v: Partial<Values>, via: string, today: string): Record<string, string> {
  const e: Record<string, string> = {};
  if (!v.name?.trim()) e.name = 'name';
  if (!v.date) e.date = 'date'; else if (v.date < today) e.date = 'past';
  if (!v.city) e.city = 'city';
  if (via === 'email' && (v.phone ?? '').replace(/\D/g, '').length < 10) e.phone = 'phone';
  return e;
}
export function message(v: Partial<Values>, m: Msg, lang: string): string {
  const date = new Date(`${v.date}T12:00`).toLocaleDateString(lang === 'es' ? 'es-US' : 'en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
  const rows = (['date', 'city', 'unit', 'panel', 'kids', 'phone', 'notes'] as const).map((k) => [m[k], k === 'date' ? date : v[k]?.trim()]);
  return [`${m.hi} ${v.name!.trim()}. ${m.ask}`, ...rows.filter(([, x]) => x).map(([k, x]) => `${k}: ${x}`)].join('\n');
}
export const link = {
  sms: (tel: string, text: string) => `sms:${tel}?&body=${encodeURIComponent(text)}`,
  wa: (n: string, text: string) => `https://wa.me/${n}?text=${encodeURIComponent(text)}`,
  email: (to: string, subject: string, text: string) => `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`,
};
