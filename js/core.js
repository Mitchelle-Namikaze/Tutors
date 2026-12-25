// Small shared helpers: DOM, storage, dates, icons, toasts, theme, dialogs.
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const safe = v => String(v ?? '').replace(/[&<>'"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[c]));
// Escapes text, then turns `code` into <code>.
export const rich = v => safe(v).replace(/`([^`]+)`/g, '<code>$1</code>');
export const on = (root, type, sel, fn) => root.addEventListener(type, e => { const t = e.target.closest?.(sel); if (t && root.contains(t)) fn(e, t); });
export const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
export const uuid = () => crypto.randomUUID?.() || 'xxxxxxxx-xxxx-4xxx-8xxx-xxxxxxxxxxxx'.replace(/x/g, () => (Math.random() * 16 | 0).toString(16));
export const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const initials = n => String(n || 'N').split(/\s+/).filter(Boolean).slice(0, 2).map(p => p[0]).join('').toUpperCase();
export const first = n => String(n || 'Learner').trim().split(/\s+/)[0];
export const plural = (n, w, p = w + 's') => `${n} ${n === 1 ? w : p}`;

export const iso = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const addDays = (s, n) => { const d = new Date(s + 'T12:00'); d.setDate(d.getDate() + n); return iso(d); };
export const nice = s => new Date(s.length > 10 ? s : s + 'T12:00').toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
export const ago = s => {
  const n = Math.round((new Date(iso() + 'T12:00') - new Date(iso(new Date(s)) + 'T12:00')) / 864e5);
  return n <= 0 ? 'today' : n === 1 ? 'yesterday' : n < 14 ? `${n} days ago` : `${Math.round(n / 7)} weeks ago`;
};

const mem = {};
export const store = {
  get(k, f) { try { return JSON.parse(localStorage.getItem('namikaze:' + k)) ?? f; } catch { return mem[k] ?? f; } },
  set(k, v) { mem[k] = v; try { localStorage.setItem('namikaze:' + k, JSON.stringify(v)); } catch { /* storage can be blocked */ } },
  del(k) { delete mem[k]; try { localStorage.removeItem('namikaze:' + k); } catch { /* same */ } },
};

const P = {
  home: '<path d="M4 11.5 12 5l8 6.5V20h-5v-5H9v5H4z"/>', map: '<path d="M3 15c3 0 3-4 6-4s3 4 6 4 3-4 6-4M3 20c3 0 3-3 6-3s3 3 6 3 3-3 6-3"/><circle cx="16" cy="6" r="2.4"/>',
  code: '<path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14"/>', keys: '<rect x="2.5" y="6" width="19" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M8 14h8"/>',
  office: '<path d="M4 4h10l6 6v10H4z"/><path d="M14 4v6h6M8 13h8M8 16.5h5"/>', work: '<path d="M4 12.5V20h16v-7.5M12 4v11M8 8l4-4 4 4"/>', review: '<path d="M4 12a8 8 0 1 1 2.6 5.9M4 20v-5h5"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 20c1-4 4-6 8-6s7 2 8 6"/>', users: '<circle cx="9" cy="8.5" r="3.5"/><path d="M2.5 19c.8-3.4 3.2-5 6.5-5s5.700 1.600 6.500 5M16 5.500a3.500 3.500 0 0 1 0 6.500M18 14.500c2 .6 3.200 2 3.700 4.500"/>',
  calendar: '<rect x="3.500" y="5" width="17" height="15.500" rx="2"/><path d="M3.500 10h17M8 3v4M16 3v4M9 15l2 2 4-4"/>', teach: '<path d="M3 5h18v11H3zM12 16v4M8 21l4-3 4 3"/>', check: '<path d="m5 12.500 4.500 4.500L19 7.500"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M18.700 5.300l-1.400 1.400M6.700 17.300l-1.400 1.400"/>', moon: '<path d="M20 14.500A8.500 8.500 0 0 1 9.500 4 8.500 8.500 0 1 0 20 14.500z"/>',
  left: '<path d="M14.500 5.500 8 12l6.500 6.500"/>', right: '<path d="M9.500 5.500 16 12l-6.500 6.500"/>', play: '<path d="M7 5v14l12-7z"/>', plus: '<path d="M12 5v14M5 12h14"/>', copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V4H4v12h4"/>', out: '<path d="M14 4h6v16h-6M4 12h11M11 8l4 4-4 4"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.500 15.500 5 5"/>', chat: '<path d="M4 5h16v11h-9l-5 4v-4H4z"/>', send: '<path d="M4 12 20 4l-5 16-4-6.500z"/>', medal: '<circle cx="12" cy="14.500" r="5.500"/><path d="M8.500 10 5 3h5l2 4 2-4h5l-3.500 7"/>', clock: '<circle cx="12" cy="12" r="8.500"/><path d="M12 7v5l3.500 2"/>', print: '<path d="M7 9V4h10v5M7 17H4V9h16v8h-3M7 14h10v6H7z"/>', sound: '<path d="M4 9.500v5h4l5 4v-13l-5 4zM16.500 9a4 4 0 0 1 0 6M19 6.500a8 8 0 0 1 0 11"/>', flag: '<path d="M5 21V4c4-2.500 8 2.500 14 0v9c-6 2.500-10-2.500-14 0"/>', bolt: '<path d="M13 3 5 13.500h6L10 21l9-11h-6.500z"/>',
  bulb: '<path d="M9 18h6M10 21h4M8.500 15C6.500 13.700 6 12 6 10a6 6 0 0 1 12 0c0 2-.5 3.700-2.500 5z"/>', down: '<path d="M12 4v11M7.500 11l4.500 4.500 4.500-4.500M4 20h16"/>', full: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>', bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4"/>',
  folder: '<path d="M3 6h6l2 2.500h10V19H3z"/>', trash: '<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/>',
};
export const icon = (n, s = 22) => `<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n] || ''}</svg>`;

export function toast(text, kind = '') {
  const t = document.createElement('div');
  t.className = 'toast ' + kind; t.textContent = text;
  const box = $('#toasts'); while (box.childElementCount > 2) box.firstElementChild.remove(); box.append(t);
  setTimeout(() => { t.classList.add('bye'); setTimeout(() => t.remove(), 300); }, kind === 'bad' ? 5000 : 3200);
}

export function theme(v) {
  document.documentElement.dataset.theme = v;
  $('meta[name=theme-color]')?.setAttribute('content', getComputedStyle(document.documentElement).getPropertyValue('--bg').trim());
}
export function toggleTheme() {
  const v = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  store.set('theme2', v); theme(v); return v;
}

export async function copy(text, done = 'Copied') {
  try { await navigator.clipboard.writeText(text); toast(done); }
  catch {
    const a = document.createElement('textarea'); a.value = text; a.style.cssText = 'position:fixed;opacity:0'; document.body.append(a); a.select();
    const ok = document.execCommand('copy'); a.remove(); toast(ok ? done : 'Copying is blocked in this browser', ok ? '' : 'bad');
  }
}
export function download(name, data, type = 'text/plain') {
  const url = data instanceof Blob ? URL.createObjectURL(data) : URL.createObjectURL(new Blob([data], { type }));
  const a = document.createElement('a'); a.href = url; a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 4000);
}

// A dialog that works everywhere, including where alert/confirm are blocked. Resolves to the pressed button's value.
export function dialog(html, { wide = false } = {}) {
  return new Promise(res => {
    const d = document.createElement('dialog'); d.className = 'dlg' + (wide ? ' wide' : ''); d.innerHTML = html;
    document.body.append(d); d.showModal();
    on(d, 'click', '[data-v]', (e, b) => { d.returnValue = b.dataset.v; const form = Object.fromEntries($$('input,textarea,select', d).filter(i => i.name).map(i => [i.name, i.value])); d.close(b.dataset.v); d._form = form; });
    d.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) { e.preventDefault(); $('[data-v].main', d)?.click(); } });
    d.addEventListener('click', e => { if (e.target === d) d.close(''); });
    d.addEventListener('close', () => { const v = d.returnValue; setTimeout(() => { res({ v, form: d._form || {} }); d.remove(); }); });
  });
}

// Spray of foam drops from a point. Used only when a learner finishes something.
export function splash(el, n = 26) {
  if (matchMedia('(prefers-reduced-motion:reduce)').matches || !el) return;
  const r = el.getBoundingClientRect(), box = document.createElement('div'); box.className = 'splash-fx';
  box.style.left = r.left + r.width / 2 + 'px'; box.style.top = r.top + r.height / 2 + 'px';
  for (let i = 0; i < n; i++) {
    const s = document.createElement('i'), a = Math.PI * (1 + i / (n - 1)) + (Math.random() - .5) * .3, v = 60 + Math.random() * 130;
    s.style.setProperty('--x', Math.cos(a) * v + 'px'); s.style.setProperty('--y', Math.sin(a) * v + 'px'); s.style.setProperty('--s', 4 + Math.random() * 9 + 'px'); s.style.animationDelay = Math.random() * 90 + 'ms';
    box.append(s);
  }
  document.body.append(box); setTimeout(() => box.remove(), 1300);
}
