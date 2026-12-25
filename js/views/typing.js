// The typing section: a course in twelve steps, free practice, a one-minute test and two games.
import { $, $$, on, safe, icon, plural } from '../core.js';
import { D, setState, touchDay, settleHomework } from '../data.js';
import { trainer, fishing, race, stepText, stars, weakKeys, minuteText } from '../labs/typing.js';
import { typingSteps } from '../content/typing-course.js';
import { trend } from './student.js';

const T = () => D.state.typing || {}, web = () => D.user.course_slug === 'web-development-1';
export function saveRound(r, keys, extra = {}) {
  const t = T(), K = { ...(t.keys || {}) };
  for (const k in keys) { const o = K[k] || [0, 0]; K[k] = [o[0] + keys[k][0], o[1] + keys[k][1]]; if (K[k][0] + K[k][1] > 80) K[k] = K[k].map(n => Math.round(n / 2)); }
  setState('typing', { ...t, ...extra, keys: K, runs: [...(t.runs || []), r].slice(-60), best: r.a >= 80 && r.w <= 200 ? Math.max(t.best || 0, r.w) : t.best || 0, at: Date.now() }); touchDay(); settleHomework();
}
const starRow = n => `<span class="stars" role="img" aria-label="${plural(n, 'star')}">${[1, 2, 3].map(i => `<svg width="19" height="19" viewBox="0 0 24 24" class="${i <= n ? 'on' : ''}"><path d="m12 2.500 2.900 6.200 6.600.8-4.900 4.600 1.300 6.700L12 17.500l-5.900 3.300 1.300-6.700L2.500 9.500l6.600-.8z"/></svg>`).join('')}</span>`;
function keyMap() {
  const K = T().keys || {}, n = Object.keys(K).length; if (n < 4) return '<p class="mut">Finish a round to see which keys you know well.</p>';
  return `<div class="kmap" role="img" aria-label="Accuracy of each key">${['qwertyuiop', 'asdfghjkl;', 'zxcvbnm,.'].map(r => `<div>${[...r].map(c => { const [h, m] = K[c] || [0, 0], t = h + m, a = t ? h / t : -1; return `<i class="${a < 0 ? '' : a >= .95 ? 'g' : a >= .85 ? 'y' : 'r'}" title="${a < 0 ? 'Not used yet' : Math.round(a * 100) + '% correct'}">${safe(c.toUpperCase())}</i>`; }).join('')}</div>`).join('')}</div><p class="mut kleg"><i class="g"></i> strong <i class="y"></i> nearly <i class="r"></i> practise</p>`;
}
export function typing(root, tab, step) {
  let cur; const st = typingSteps.find(s => s.id === step); tab = st ? 'step' : ['course', 'free', 'train', 'minute', 'fish', 'race'].includes(tab) ? (tab === 'train' ? 'free' : tab) : 'course';
  const t = T(), S = t.stars || {}, got = Object.values(S).reduce((a, b) => a + b, 0), next = typingSteps.find(s => !S[s.id]);
  const TABS = [['course', 'Course'], ['free', 'Free practice'], ['minute', 'One-minute test'], ['race', 'Poda-poda race'], ['fish', 'Fishing']];
  root.innerHTML = `<div class="wrap full"><header class="head line"><div><h1>${st ? safe(st.name) : 'Typing'}</h1><p>${st ? safe(st.tip) : 'Right finger first. Speed comes by itself.'}</p></div>${st ? `<a class="btn quiet" href="#typing">${icon('left', 18)} Course</a>` : ''}</header>${st ? '' : `<nav class="steps" aria-label="Typing">${TABS.map(([k, n]) => `<a href="#typing${k === 'course' ? '' : '-' + k}" class="${k === tab ? 'on' : ''}" ${k === tab ? 'aria-current="page"' : ''}>${n}</a>`).join('')}</nav>`}<div class="ty"><div class="tool"></div><aside class="block"></aside></div></div>`;
  const side = () => { const t = T(), r = t.runs || []; $('aside', root).innerHTML = `<h2>Your typing</h2><div class="nums"><div><strong>${t.best || 0}</strong><span>best words a minute</span></div><div><strong>${r.length ? Math.round(r.slice(-10).reduce((n, x) => n + x.a, 0) / Math.min(10, r.length)) : 0}%</strong><span>accuracy, last ten</span></div></div>${trend(r.slice(-20))}<h3>Your keys</h3>${keyMap()}`; }; side();
  const el = $('.tool', root), done = extra => (r, keys) => { saveRound(r, keys, extra?.(r) || {}); side(); };
  if (tab === 'course') {
    const weak = weakKeys(t.keys);
    el.innerHTML = `${next ? `<a class="feature slim" href="#typing-step-${next.id}"><div><small>${got ? 'Continue your course' : 'Start here'}</small><h2>${safe(next.name)}</h2><p>${safe(next.tip)}</p></div><span class="btn">${got ? 'Continue' : 'Start'}</span></a>` : `<div class="feature slim"><div><h2>Course finished</h2><p>Go back for three stars on every step.</p></div></div>`}<ol class="tsteps">${typingSteps.map((s, i) => `<li><a href="#typing-step-${s.id}" class="${s === next ? 'me' : ''}"><b>${i + 1}</b><span>${safe(s.name)}</span>${starRow(S[s.id] || 0)}</a></li>`).join('')}</ol><p class="mut">One star for 85% correct, two for 93%, three for 97% at 10 words a minute.${weak.length ? ` Your tricky keys now: ${weak.map(k => safe(k.toUpperCase())).join(', ')}. Find them in Free practice.` : ''}</p>`; return;
  }
  if (tab === 'step') { const i = typingSteps.indexOf(st), nx = typingSteps[i + 1]; cur = trainer(el, { typing: t, fixed: () => stepText(st), onRound: done(r => ({ stars: { ...(T().stars || {}), [st.id]: Math.max(T().stars?.[st.id] || 0, stars(r)) } })), end: r => { const n = stars(r); return `${starRow(n)}${n && nx ? `<a class="btn" href="#typing-step-${nx.id}">Next: ${safe(nx.name)}</a>` : n ? '<a class="btn" href="#typing">Back to the course</a>' : '<p>You need 85% for a star. Go slower.</p>'}`; } }); }
  if (tab === 'free') cur = trainer(el, { typing: t, level: web() ? 'code' : 'words', levels: ['home', 'top', 'bottom', 'words', 'caps', 'lines', 'code'], onRound: done() });
  if (tab === 'minute') cur = trainer(el, { typing: t, fixed: minuteText, seconds: 60, onRound: done(r => ({ minute: r.a >= 80 && r.w <= 200 ? Math.max(T().minute || 0, r.w) : T().minute || 0 })), end: () => `<p>Your best one-minute test: <b>${T().minute || 0}</b> words a minute.</p>` });
  if (tab === 'race') cur = race(el, { typing: t, onEnd: (r, keys) => { if (r.done) saveRound({ t: Date.now(), w: r.w, a: r.a, l: 'race' }, keys, r.pos === 1 ? { wins: (T().wins || 0) + 1 } : {}); side(); } });
  if (tab === 'fish') cur = fishing(el, { best: t.fish || 0, onEnd: s => { if (s > (T().fish || 0)) setState('typing', { ...T(), fish: s, at: Date.now() }); touchDay(); } });
  root.tool = cur; return () => cur.stop();
}
