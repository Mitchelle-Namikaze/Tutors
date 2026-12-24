// Typing trainer (finger guide, live keyboard, weak-key practice) and the fishing game.
import { $, $$, on, safe, icon, shuffle, clamp, splash } from '../core.js';
const F = { lp: 'qaz1', lr: 'wsx2', lm: 'edc3', li: 'rfvtgb45', ri: 'yhnujm67', rm: 'ik,8', rr: 'ol.9', rp: "p;/0-'?:" };
const NAME = { lp: 'left little finger', lr: 'left ring finger', lm: 'left middle finger', li: 'left index finger', ri: 'right index finger', rm: 'right middle finger', rr: 'right ring finger', rp: 'right little finger', th: 'thumb' };
const finger = c => c === ' ' ? 'th' : Object.keys(F).find(k => F[k].includes(c.toLowerCase())) || 'rp';
const needShift = c => /[A-Z?:!"]/.test(c);
const W = {
  home: 'sad lad dad fall ask all lass flask salad falls asks add dads'.split(' '),
  easy: 'sun sea fish boat rice palm rain wind book pen door road hill farm milk salt shop song drum ball goat bird tree leaf moon star hand foot'.split(' '),
  mid: 'market school teacher mango river canoe island orange kitchen village window pencil father mother friend brother morning evening football library'.split(' '),
  hard: 'computer keyboard Freetown mountain beautiful waterfall yesterday important vegetable practice document presentation spreadsheet'.split(' '),
};
const LINES = ['I can learn to type with calm hands and careful fingers.', 'The fishing boats come back to Lumley before the sun is high.', 'My sister reads a book every evening after we eat.', 'Good typing begins with accuracy, then speed follows.', 'We walked up the hill and saw the whole of Freetown.', 'Save your work often, because the light can go at any time.', 'Please open the window and let the cool wind come in.', 'She sells mangoes, oranges and pineapples in the market.'];
const pick = (a, n) => { let o = []; while (o.length < n) o = o.concat(shuffle(a)); return o.slice(0, n); };
const drill = (k, n) => Array.from({ length: n }, () => Array.from({ length: 4 }, () => k[Math.random() * k.length | 0]).join('')).join(' ');
export const LEVELS = {
  home: ['Home row', () => drill('asdfjkl;', 4) + ' ' + pick(W.home, 5).join(' ')], top: ['Top row', () => drill('qwertyuiop', 4) + ' ' + pick(['we', 'you', 'try', 'your', 'power', 'write', 'type', 'quiet', 'top', 'route', 'poet'], 6).join(' ')],
  bottom: ['Bottom row', () => drill('zxcvbnm', 4) + ' ' + pick(['van', 'cab', 'mix', 'zinc', 'cabin', 'bench', 'melon', 'box', 'next'], 6).join(' ')], words: ['Words', () => pick([...W.easy, ...W.mid], 11).join(' ')],
  caps: ['Capitals', () => pick(['Kenema', 'Bo', 'Makeni', 'Freetown', 'Kono', 'Isata', 'Mohamed', 'Fatu', 'Lungi', 'Bonthe'], 9).join(' ')], lines: ['Sentences', () => pick(LINES, 2).join(' ')],
};
export function weakKeys(keys = {}) { return Object.entries(keys).filter(([, [h, m]]) => h + m >= 5 && m / (h + m) >= .12).sort((a, b) => b[1][1] / (b[1][0] + b[1][1]) - a[1][1] / (a[1][0] + a[1][1])).slice(0, 6).map(e => e[0]); }
const ROWS = ['qwertyuiop', "asdfghjkl;", 'zxcvbnm,./'];
const keyboard = () => `<div class="kb" aria-hidden="true">${ROWS.map((r, i) => `<div class="kr r${i}">${i === 2 ? '<span class="k w f-lp" data-k="shiftL">Shift</span>' : ''}${[...r].map(c => `<span class="k f-${finger(c)}" data-k="${safe(c)}">${safe(c.toUpperCase())}${c === 'f' || c === 'j' ? '<u></u>' : ''}</span>`).join('')}${i === 2 ? '<span class="k w f-rp" data-k="shiftR">Shift</span>' : ''}</div>`).join('')}<div class="kr"><span class="k space f-th" data-k=" ">Space</span></div></div>`;
const hands = () => { const L = [['lp', 14, 46, 50], ['lr', 40, 22, 74], ['lm', 66, 10, 86], ['li', 92, 24, 72]], h = (m, side) => `<svg viewBox="0 0 170 150" class="hand" aria-hidden="true"><g ${m ? 'transform="translate(170 0) scale(-1 1)"' : ''}><path d="M14 88h100q0 10 14 4l0 0q-4 56-58 56-56 0-56-60z" class="palm"/>${L.map(([f, x, y, hh]) => `<rect x="${x}" y="${y}" width="22" height="${hh}" rx="11" class="fg" data-f="${m ? f.replace('l', 'r') : f}"/>`).join('')}<rect x="112" y="84" width="22" height="58" rx="11" transform="rotate(38 123 113)" class="fg" data-f="th"/></g></svg>`; return `<div class="hands">${h(0)}${h(1)}</div>`; };

export function trainer(root, { typing = {}, onRound, level = 'home', only }) {
  let lv = level, text = '', at = 0, miss = 0, t0 = 0, marks = [], keys = {}, stopped = false;
  const weak = weakKeys(typing.keys);
  root.innerHTML = `<div class="trainer"><div class="seg wrap">${Object.entries(LEVELS).map(([k, [n]]) => `<button data-lv="${k}">${n}</button>`).join('')}${weak.length ? `<button data-lv="weak">My tricky keys</button>` : ''}</div>
    <div class="tt" tabindex="-1"><div class="tt-text" aria-live="off"></div><input id="type-here" class="tt-in" aria-label="Type here" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"><button class="btn tt-go">Tap here and start typing</button></div>
    <p class="tt-tip" role="status"></p>${keyboard()}${hands()}</div>`;
  const inp = $('#type-here', root), out = $('.tt-text', root), tip = $('.tt-tip', root), go = $('.tt-go', root);
  function fresh(l = lv) { lv = l; text = lv === 'weak' ? weak.map(k => drill([k, k, finger(k)[0] === 'l' ? 'f' : 'j'], 2)).join(' ') : LEVELS[lv][1](); text = text.trim(); at = miss = t0 = 0; marks = []; keys = {}; inp.value = ''; $$('[data-lv]', root).forEach(b => b.classList.toggle('on', b.dataset.lv === lv)); draw(); }
  function draw() {
    out.innerHTML = [...text].map((c, i) => `<span class="${i < at ? marks[i] ? 'bad' : 'ok' : i === at ? 'now' : ''}">${c === ' ' ? ' ' : safe(c)}</span>`).join('');
    const c = text[at]; $$('.k,.fg', root).forEach(k => k.classList.remove('hit', 'also')); if (c === undefined) return;
    const f = finger(c), sh = needShift(c), low = { ':': ';', '?': '/' }[c] || c.toLowerCase();
    $(`.k[data-k="${CSS.escape(low)}"]`, root)?.classList.add('hit'); $$(`.fg[data-f="${f}"]`, root).forEach(x => x.classList.add('hit'));
    if (sh) { const s = f[0] === 'l' ? 'R' : 'L'; $(`.k[data-k=shift${s}]`, root).classList.add('also'); $(`.fg[data-f="${s === 'R' ? 'rp' : 'lp'}"]`, root).classList.add('also'); }
    tip.innerHTML = c === ' ' ? 'Press <b>Space</b> with a thumb.' : `Press <b>${safe(c)}</b> with your ${NAME[f]}${sh ? `, while your ${f[0] === 'l' ? 'right' : 'left'} little finger holds Shift` : ''}.`;
    $('.now', out)?.scrollIntoView({ block: 'nearest' });
  }
  function press(c) {
    if (at >= text.length) return; if (!t0) t0 = performance.now(); const want = text[at], k = want.toLowerCase(), s = keys[k] ||= [0, 0];
    if (c === want) { if (!marks[at]) s[0]++; at++; } else { if (!marks[at]) { s[1]++; miss++; } marks[at] = 1; out.classList.remove('shake'); void out.offsetWidth; out.classList.add('shake'); }
    draw(); if (at >= text.length) end();
  }
  function end() {
    const min = (performance.now() - t0) / 6e4, w = Math.max(1, Math.round((text.length / 5) / min)), a = Math.round((text.length - miss) / text.length * 100), was = typing.best || 0;
    onRound({ t: Date.now(), w, a, l: lv }, keys); stopped = false;
    const bad = Object.entries(keys).filter(k => k[1][1]).sort((x, y) => y[1][1] - x[1][1]).slice(0, 4).map(k => k[0] === ' ' ? 'Space' : k[0].toUpperCase());
    out.innerHTML = `<div class="tt-end"><div><strong>${w}</strong><span>words a minute</span></div><div><strong>${a}%</strong><span>accuracy</span></div><p>${a < 90 ? 'Slow down next time. Correct fingers first, speed later.' : w > was && was ? 'That is your fastest round so far.' : 'Steady and accurate. Well done.'}${bad.length ? ` Practise ${bad.join(', ')}.` : ''}</p><button class="btn" data-again>Next round</button></div>`;
    tip.textContent = ''; if (a >= 90) splash($('.tt-end', out)); inp.blur(); go.hidden = true;
  }
  inp.addEventListener('input', () => { for (const c of inp.value) press(c === '’' ? "'" : c); inp.value = ''; });
  inp.addEventListener('focus', () => { go.hidden = true; $('.tt', root).classList.add('on'); }); inp.addEventListener('blur', () => { $('.tt', root).classList.remove('on'); if (at < text.length) go.hidden = false; });
  on(root, 'click', '[data-again]', e => { e.stopPropagation(); fresh(); inp.focus(); }); on(root, 'click', '[data-lv]', (e, b) => { fresh(b.dataset.lv); inp.focus({ preventScroll: true }); }); on(root, 'click', '.tt', e => { if (!e.target.closest('[data-again]') && at < text.length) inp.focus({ preventScroll: true }); });
  fresh(lv); return { stop() { stopped = true; } };
}

/* ---------- Fishing game ---------- */
export function fishing(root, { best = 0, onEnd }) {
  root.innerHTML = `<div class="fish"><canvas aria-label="Fishing game"></canvas><div class="fish-hud"><span>Score <b data-score>0</b></span><span>Best <b data-best>${best}</b></span><span class="lives" aria-label="Lives"></span></div>
    <div class="fish-start"><h2>Catch of the day</h2><p>Fish swim past your boat. Type the word on a fish to catch it. Let five get away and the trip is over.</p><div class="row mid"><button class="btn" data-go="0">Calm sea</button><button class="btn" data-go="1">Choppy</button><button class="btn" data-go="2">Stormy</button></div></div>
    <input id="fish-type" class="fish-in" aria-label="Type the word on a fish" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Type here" disabled></div>`;
  const cv = $('canvas', root), g = cv.getContext('2d'), inp = $('#fish-type', root), startBox = $('.fish-start', root);
  let w = 0, h = 0, run = false, raf = 0, last = 0, fish = [], lock = null, typed = 0, score = 0, lives = 5, next = 0, speed = 0, lines = [], drops = [], clock = 0, caught = 0;
  const css = n => getComputedStyle(root).getPropertyValue(n).trim();
  let C = {}; const colours = () => { C = { sky: css('--g-sky'), sky2: css('--g-sky2'), sea: css('--g-sea'), sea2: css('--g-sea2'), foam: '#fff', fish: [css('--g-f1'), css('--g-f2'), css('--g-f3')] }; };
  const size = () => { const r = cv.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); w = r.width; h = r.height; cv.width = w * d; cv.height = h * d; g.setTransform(d, 0, 0, d, 0, 0); colours(); if (!run) frame(performance.now(), true); };
  const RO = new ResizeObserver(size); RO.observe(cv);
  const top = () => h * .34, boat = () => [Math.max(84, w * .16), top() - 8 + Math.sin(clock * 1.4) * 4];
  function wave(y, amp, len, sp, col) { g.fillStyle = col; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w + 8; x += 8) g.lineTo(x, y + Math.sin(x / len + clock * sp) * amp); g.lineTo(w, h); g.fill(); }
  function drawBoat() {
    const [x, y] = boat(); g.save(); g.translate(x, y); g.rotate(Math.sin(clock * 1.2) * .04);
    g.fillStyle = '#c8362c'; g.beginPath(); g.moveTo(-66, -8); g.quadraticCurveTo(0, 6, 70, -18); g.quadraticCurveTo(56, 26, 24, 26); g.lineTo(-36, 26); g.quadraticCurveTo(-60, 20, -66, -8); g.fill(); g.strokeStyle = '#ffd94a'; g.lineWidth = 5; g.beginPath(); g.moveTo(-60, 4); g.quadraticCurveTo(0, 16, 62, -5); g.stroke();
    g.fillStyle = '#5a3520'; g.beginPath(); g.arc(-6, -46, 11, 0, 7); g.fill(); g.fillStyle = '#ffd94a'; g.beginPath(); g.ellipse(-6, -54, 20, 5, 0, 0, 7); g.fill(); g.beginPath(); g.arc(-6, -56, 10, Math.PI, 0); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.roundRect(-19, -36, 27, 34, 8); g.fill(); g.strokeStyle = '#5a3520'; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.moveTo(4, -28); g.lineTo(26, -34); g.stroke(); g.strokeStyle = '#7a5330'; g.lineWidth = 3; g.beginPath(); g.moveTo(22, -30); g.lineTo(66, -72); g.stroke(); g.restore(); return [x + 66, y - 72];
  }
  function drawFish(f) {
    const len = f.len, y = f.y + Math.sin(clock * 2 + f.p) * 5, hot = f === lock; f.dy = y; g.save(); g.translate(f.x, y);
    const k = Math.sin(clock * 9 + f.p) * 6; g.fillStyle = f.c; g.beginPath(); g.moveTo(len * .42, 0); g.lineTo(len * .66, -17 + k); g.lineTo(len * .6, 0); g.lineTo(len * .66, 17 + k); g.fill(); g.beginPath(); g.ellipse(0, 0, len * .5, 23, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(-8, -20); g.quadraticCurveTo(10, -38, 26, -17); g.fill();
    if (hot) { g.strokeStyle = '#fff'; g.lineWidth = 3; g.beginPath(); g.ellipse(0, 0, len * .5 + 3, 26, 0, 0, 7); g.stroke(); }
    g.fillStyle = '#fff'; g.beginPath(); g.arc(-len * .5 + 15, -6, 5, 0, 7); g.fill(); g.fillStyle = '#0a1420'; g.beginPath(); g.arc(-len * .5 + 14, -6, 2.5, 0, 7); g.fill();
    g.font = '700 19px "JetBrains Mono",monospace'; g.textBaseline = 'middle'; let x = -g.measureText(f.word).width / 2 + 6; [...f.word].forEach((c, i) => { g.fillStyle = hot && i < typed ? 'rgba(255,255,255,.55)' : '#08131f'; g.fillText(c, x, 1); x += g.measureText(c).width; }); g.restore();
  }
  function frame(now, once) {
    const dt = Math.min(.05, (now - last) / 1000 || 0); last = now; clock += dt; if (!w) return;
    const s = g.createLinearGradient(0, 0, 0, top()); s.addColorStop(0, C.sky); s.addColorStop(1, C.sky2); g.fillStyle = s; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.beginPath(); g.arc(w * .82, h * .13, 24, 0, 7); g.fill();
    g.fillStyle = 'rgba(0,30,50,.18)'; g.beginPath(); g.moveTo(w * .4, top()); g.quadraticCurveTo(w * .56, top() - 60, w * .7, top() - 24); g.quadraticCurveTo(w * .84, top() - 74, w, top() - 30); g.lineTo(w, top()); g.fill();
    wave(top() - 6, 6, 60, 1, C.foam); const tip = drawBoat(); wave(top() + 4, 7, 70, 1.3, C.sea); wave(top() + (h - top()) * .45, 9, 110, -.7, C.sea2);
    if (run) {
      next -= dt; if (next <= 0 && fish.length < 7) { const pool = [[W.easy], [W.easy, W.mid], [W.mid, W.hard]][Math.min(2, speed + (caught / 14 | 0))].flat(), word = shuffle(pool).find(q => !fish.some(f => f.word[0].toLowerCase() === q[0].toLowerCase())) || pool[0], len = 62 + word.length * 13, lanes = Math.max(2, ((h - top() - 90) / 58) | 0); const Y = i => top() + 52 + i * 58, free = shuffle([...Array(lanes).keys()]).sort((a, b) => Math.max(0, ...fish.filter(f => f.y === Y(a)).map(f => f.x + f.len)) - Math.max(0, ...fish.filter(f => f.y === Y(b)).map(f => f.x + f.len))), lane = Y(free[0]); fish.push({ word, len, x: w + len, y: lane, v: (26 + speed * 14 + caught * .9) * clamp(w / 800, .55, 1.2), p: Math.random() * 6, c: C.fish[Math.random() * 3 | 0] }); next = Math.max(1.1, 3.1 - speed * .6 - caught * .04); }
      for (const f of [...fish]) { f.x -= f.v * dt; if (f.x < -f.len) { fish.splice(fish.indexOf(f), 1); if (lock === f) { lock = null; typed = 0; } lives--; hud(); if (lives <= 0) return over(); } }
    }
    fish.forEach(drawFish);
    if (lock) { g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 2; g.beginPath(); g.moveTo(...tip); g.quadraticCurveTo((tip[0] + lock.x) / 2, tip[1] + 30, lock.x - lock.len * .5, lock.dy || lock.y); g.stroke(); }
    lines = lines.filter(c => (c.t += dt * 1.7) < 1); lines.forEach(c => { const x = c.x + (boat()[0] - c.x) * c.t, y = c.y + (boat()[1] - c.y) * c.t - Math.sin(c.t * 3.1) * 90; g.save(); g.translate(x, y); g.rotate(c.t * 5); g.scale(1 - c.t * .5, 1 - c.t * .5); g.fillStyle = c.c; g.beginPath(); g.ellipse(0, 0, 40, 18, 0, 0, 7); g.moveTo(34, 0); g.lineTo(58, -14); g.lineTo(58, 14); g.fill(); g.restore(); });
    drops = drops.filter(d => (d.t += dt) < .8); g.fillStyle = '#fff'; drops.forEach(d => { d.x += d.vx * dt; d.vy += 500 * dt; d.y += d.vy * dt; g.beginPath(); g.arc(d.x, d.y, 3.5 * (1 - d.t), 0, 7); g.fill(); });
    if (run && !once) raf = requestAnimationFrame(frame);
  }
  const hud = () => { $('[data-score]', root).textContent = score; $('.lives', root).innerHTML = Array.from({ length: 5 }, (_, i) => `<i class="${i < lives ? '' : 'off'}"></i>`).join(''); };
  function type(c) {
    if (!run) return; const l = c.toLowerCase();
    if (!lock) { lock = fish.filter(f => f.x < w + 10 && f.word[0].toLowerCase() === l).sort((a, b) => a.x - b.x)[0] || null; typed = lock ? 1 : 0; } else if (lock.word[typed].toLowerCase() === l) typed++;
    if (lock && typed >= lock.word.length) { score += lock.word.length * 2; caught++; lines.push({ x: lock.x, y: lock.y, c: lock.c, t: 0 }); for (let i = 0; i < 12; i++) drops.push({ x: lock.x, y: lock.y, vx: (Math.random() - .5) * 260, vy: -Math.random() * 260, t: 0 }); fish.splice(fish.indexOf(lock), 1); lock = null; typed = 0; hud(); }
  }
  function begin(s) { speed = s; fish = []; lines = []; drops = []; lock = null; typed = score = caught = 0; lives = 5; next = .2; run = true; startBox.hidden = true; inp.disabled = false; inp.focus({ preventScroll: true }); hud(); colours(); last = performance.now(); raf = requestAnimationFrame(frame); }
  function over() { run = false; inp.disabled = true; inp.blur(); const rec = score > best; if (rec) best = score; $('[data-best]', root).textContent = best; $('h2', startBox).textContent = rec ? 'New best catch' : 'Back to shore'; $('p', startBox).textContent = `You caught ${caught} fish and scored ${score}.`; startBox.hidden = false; onEnd(score); }
  inp.addEventListener('input', () => { for (const c of inp.value) type(c); inp.value = ''; }); inp.addEventListener('keydown', e => { if (e.key === 'Escape') { lock = null; typed = 0; } if (e.key === 'Backspace' && lock) { typed = 0; lock = null; } });
  on(root, 'click', '[data-go]', (e, b) => begin(+b.dataset.go)); cv.addEventListener('pointerdown', e => { if (run) { e.preventDefault(); inp.focus({ preventScroll: true }); } });
  const vis = () => { if (document.hidden && run) { cancelAnimationFrame(raf); } else if (run) { last = performance.now(); raf = requestAnimationFrame(frame); } }; document.addEventListener('visibilitychange', vis); hud();
  return { stop() { run = false; cancelAnimationFrame(raf); RO.disconnect(); document.removeEventListener('visibilitychange', vis); }, words: () => fish.map(f => f.word) };
}
