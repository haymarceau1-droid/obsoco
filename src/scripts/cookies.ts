/* Bannière de consentement : choix stocké localement 6 mois, évènement `consent:change` pour brancher mesure d'audience / contenus externes. */
type Consent = { v: 1; analytics: boolean; media: boolean; ts: number };
const KEY = 'obsoco-consent';
const TTL = 1000 * 60 * 60 * 24 * 182;

const read = (): Consent | null => {
  try {
    const c = JSON.parse(localStorage.getItem(KEY) ?? 'null') as Consent | null;
    return c && c.v === 1 && Date.now() - c.ts < TTL ? c : null;
  } catch {
    return null;
  }
};
const write = (c: Omit<Consent, 'v' | 'ts'>) => {
  const full: Consent = { v: 1, ts: Date.now(), ...c };
  try { localStorage.setItem(KEY, JSON.stringify(full)); } catch { /* stockage indisponible */ }
  window.dispatchEvent(new CustomEvent('consent:change', { detail: full }));
};

const root = document.querySelector<HTMLElement>('[data-cookie]');
if (root) {
  const views = { main: root.querySelector<HTMLElement>('[data-cookie-view="main"]')!, prefs: root.querySelector<HTMLElement>('[data-cookie-view="prefs"]')! };
  const opts = [...root.querySelectorAll<HTMLInputElement>('[data-cookie-opt]')];
  const show = (v: 'main' | 'prefs') => {
    views.main.hidden = v !== 'main';
    views.prefs.hidden = v !== 'prefs';
    if (v === 'prefs') root.querySelector<HTMLElement>('#cookie-prefs-title')?.focus();
  };
  const open = (view: 'main' | 'prefs' = 'main') => {
    const c = read();
    opts.forEach((o) => (o.checked = !!c?.[o.dataset.cookieOpt as 'analytics' | 'media']));
    root.classList.remove('is-leaving');
    root.hidden = false;
    show(view);
  };
  const close = () => {
    root.classList.add('is-leaving');
    setTimeout(() => { root.hidden = true; root.classList.remove('is-leaving'); }, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 600);
  };
  const choose = (analytics: boolean, media: boolean) => { write({ analytics, media }); close(); };

  root.querySelectorAll('[data-cookie-accept]').forEach((b) => b.addEventListener('click', () => choose(true, true)));
  root.querySelector('[data-cookie-refuse]')?.addEventListener('click', () => choose(false, false));
  root.querySelector('[data-cookie-customize]')?.addEventListener('click', () => open('prefs'));
  root.querySelector('[data-cookie-back]')?.addEventListener('click', () => show('main'));
  root.querySelector('[data-cookie-save]')?.addEventListener('click', () => {
    const get = (id: string) => opts.find((o) => o.dataset.cookieOpt === id)?.checked ?? false;
    choose(get('analytics'), get('media'));
  });
  root.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !views.prefs.hidden) show('main'); });
  document.querySelectorAll('[data-cookie-open]').forEach((b) => b.addEventListener('click', () => open('prefs')));

  const existing = read();
  if (existing) window.dispatchEvent(new CustomEvent('consent:change', { detail: existing }));
  else setTimeout(() => open('main'), 1400);
}
