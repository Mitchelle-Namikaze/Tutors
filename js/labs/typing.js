// Typing trainer (finger guide, live keyboard, weak-key practice) and the fishing game.
import { codeLines, raceTexts, typingSteps, wordBank } from '../content/typing-course.js';
import { $, $$, on, safe, icon, shuffle, clamp, splash } from '../core.js';
const F = { lp: 'qaz1', lr: 'wsx2', lm: 'edc3', li: 'rfvtgb45', ri: 'yhnujm67', rm: 'ik,8', rr: 'ol.9', rp: "p;/0-'?:=[]" };
const LOW = { ':': ';', '?': '/', '<': ',', '>': '.', '"': "'", '{': '[', '}': ']', '+': '=', '_': '-', '!': '1', '(': '9', ')': '0', '*': '8' }; // the key under a Shift symbol
const NAME = { lp: 'left little finger', lr: 'left ring finger', lm: 'left middle finger', li: 'left index finger', ri: 'right index finger', rm: 'right middle finger', rr: 'right ring finger', rp: 'right little finger', th: 'thumb' };
const finger = c => (c = LOW[c] || c, c) === ' ' ? 'th' : Object.keys(F).find(k => F[k].includes(c.toLowerCase())) || 'rp';
const needShift = c => /[A-Z]/.test(c) || c in LOW;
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
  caps: ['Capitals', () => pick(['Kenema', 'Bo', 'Makeni', 'Freetown', 'Kono', 'Isata', 'Mohamed', 'Fatu', 'Lungi', 'Bonthe'], 9).join(' ')], lines: ['Sentences', () => pick(LINES, 2).join(' ')], code: ['Code', () => pick(codeLines, 4).join(' ')],
};
// Text for one step of the course: new keys first, then real words made only of known letters.
export function stepText(step) {
  const i = typingSteps.indexOf(step), known = typingSteps.slice(0, i + 1).map(s => s.keys).join('').toLowerCase(), old = typingSteps.slice(0, i).map(s => s.keys).join('');
  if (step.id === 't12') return pick(['Freetown', 'Bo', 'Kenema', 'Makeni', 'Monday', 'Friday', 'April', 'Isata', 'Musa', 'Lumley', 'Kono', 'Aberdeen'], 8).join(' ');
  const can = wordBank.filter(w => [...w].every(c => known.includes(c)) && [...w].some(c => step.keys.includes(c))), k = step.keys;
  return [drill(k, 3), old ? drill(k + k + old, 3) : drill(k, 4), can.length > 2 ? pick(can, 6).join(' ') : drill(k + k + (old || ''), 4)].join(' ').replace(/ ([,.])/g, '$1');
}
export const stars = (r, step) => r.a >= 97 && r.w >= 10 ? 3 : r.a >= 93 ? 2 : r.a >= 85 ? 1 : 0;
export function weakKeys(keys = {}) { return Object.entries(keys).filter(([, [h, m]]) => h + m >= 5 && m / (h + m) >= .12).sort((a, b) => b[1][1] / (b[1][0] + b[1][1]) - a[1][1] / (a[1][0] + a[1][1])).slice(0, 6).map(e => e[0]); }
const ROWS = ['qwertyuiop', "asdfghjkl;", 'zxcvbnm,./'], CODE = ['qwertyuiop[]', "asdfghjkl;'", 'zxcvbnm,./'];
const keyboard = code => `<div class="kb ${code ? 'code' : ''}" aria-hidden="true">${code ? `<div class="kr nr">${[...'1234567890-='].map(c => `<span class="k f-${finger(c)}" data-k="${c}">${c}</span>`).join('')}</div>` : ''}${(code ? CODE : ROWS).map((r, i) => `<div class="kr r${i}">${i === 2 ? '<span class="k w f-lp" data-k="shiftL">Shift</span>' : ''}${[...r].map(c => `<span class="k f-${finger(c)}" data-k="${safe(c)}">${safe(c.toUpperCase())}${c === 'f' || c === 'j' ? '<u></u>' : ''}</span>`).join('')}${i === 2 ? '<span class="k w f-rp" data-k="shiftR">Shift</span>' : ''}</div>`).join('')}<div class="kr"><span class="k space f-th" data-k=" ">Space</span></div></div>`;
const hands = () => { const L = [['lp', 14, 46, 50], ['lr', 40, 22, 74], ['lm', 66, 10, 86], ['li', 92, 24, 72]], h = (m, side) => `<svg viewBox="0 0 170 150" class="hand" aria-hidden="true"><g ${m ? 'transform="translate(170 0) scale(-1 1)"' : ''}><path d="M14 88h100q0 10 14 4l0 0q-4 56-58 56-56 0-56-60z" class="palm"/>${L.map(([f, x, y, hh]) => `<rect x="${x}" y="${y}" width="22" height="${hh}" rx="11" class="fg" data-f="${m ? f.replace('l', 'r') : f}"/>`).join('')}<rect x="112" y="84" width="22" height="58" rx="11" transform="rotate(38 123 113)" class="fg" data-f="th"/></g></svg>`; return `<div class="hands">${h(0)}${h(1)}</div>`; };

export function trainer(root, { typing = {}, onRound, level = 'home', levels = ['home', 'top', 'bottom', 'words', 'caps', 'lines'], fixed, seconds = 0, end: after }) {
  let lv = level, text = '', at = 0, miss = 0, t0 = 0, marks = [], keys = {}, stopped = false, clock = 0;
  const weak = weakKeys(typing.keys);
  root.innerHTML = `<div class="trainer">${fixed ? '' : `<div class="seg wrap">${levels.map(k => `<button data-lv="${k}">${LEVELS[k][0]}</button>`).join('')}${weak.length ? `<button data-lv="weak">My tricky keys</button>` : ''}</div>`}
    <div class="live"><span><b data-w>0</b> words a minute</span><span><b data-a>100</b>% correct</span>${seconds ? `<span class="left"><b data-s>${seconds}</b> seconds left</span>` : '<span class="bar"><i data-p style="width:0"></i></span>'}</div>
    <div class="tt" tabindex="-1"><div class="tt-text" aria-live="off"></div><input id="type-here" class="tt-in" aria-label="Type here" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"><button class="btn tt-go">Tap here and start typing</button></div>
    <p class="tt-tip" role="status"></p><div class="kb-host"></div>${hands()}</div>`;
  const inp = $('#type-here', root), out = $('.tt-text', root), tip = $('.tt-tip', root), go = $('.tt-go', root);
  function fresh(l = lv) { lv = l; clearInterval(clock); $('.kb-host', root).innerHTML = keyboard(lv === 'code'); text = fixed ? fixed() : lv === 'weak' ? weak.map(k => drill([k, k, finger(k)[0] === 'l' ? 'f' : 'j'], 2)).join(' ') : LEVELS[lv][1](); text = text.trim(); at = miss = t0 = 0; marks = []; keys = {}; inp.value = ''; if (seconds) $('[data-s]', root).textContent = seconds; $('[data-w]', root).textContent = 0; $('[data-a]', root).textContent = 100; $$('[data-lv]', root).forEach(b => b.classList.toggle('on', b.dataset.lv === lv)); draw(); }
  function draw() {
    out.innerHTML = [...text].map((c, i) => `<span class="${i < at ? marks[i] ? 'bad' : 'ok' : i === at ? 'now' : ''}">${c === ' ' ? ' ' : safe(c)}</span>`).join('');
    const c = text[at]; $$('.k,.fg', root).forEach(k => k.classList.remove('hit', 'also')); if (c === undefined) return;
    const f = finger(c), sh = needShift(c), low = LOW[c] || c.toLowerCase();
    const p = $('[data-p]', root); if (p) p.style.width = at / text.length * 100 + '%'; if (at > 4) $('[data-w]', root).textContent = Math.round(at / 5 / ((performance.now() - t0) / 6e4)); if (at) $('[data-a]', root).textContent = Math.max(0, Math.round((at - miss) / at * 100));
    $(`.k[data-k="${CSS.escape(low)}"]`, root)?.classList.add('hit'); $$(`.fg[data-f="${f}"]`, root).forEach(x => x.classList.add('hit'));
    if (sh) { const s = f[0] === 'l' ? 'R' : 'L'; $(`.k[data-k=shift${s}]`, root).classList.add('also'); $(`.fg[data-f="${s === 'R' ? 'rp' : 'lp'}"]`, root).classList.add('also'); }
    tip.innerHTML = c === ' ' ? 'Press <b>Space</b> with a thumb.' : `Press <b>${safe(c)}</b> with your ${NAME[f]}${sh ? `, while your ${f[0] === 'l' ? 'right' : 'left'} little finger holds Shift` : ''}.`;
    $('.now', out)?.scrollIntoView({ block: 'nearest' });
  }
  function press(c) {
    if (at >= text.length) return; if (!t0) { t0 = performance.now(); if (seconds) clock = setInterval(() => { const s = Math.ceil(seconds - (performance.now() - t0) / 1000), e = $('[data-s]', root); if (!e || stopped) return clearInterval(clock); e.textContent = Math.max(0, s); if (s <= 0) end(); }, 200); } const want = text[at], k = want.toLowerCase(), s = keys[k] ||= [0, 0];
    if (c === want) { if (!marks[at]) s[0]++; at++; } else { if (!marks[at]) { s[1]++; miss++; } marks[at] = 1; out.classList.remove('shake'); void out.offsetWidth; out.classList.add('shake'); }
    draw(); if (at >= text.length) end();
  }
  function end() {
    clearInterval(clock); const typed = Math.max(1, at), min = (performance.now() - t0) / 6e4, w = Math.max(1, Math.round((typed / 5) / min)), a = Math.max(0, Math.round((typed - miss) / typed * 100)), was = typing.best || 0;
    onRound({ t: Date.now(), w, a, l: lv }, keys); stopped = false;
    const bad = Object.entries(keys).filter(k => k[1][1]).sort((x, y) => y[1][1] - x[1][1]).slice(0, 4).map(k => k[0] === ' ' ? 'Space' : k[0].toUpperCase());
    out.innerHTML = `<div class="tt-end"><div><strong>${w}</strong><span>words a minute</span></div><div><strong>${a}%</strong><span>accuracy</span></div><p>${a < 90 ? 'Slow down next time. Correct fingers first, speed later.' : w > was && was ? 'That is your fastest round so far.' : 'Steady and accurate. Well done.'}${bad.length ? ` Practise ${bad.join(', ')}.` : ''}</p>${after ? after({ w, a, l: lv }) : ''}<button class="btn ${after ? 'quiet' : ''}" data-again>${after ? 'Do it again' : seconds ? 'Try again' : 'Next round'}</button></div>`; at = text.length;
    tip.textContent = ''; if (a >= 90) splash($('.tt-end', out)); inp.blur(); go.hidden = true;
  }
  inp.addEventListener('input', () => { for (const c of inp.value) press(c === '’' ? "'" : c); inp.value = ''; });
  inp.addEventListener('focus', () => { go.hidden = true; $('.tt', root).classList.add('on'); }); inp.addEventListener('blur', () => { $('.tt', root).classList.remove('on'); if (at < text.length) go.hidden = false; });
  on(root, 'click', '[data-again]', e => { e.stopPropagation(); fresh(); inp.focus(); }); on(root, 'click', '[data-lv]', (e, b) => { fresh(b.dataset.lv); inp.focus({ preventScroll: true }); }); on(root, 'click', '.tt', e => { if (!e.target.closest('[data-again]') && at < text.length) inp.focus({ preventScroll: true }); });
  fresh(lv); return { stop() { stopped = true; clearInterval(clock); } };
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

/* ---------- One-minute test text ---------- */
export const minuteText = () => shuffle([...LINES, ...raceTexts.medium]).join(' ');

/* ---------- Poda-poda race ---------- */
const van = (c, c2, name) => `<svg viewBox="0 0 170 92"><path d="M10 70V28Q10 12 28 12h96q16 0 24 18l8 16q6 3 6 12v12z" fill="${c}"/><path d="M10 50h150v9H10z" fill="${c2}"/><path d="M20 21h24v23H20zM49 21h24v23H49zM78 21h24v23H78zM107 21h15q8 0 13 11l5 12h-33z" fill="#dff4ff"/><path d="M34 12V5h74v7" stroke="#5b4030" stroke-width="3" fill="none"/><path d="M40 3h22v9H40zM66 0h26v12H66z" fill="#b5793f"/><circle cx="42" cy="72" r="15" fill="#1c2430"/><circle cx="42" cy="72" r="6" fill="#cfd8e2"/><circle cx="130" cy="72" r="15" fill="#1c2430"/><circle cx="130" cy="72" r="6" fill="#cfd8e2"/><path d="M157 50h6v8h-6z" fill="#ffd94a"/>${name ? `<text x="70" y="57.500" font-size="9" font-weight="800" font-family="Gabarito,sans-serif" text-anchor="middle" fill="#3a1200">${name}</text>` : ''}</svg>`;
const keke = `<svg viewBox="0 0 170 92"><path d="M26 70V26q0-14 16-14h52q14 0 22 20l14 22v16z" fill="#1f9d63"/><path d="M42 22h30v26H42zM78 22h16q8 0 14 14l5 12H78z" fill="#dff4ff"/><path d="M26 54h102v7H26z" fill="#ffd94a"/><circle cx="48" cy="74" r="13" fill="#1c2430"/><circle cx="48" cy="74" r="5" fill="#cfd8e2"/><circle cx="118" cy="74" r="13" fill="#1c2430"/><circle cx="118" cy="74" r="5" fill="#cfd8e2"/></svg>`;
const strip = `<svg class="town" viewBox="0 0 1600 200" preserveAspectRatio="none" aria-hidden="true"><path d="M0 120Q200 10 400 100T800 90T1200 60T1600 120V200H0z" fill="var(--w3)"/></svg>`;
const house = (x, c, r) => `<g transform="translate(${x} 0)"><path d="M0 62h84v70H0z" fill="${c}"/><path d="M-9 64 42 26l51 38z" fill="${r}"/><path d="M34 92h18v40H34z" fill="#6b3f22"/><path d="M10 78h16v16H10zM60 78h16v16H60z" fill="#dff4ff"/></g>`, palm = x => `<g transform="translate(${x} 0)"><path d="M0 132q4-54 14-92" stroke="#8a5a2b" stroke-width="8" fill="none"/><path d="M14 40q-36-16-54 10 28-10 54-10zM14 40q32-22 58 2-30-8-58-2zM14 40Q2 6-26 6q22 12 40 34zM14 40Q30 8 56 14 32 20 14 40z" fill="#1f8a55"/></g>`;
const town = [0, 1].map(k => `<svg viewBox="0 0 1200 132" aria-hidden="true">${house(40, '#ffd98a', '#c8362c')}${palm(176)}${house(236, '#a9dcf5', '#7a4a24')}${house(352, '#ffb3a0', '#2f6d8c')}${palm(500)}${palm(556)}${house(630, '#c9ecc3', '#c8362c')}${house(770, '#fff', '#1f7a8c')}${palm(912)}${house(972, '#ffc2dc', '#7a4a24')}${palm(1130)}</svg>`).join('');
export function race(root, { typing = {}, onEnd }) {
  const pace = Math.min(90, Math.max(8, typing.best || 10)); let raf = 0, run = false, text = '', at = 0, miss = 0, bad = false, t0 = 0, rivals = [], lvl = 'easy', last = 0, sx = 0, wrongs = {};
  root.innerHTML = `<div class="race"><div class="road"><div class="hills">${strip}</div><div class="houses">${town}</div><div class="lanes"><i class="line"></i>${['', '', ''].map((_, i) => `<div class="lane"><span class="ride" data-r="${i}">${[van('#e23b2e', '#ffd94a', 'GOD IS ABLE'), keke, van('#2f6fd0', '#fff', '')][i]}<em></em></span></div>`).join('')}<b class="goal"></b></div><div class="race-msg"></div></div>
    <div class="race-text" tabindex="-1"><div class="rt"></div><input id="race-type" aria-label="Type the sentence" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"><p class="mut rt-tip"></p></div></div>`;
  const inp = $('#race-type', root), rt = $('.rt', root), msg = $('.race-msg', root), rides = $$('.ride', root), houses = $('.houses', root), hills = $('.hills', root);
  const menu = (h, p) => { msg.hidden = false; msg.innerHTML = `<div class="fish-start"><h2>${h}</h2><p>${p}</p><div class="row mid"><button class="btn" data-race="easy">Short trip</button><button class="btn" data-race="medium">City traffic</button><button class="btn" data-race="hard">Long road</button></div></div>`; };
  const draw = () => { rt.innerHTML = [...text].map((c, i) => `<span class="${i < at ? 'ok' : i === at ? bad ? 'now bad' : 'now' : ''}">${safe(c)}</span>`).join(''); };
  const place = () => { const me = at / text.length; [me, ...rivals.map(r => r.x)].forEach((x, i) => { rides[i].style.left = 2 + Math.min(1, x) * 80 + '%'; }); };
  function frame(now) {
    if (!run) return; const dt = Math.min(.1, (now - last) / 1000); last = now; const min = (now - t0) / 6e4, wpm = at / 5 / Math.max(.02, min);
    rivals.forEach(r => { r.v += (r.w * (0.82 + .36 * Math.sin(now / r.p)) - r.v) * dt; r.x += r.v * 5 / text.length / 60 * dt; if (r.x >= 1 && !r.done) r.done = now; });
    sx -= (30 + wpm * 5) * dt; houses.style.transform = `translateX(${sx % 1200}px)`; hills.style.transform = `translateX(${sx * .12 % 400}px)`; rides[0].querySelector('em').textContent = Math.round(wpm); place(); if (rivals.every(r => r.done) && at < text.length) return finish(now); raf = requestAnimationFrame(frame);
  }
  async function begin(l) {
    lvl = l; text = shuffle(raceTexts[l])[0]; at = miss = 0; bad = false; wrongs = {}; draw(); const f = { easy: .78, medium: .95, hard: 1.1 }[l]; rivals = [{ x: 0, v: 0, w: pace * f, p: 1900 }, { x: 0, v: 0, w: pace * f * .88, p: 1400 }]; $$('.ride em', root).forEach(e => { e.textContent = ''; }); place(); $('.rt-tip', root).textContent = 'Wrong letter? Just press the right one.';
    inp.value = ''; inp.focus({ preventScroll: true }); for (const n of ['3', '2', '1']) { msg.innerHTML = `<strong>${n}</strong>`; await new Promise(r => setTimeout(r, 650)); if (!root.isConnected) return; } msg.hidden = true; inp.value = ''; run = true; t0 = last = performance.now(); raf = requestAnimationFrame(frame);
  }
  function finish(now) {
    run = false; cancelAnimationFrame(raf); inp.blur(); const w = Math.round(at / 5 / ((now - t0) / 6e4)), a = Math.round((at - miss) / Math.max(1, at) * 100), pos = 1 + rivals.filter(r => r.done && (at < text.length || r.done < now)).length; if (at >= text.length) { rides[0].style.left = '82%'; }
    onEnd({ pos, w, a, lvl, done: at >= text.length }, wrongs); menu(pos === 1 ? 'You arrived first' : pos === 2 ? 'Second place' : 'The others got there first', `${w} words a minute, ${a}% correct.${pos === 1 ? ' The others get faster as you do.' : ' Correct fingers first. Every mistake costs more time than typing slowly.'}`); if (pos === 1) splash($('h2', msg), 34);
  }
  inp.addEventListener('input', () => { for (let c of inp.value) { if (!run) break; if (c === '’') c = "'"; const k = text[at].toLowerCase(), s = wrongs[k] ||= [0, 0]; if (c === text[at]) { if (!bad) s[0]++; at++; bad = false; } else if (!bad) { bad = true; miss++; s[1]++; } if (at >= text.length) { inp.value = ''; draw(); return finish(performance.now()); } } inp.value = ''; draw(); });
  on(root, 'click', '[data-race]', (e, b) => begin(b.dataset.race)); $('.race-text', root).addEventListener('click', () => { if (run) inp.focus({ preventScroll: true }); });
  menu('Poda-poda race', 'Type the sentence to drive your red poda-poda. The keke and the blue van drive at about your own best speed.'); return { stop() { run = false; cancelAnimationFrame(raf); }, text: () => text };
}
