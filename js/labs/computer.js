// Lesson 1: name the parts, train the mouse, sort hardware and software.
import { $, $$, on, shuffle, icon, safe } from '../core.js';
const PARTS = [['monitor', 'the monitor', 'It shows pictures and words.'], ['keyboard', 'the keyboard', 'It lets you type.'], ['mouse', 'the mouse', 'It lets you point and click.'], ['tower', 'the system unit', 'The main electronic parts are inside.'], ['speaker', 'the speaker', 'It plays sound.'], ['printer', 'the printer', 'It puts your work on paper.']];
const THINGS = [['Keyboard', 'h'], ['Microsoft Word', 's'], ['Monitor', 'h'], ['A web browser', 's'], ['Mouse', 'h'], ['Windows', 's'], ['Printer', 'h'], ['A game', 's']];
const MOVES = [['click', 'Click once', 'Press the left button one time.'], ['dbl', 'Double-click', 'Press the left button twice, quickly.'], ['ctx', 'Right-click', 'Press the right button. On a phone, hold your finger down.'], ['scroll', 'Scroll to the bottom', 'Turn the wheel, or swipe up.']];
const scene = `<svg viewBox="0 0 640 330" class="scene" role="group" aria-label="A desk with a computer"><rect width="640" height="330" class="wall"/><path d="M0 262h640v68H0z" class="desk"/>
<g data-part="tower" tabindex="0" role="button" aria-label="Part A"><rect x="70" y="112" width="84" height="152" rx="8" fill="#39475a"/><rect x="82" y="126" width="60" height="10" rx="3" fill="#1f2935"/><rect x="82" y="144" width="60" height="10" rx="3" fill="#1f2935"/><circle cx="112" cy="184" r="9" fill="#29c2ff"/><path d="M86 226h52M86 236h52M86 246h52" stroke="#1f2935" stroke-width="4"/></g>
<g data-part="monitor" tabindex="0" role="button" aria-label="Part B"><rect x="190" y="50" width="236" height="152" rx="10" fill="#1f2935"/><rect x="202" y="62" width="212" height="122" fill="#6fd0ff"/><path d="M202 150q40-34 84-8t74-14 54 6v50H202z" fill="#1277c9"/><circle cx="372" cy="92" r="13" fill="#fff"/><path d="M290 202h36v36h-36z" fill="#39475a"/><rect x="258" y="236" width="100" height="12" rx="5" fill="#39475a"/></g>
<g data-part="speaker" tabindex="0" role="button" aria-label="Part C"><rect x="440" y="162" width="46" height="90" rx="6" fill="#39475a"/><circle cx="463" cy="222" r="16" fill="#1f2935"/><circle cx="463" cy="222" r="6" fill="#7d90a6"/><circle cx="463" cy="185" r="8" fill="#1f2935"/></g>
<g data-part="printer" tabindex="0" role="button" aria-label="Part D"><path d="M530 148h64v38h-64z" fill="#fff" stroke="#a9b8c8" stroke-width="2"/><rect x="508" y="182" width="108" height="62" rx="8" fill="#8fa1b5"/><rect x="522" y="222" width="80" height="34" fill="#fff"/><path d="M532 234h54M532 243h38" stroke="#5d7088" stroke-width="3"/><circle cx="600" cy="196" r="4" fill="#3ddc84"/></g>
<g data-part="keyboard" tabindex="0" role="button" aria-label="Part E"><path d="M192 272h222l14 38H178z" fill="#e8eef4" stroke="#93a5b8" stroke-width="2"/><path d="M200 281h206M196 290h214M192 299h222" stroke="#5d7088" stroke-width="5" stroke-dasharray="11 5"/></g>
<g data-part="mouse" tabindex="0" role="button" aria-label="Part F"><rect x="448" y="268" width="34" height="48" rx="17" fill="#e8eef4" stroke="#93a5b8" stroke-width="2"/><path d="M465 270v18" stroke="#5d7088" stroke-width="4"/></g></svg>`;
export function computerLab(root, { onState }) {
  const S = { parts: 0, moves: new Set(), sorted: 0 }; let stage = 0, order = shuffle(PARTS), things = shuffle(THINGS), n = 0;
  root.innerHTML = `<div class="pcparts"><div class="seg">${['Parts', 'Mouse', 'Sorting'].map((t, i) => `<button data-s="${i}">${t}</button>`).join('')}</div><div class="stage"></div></div>`;
  const st = $('.stage', root);
  function draw() {
    $$('[data-s]', root).forEach((b, i) => b.classList.toggle('on', i === stage));
    if (stage === 0) { n = 0; S.parts = 0; order = shuffle(PARTS); st.innerHTML = `<p class="ask"></p>${scene}`; ask(); }
    if (stage === 1) { st.innerHTML = `<p class="ask">Do each mouse move in its own box.</p><div class="moves">${MOVES.map(([k, t, h]) => `<div class="mv ${S.moves.has(k) ? 'ok' : ''}" data-mv="${k}" ${k === 'scroll' ? 'tabindex="0"' : ''}><b>${t}</b><span>${h}</span>${k === 'scroll' ? '<div class="tall"></div><em>You reached the bottom</em>' : ''}</div>`).join('')}</div>`; $('[data-mv=scroll]', st).addEventListener('scroll', e => { const t = e.target; if (t.scrollTop + t.clientHeight > t.scrollHeight - 12) move('scroll'); }); }
    if (stage === 2) { things = shuffle(THINGS); n = 0; S.sorted = 0; st.innerHTML = '<p class="ask">Can you touch it?</p><div class="sorter"></div>'; sort(); }
  }
  const ask = (extra = '') => { $('.ask', st).innerHTML = n < order.length ? `${extra} Click <b>${order[n][1]}</b>.` : `${extra} You found all six. Now try the Mouse tab.`; };
  const sort = (msg = '') => { $('.sorter', st).innerHTML = n < 8 ? `<div class="thing">${safe(things[n][0])}</div><div class="row mid"><button class="btn" data-k="h">Hardware</button><button class="btn" data-k="s">Software</button></div><p>${msg || `${n} of 8 sorted`}</p>` : `<div class="thing">All eight sorted</div><p>Hardware is what you can touch. Software is the programs.</p>`; };
  const move = k => { if (S.moves.has(k)) return; S.moves.add(k); $(`[data-mv=${k}]`, st)?.classList.add('ok'); onState?.(S); };
  on(root, 'click', '[data-s]', (e, b) => { stage = +b.dataset.s; draw(); });
  const hit = g => { if (n >= order.length) return; const ok = g.dataset.part === order[n][0]; if (ok) { g.classList.add('found'); const why = order[n][2]; n++; S.parts = n; ask(`<span class="yes">Yes. ${why}</span>`); onState?.(S); } else { const p = PARTS.find(p => p[0] === g.dataset.part); ask(`<span class="no">That is ${p[1]}.</span>`); } };
  on(root, 'click', '[data-part]', (e, g) => hit(g)); on(root, 'keydown', '[data-part]', (e, g) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); hit(g); } });
  on(root, 'click', '[data-mv=click]', () => move('click')); on(root, 'contextmenu', '[data-mv]', (e, m) => { e.preventDefault(); if (m.dataset.mv === 'ctx') move('ctx'); });
  let t = 0; on(root, 'click', '[data-mv=dbl]', () => { const now = Date.now(); if (now - t < 500) move('dbl'); t = now; });
  let hold; on(root, 'pointerdown', '[data-mv=ctx]', e => { if (e.pointerType === 'touch') hold = setTimeout(() => move('ctx'), 550); }); root.addEventListener('pointerup', () => clearTimeout(hold));
  on(root, 'click', '[data-k]', (e, b) => { const [name, k] = things[n], ok = b.dataset.k === k; if (ok) { n++; S.sorted = n; onState?.(S); sort(`Yes, ${name} is ${k === 'h' ? 'hardware' : 'software'}.`); } else sort(`Not quite. ${k === 'h' ? 'You can touch it.' : 'You cannot touch it. It is a program.'}`); });
  draw(); return { stop() {}, state: S };
}
