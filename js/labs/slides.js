// Practice presentation tool: slides, themes, pictures, reordering, transitions and a full-screen show.
import { $, $$, on, icon, safe, clamp } from '../core.js';
const pic = (bg, s) => `<svg viewBox="0 0 200 150" role="img"><rect width="200" height="150" rx="8" fill="${bg}"/>${s}</svg>`;
export const PICS = {
  net: ['Mosquito net', pic('#dff1ff', '<path d="M100 14 34 62v66h132V62z" fill="#fff" stroke="#5aa9d8" stroke-width="3"/><path d="M34 80h132M34 98h132M56 46v82M78 30v98M122 30v98M144 46v82" stroke="#a8d5ee" stroke-width="2"/><rect x="52" y="102" width="96" height="18" rx="5" fill="#e0567f"/><circle cx="68" cy="98" r="10" fill="#6b3f22"/><path d="M80 92h62q8 0 8 10H80z" fill="#ff8fb0"/>')],
  school: ['School', pic('#ffeec2', '<path d="M30 70h140v58H30z" fill="#fff"/><path d="M20 72 100 30l80 42z" fill="#d8432f"/><path d="M88 94h24v34H88z" fill="#7a4a24"/><path d="M44 84h26v20H44zM130 84h26v20h-26z" fill="#58b4e5"/><path d="M100 30V10h26l-7 7 7 7h-26" fill="#1f9d55"/>')],
  ball: ['Football', pic('#c9f0d2', '<path d="M0 100h200v50H0z" fill="#4db36a"/><circle cx="100" cy="82" r="38" fill="#fff" stroke="#1c2430" stroke-width="3"/><path d="m100 62 18 13-7 21H89l-7-21zM100 62V45M118 75l17-6M111 96l11 15M89 96l-11 15M82 75l-17-6" fill="#1c2430" stroke="#1c2430" stroke-width="3"/>')],
  books: ['Books', pic('#e8e1ff', '<rect x="40" y="96" width="120" height="22" rx="3" fill="#2f6fed"/><rect x="50" y="72" width="104" height="22" rx="3" fill="#e23b6d"/><rect x="44" y="48" width="112" height="22" rx="3" fill="#f0b429"/><path d="M54 54h40M60 78h40M50 102h40" stroke="#fff" stroke-width="4"/>')],
  laptop: ['Computer', pic('#d8f3f2', '<rect x="50" y="34" width="100" height="66" rx="6" fill="#22303f"/><rect x="57" y="41" width="86" height="52" fill="#4cc3f0"/><path d="M34 104h132l10 14H24z" fill="#8a9bad"/><path d="m82 56-12 11 12 11M118 56l12 11-12 11M106 52 94 82" stroke="#fff" stroke-width="5" fill="none"/>')],
  sea: ['The sea', pic('#a8e0ff', '<circle cx="152" cy="36" r="16" fill="#ffd94a"/><path d="M0 84h200v66H0z" fill="#1788cc"/><path d="M50 84h84l-14 18H64z" fill="#c8432f"/><path d="M92 82V34l34 44z" fill="#fff"/><path d="M0 114q16-10 33 0t33 0 33 0 34 0 33 0 34 0" stroke="#fff" stroke-width="4" fill="none"/>')],
};
const THEMES = { plain: 'Plain', ocean: 'Ocean', sun: 'Mango', leaf: 'Leaf', berry: 'Berry' };
export function slidesLab(root, { start, saved, onState, onSave }) {
  const S = { theme: 'plain', trans: 'none', slides: [{ title: '', body: '' }], ...structuredClone(start || {}), ...structuredClone(saved || {}) }; S.used = new Set(saved?.used || []);
  let i = 0, drag = -1, timer;
  root.innerHTML = `<div class="slides"><div class="tools"><button data-a="new">${icon('plus', 18)} New slide</button><button data-a="del">Delete slide</button><span class="menu"><button data-a="pic">Picture</button><span class="pop pics" hidden>${Object.entries(PICS).map(([k, [n, s]]) => `<button data-pic="${k}">${s}<span>${n}</span></button>`).join('')}<button data-pic="">No picture</button></span></span>
    <span class="themes" role="group" aria-label="Theme">${Object.entries(THEMES).map(([k, n]) => `<button data-theme-pick="${k}" class="th-${k}" title="${n} theme" aria-label="${n} theme"></button>`).join('')}</span>
    <label class="sel">Transition <select id="sl-trans"><option value="none">None</option><option value="fade">Fade</option><option value="push">Push</option></select></label><button data-a="show" class="go">${icon('play', 18)} Present</button></div>
    <div class="sl-body"><ol class="sl-list"></ol><div class="sl-main"><div class="slide edit"><textarea id="sl-title" class="st" rows="1" placeholder="Click to add a title" aria-label="Slide title"></textarea><textarea id="sl-text" class="sb" placeholder="" aria-label="Slide text"></textarea><div class="sp"></div></div><textarea id="sl-notes" class="notes" rows="2" placeholder="Notes for the speaker. The audience does not see these." aria-label="Speaker notes"></textarea></div></div></div>`;
  const T = $('#sl-title', root), B = $('#sl-text', root), N = $('#sl-notes', root), list = $('.sl-list', root), main = $('.slide.edit', root);
  const view = (s, n) => `<div class="slide th-${S.theme} ${n === 0 ? 'first' : ''} ${s.pic ? 'has' : ''}"><div class="st">${safe(s.title) || '&nbsp;'}</div><div class="sb">${n === 0 ? safe(s.body) : s.body.split('\n').filter(x => x.trim()).map(x => `<p>${safe(x)}</p>`).join('')}</div><div class="sp">${s.pic ? PICS[s.pic][1] : ''}</div></div>`;
  const save = () => { clearTimeout(timer); timer = setTimeout(() => { onSave?.({ theme: S.theme, trans: S.trans, slides: S.slides, used: [...S.used] }); onState?.(S); }, 200); };
  const side = () => { list.innerHTML = S.slides.map((s, n) => `<li draggable="true" data-n="${n}" class="${n === i ? 'on' : ''}"><button class="th" data-n="${n}" aria-label="Slide ${n + 1}">${view(s, n)}</button><span class="mv"><b>${n + 1}</b><button data-mv="-1" data-n="${n}" aria-label="Move slide up" ${n ? '' : 'disabled'}>${icon('left', 16)}</button><button data-mv="1" data-n="${n}" aria-label="Move slide down" ${n < S.slides.length - 1 ? '' : 'disabled'}>${icon('right', 16)}</button></span></li>`).join(''); };
  const fit = () => { T.style.height = 'auto'; T.style.height = T.scrollHeight + 'px'; };
  const draw = () => { const s = S.slides[i]; main.className = `slide edit th-${S.theme} ${i === 0 ? 'first' : ''} ${s.pic ? 'has' : ''}`; T.value = s.title; B.value = s.body; N.value = s.notes || ''; B.placeholder = i === 0 ? 'Click to add your name' : 'Click to add points. Press Enter for a new point.'; $('.sp', main).innerHTML = s.pic ? PICS[s.pic][1] : ''; $('#sl-trans', root).value = S.trans; $$('[data-theme-pick]', root).forEach(b => b.classList.toggle('on', b.dataset.themePick === S.theme)); side(); fit(); save(); };
  T.addEventListener('input', () => { S.slides[i].title = T.value.replace(/\n/g, ' '); fit(); side(); save(); }); B.addEventListener('input', () => { S.slides[i].body = B.value; side(); save(); }); N.addEventListener('input', () => { S.slides[i].notes = N.value; save(); });
  const move = (a, b) => { if (a === b || b < 0 || b >= S.slides.length) return; S.slides.splice(b, 0, ...S.slides.splice(a, 1)); i = b; S.used.add('move'); draw(); };
  on(root, 'click', '[data-mv]', (e, b) => move(+b.dataset.n, +b.dataset.n + +b.dataset.mv));
  on(root, 'click', '.th', (e, b) => { i = +b.dataset.n; draw(); });
  list.addEventListener('dragstart', e => { drag = +e.target.closest('li').dataset.n; e.dataTransfer.effectAllowed = 'move'; }); list.addEventListener('dragover', e => e.preventDefault()); list.addEventListener('drop', e => { e.preventDefault(); const li = e.target.closest('li'); if (li && drag >= 0) move(drag, +li.dataset.n); drag = -1; });
  $('#sl-trans', root).addEventListener('change', e => { S.trans = e.target.value; save(); });
  on(root, 'click', '[data-theme-pick]', (e, b) => { S.theme = b.dataset.themePick; draw(); });
  on(root, 'click', '[data-pic]', (e, b) => { S.slides[i].pic = b.dataset.pic || undefined; $('.pics', root).hidden = true; draw(); });
  on(root, 'click', '[data-a]', (e, b) => { const a = b.dataset.a; if (a === 'new') { S.slides.splice(++i, 0, { title: '', body: '' }); draw(); T.focus(); } if (a === 'del') { if (S.slides.length > 1) { S.slides.splice(i, 1); i = clamp(i, 0, S.slides.length - 1); } else S.slides[0] = { title: '', body: '' }; draw(); } if (a === 'pic') $('.pics', root).hidden = !$('.pics', root).hidden; if (a === 'show') show(); });
  function show() {
    const d = document.createElement('dialog'); d.className = 'show'; let n = 0; document.body.append(d); d.showModal(); d.requestFullscreen?.().catch(() => {});
    const paint = () => { d.innerHTML = (n < S.slides.length ? `<div class="stage tr-${S.trans}">${view(S.slides[n], n)}</div>` : `<div class="stage end"><p>End of the show. Say thank you.</p></div>`) + `<button class="x" aria-label="End the show">${icon('x')}</button>`; if (n >= S.slides.length) { S.used.add('presented'); save(); } };
    const go = k => { if (n + k > S.slides.length) return d.close(); n = Math.max(0, n + k); paint(); };
    d.addEventListener('click', e => e.target.closest('.x') ? d.close() : go(e.clientX < innerWidth * .25 ? -1 : 1));
    d.addEventListener('keydown', e => { if (['ArrowRight', ' ', 'Enter', 'PageDown'].includes(e.key)) { e.preventDefault(); go(1); } if (['ArrowLeft', 'PageUp'].includes(e.key)) go(-1); });
    d.addEventListener('close', () => { if (document.fullscreenElement) document.exitFullscreen(); d.remove(); }); paint();
  }
  draw(); return { stop() { clearTimeout(timer); }, state: S };
}
