// The live code lab: editor with tabs and colours, sandboxed preview, console, and goals that check themselves.
import { $, $$, safe, rich, on, icon, toast, splash } from '../core.js';
import { tidy } from './tidy.js';
import { check, explain } from './check.js';
import { images } from '../content/web-labs.js';

/* ---------- colouring ---------- */
const mark = (rx, names) => s => { let out = '', i = 0; for (const m of s.matchAll(rx)) { out += safe(s.slice(i, m.index)); const k = names.find((n, x) => m[x + 1] !== undefined); out += `<i class="${k}">${safe(m[0])}</i>`; i = m.index + m[0].length; } return out + safe(s.slice(i)); };
const js = mark(/(\/\/[^\n]*|\/\*[\s\S]*?(?:\*\/|$))|("(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?|`(?:\\.|[^`\\])*`?)|\b(const|let|var|function|return|if|else|for|while|true|false|null|undefined|new|of|in)\b|\b(\d+(?:\.\d+)?)\b|([A-Za-z_$][\w$]*)(?=\s*\()/g, ['cm', 'st', 'kw', 'nu', 'fn']);
const cssC = mark(/(\/\*[\s\S]*?(?:\*\/|$))|("[^"\n]*"?|'[^'\n]*'?)|([\w-]+)(?=\s*:[^{}]*[;}\n])|(#[\da-fA-F]{3,8}\b|-?\d+(?:\.\d+)?(?:px|em|rem|%|vh|vw|s|ms|deg)?)|([.#]?[\w-]+)(?=[^{};]*\{)/g, ['cm', 'st', 'at', 'nu', 'tg']);
function html(s) {
  let out = '', i = 0;
  const rx = /(<!--[\s\S]*?(?:-->|$))|(<!doctype[^>]*>?)|<(style|script)\b([^>]*)>([\s\S]*?)(<\/\3\s*>|$)|(<\/?[a-zA-Z][\w-]*)((?:"[^"]*"|'[^']*'|[^'">])*)(\/?>|$)/gi;
  const attrs = a => mark(/("[^"]*"?|'[^']*'?)|([\w-]+)/g, ['st', 'at'])(a);
  for (const m of s.matchAll(rx)) {
    out += safe(s.slice(i, m.index)); i = m.index + m[0].length;
    if (m[1]) out += `<i class="cm">${safe(m[1])}</i>`;
    else if (m[2]) out += `<i class="cm">${safe(m[2])}</i>`;
    else if (m[3]) out += `<i class="tg">&lt;${m[3]}</i>${attrs(m[4])}<i class="tg">&gt;</i>${(m[3].toLowerCase() === 'style' ? cssC : js)(m[5])}<i class="tg">${safe(m[6])}</i>`;
    else out += `<i class="tg">${safe(m[7])}</i>${attrs(m[8])}<i class="tg">${safe(m[9])}</i>`;
  }
  return out + safe(s.slice(i));
}
export const paint = (name, s) => (name.endsWith('.css') ? cssC : name.endsWith('.js') ? js : html)(s);

/* ---------- running the student's files ---------- */
const guard = s => s.replace(/\b(for|while)(\s*\((?:[^()]|\((?:[^()]|\([^()]*\))*\))*\)\s*)\{/g, '$1$2{if(++window.__n>200000)throw new Error("This loop never stops. Check its condition.");');
function harness(files, page, goals) {
  const src = JSON.stringify(files).replace(/</g, '\\u003c');
  return `<script>(()=>{window.__n=0;const L=[],A=[],E=[];let sent=0;const post=(k,v)=>{if(k!=='log'||sent++<200)parent.postMessage({nt:1,k,v},'*')};
const show=x=>typeof x==='string'?x:x instanceof Error?x.message:typeof x==='function'?'function '+x.name:x instanceof Element?'<'+x.tagName.toLowerCase()+'>':(()=>{try{return JSON.stringify(x)??String(x)}catch{return String(x)}})();
for(const k of['log','info','warn','error'])console[k]=(...a)=>{const s=a.map(show).join(' ');L.push(s);post(k==='error'?'err':'log',s)};
window.alert=m=>{A.push(String(m));post('alert',String(m))};window.confirm=m=>{post('alert',String(m));return true};window.prompt=(m,d)=>{post('alert',String(m));return d||'Isata'};
addEventListener('error',e=>{if(e.target!==window){const t=e.target;if(t.tagName==='IMG')post('err','Picture not found: '+(t.getAttribute('src')||'(no src)')+'. Check the folder and file name.');return}E.push(e.message);post('err',{m:e.message.replace(/^Uncaught /,''),line:e.lineno})},true);
addEventListener('unhandledrejection',e=>{E.push(String(e.reason));post('err',String(e.reason))});
addEventListener('click',e=>{const a=e.target.closest?.('a[href]');if(!a)return;const h=a.getAttribute('href');e.preventDefault();if(h[0]==='#'){document.getElementById(h.slice(1))?.scrollIntoView({behavior:'smooth'})}else post('nav',h)});
addEventListener('submit',e=>{if(!e.defaultPrevented){e.preventDefault();post('log','Form sent: '+JSON.stringify(Object.fromEntries(new FormData(e.target))))}});
${goals ? `const src=${src};const t={logs:()=>L,alerts:()=>A,errors:()=>E,read:n=>{window.__v=undefined;const s=document.createElement('script');s.textContent='try{window.__v='+n+'}catch(e){}';document.head.append(s);s.remove();return window.__v}};const G=[${goals.map(g => g.check.toString()).join(',\n')}];
addEventListener('load',()=>setTimeout(()=>post('goals',G.map(g=>{try{return !!g(document,window,src,t)}catch(e){return false}})),40));` : ''}
})()</${'script'}>`.replace(/\n(?=.)/g, goals ? '\n' : ' ');
}
export function build(files, pageName, goals) {
  let h = files[pageName] || '';
  let end = '';
  h = h.replace(/<link\b[^>]*>/gi, t => { const f = t.match(/href\s*=\s*["']?(?:\.\/)?([^"'\s>]+)/i)?.[1]; return /stylesheet/i.test(t) && files[f] !== undefined ? `<style>${files[f].replace(/<\/style/gi, '').replace(/\n/g, ' ')}</style>` : t; });
  h = h.replace(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi, (t, a, code) => {
    const f = a.match(/\bsrc\s*=\s*["']?(?:\.\/)?([^"'\s>]+)/i)?.[1];
    if (!f) return `<script${a}>${guard(code)}</script>`;
    if (files[f] === undefined) return `<script>console.error("File not found: ${f.replace(/[^\w./-]/g, '')}")</script>`;
    const tag = `<script data-f="${f}">${guard(files[f]).replace(/<\/script/gi, '<\\/script')}</script>`;
    if (/\bdefer\b/i.test(a)) { end += tag; return ''; }
    return tag;
  });
  h = h.replace(/(\bsrc\s*=\s*["'])(?:\.\/)?(images\/[^"']+)(["'])/gi, (t, a, f, z) => images[f] ? a + images[f] + z : t);
  if (end) h = /<\/body>/i.test(h) ? h.replace(/<\/body>/i, () => end + '</body>') : h + end;
  const top = harness(files, pageName, goals);
  const out = /<head[^>]*>/i.test(h) ? h.replace(/<head[^>]*>/i, m => m + top) : /<!doctype[^>]*>/i.test(h) ? h.replace(/<!doctype[^>]*>/i, m => m + top) : top + h;
  const at = out.indexOf('<script data-f="'), extra = top.split('\n').length - 1;
  return { out, where: line => { if (at < 0) return ['this page', line - extra]; const start = out.slice(0, at).split('\n').length; return line >= start ? [out.slice(at).match(/data-f="([^"]+)/)[1], line - start + 1] : [pageName, line - extra]; } };
}

const KEYS = { html: ['<', '>', '/', '=', '"', '!', '#'], css: ['{', '}', ':', ';', '#', '.', '-'], js: ['(', ')', '{', '}', '"', ';', '=', '.', '=>'] };

/**
 * opts: { files, start, goals?, done:Set, onGoal(i), onAll(), onSave(files), snippets?, title }
 */
export function codeLab(root, opts) {
  const files = structuredClone(opts.files), names = Object.keys(files), goals = opts.goals || [], done = opts.done || new Set();
  let cur = names[0], pageName = names.find(n => n === 'index.html') || names.find(n => n.endsWith('.html')), dead = false, map = () => ['', 0];
  root.innerHTML = `<div class="lab codelab ${goals.length ? '' : 'free'}" data-pane="code">
    ${goals.length ? `<div class="goals" aria-label="Goals"></div>` : ''}
    <div class="lab-switch" role="tablist"><button data-pane="code" class="on">Code</button><button data-pane="page">Page</button></div>
    <section class="ed" aria-label="Code editor">
      <div class="ed-tabs">${names.map(n => `<button data-file="${n}">${n}</button>`).join('')}<span class="sp"></span><button data-tidy title="Line up the code">Tidy</button><button class="quiet" data-reset title="Start again">${icon('review', 18)}<span>Reset</span></button></div>
      <div class="ed-box"><div class="ed-nums" aria-hidden="true"></div><div class="ed-area"><pre aria-hidden="true"></pre><textarea id="code-area" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" wrap="off" aria-label="Code"></textarea></div></div>
      <div class="chk" role="status"></div>
      <div class="ed-keys" aria-label="Symbols"></div>
    </section>
    <section class="pv" aria-label="Your page">
      <div class="pv-bar"><b></b><button class="quiet phonebtn" data-phone title="See it as on a phone" aria-pressed="false"><svg class="ic" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="7" y="2.500" width="10" height="19" rx="2"/><path d="M11 18.500h2"/></svg></button><button class="quiet" data-run title="Run again">${icon('review', 18)}</button><button class="quiet" data-full title="Full screen">${icon('full', 18)}</button></div>
      <div class="pv-frame"><iframe title="Preview of your page" sandbox="allow-scripts"></iframe><div class="pv-alert" hidden><p></p><button class="btn small">OK</button></div></div>
      <div class="con"><b>Console</b><div class="con-out" role="log"></div></div>
    </section>
    <iframe class="probe" title="Checker" aria-hidden="true" tabindex="-1" sandbox="allow-scripts"></iframe>
  </div>`;
  const lab = $('.lab', root), ta = $('textarea', root), pre = $('pre', root), nums = $('.ed-nums', root), view = $('.pv-frame iframe', root), probe = $('.probe', root), out = $('.con-out', root);

  const drawGoals = () => {
    const el = $('.goals', root); if (!el) return;
    const next = goals.findIndex((g, i) => !done.has(i));
    el.innerHTML = `<div class="goals-top"><b>${done.size} of ${goals.length} done</b><span class="bar"><i style="width:${done.size / goals.length * 100}%"></i></span></div><ol>${goals.map((g, i) => `<li class="${done.has(i) ? 'ok' : i === next ? 'now' : ''}"><span class="tick">${done.has(i) ? icon('check', 16) : ''}</span><div><span>${rich(g.text.replace(/<[^>]+>/g, m => '`' + m + '`'))}</span>${done.has(i) ? '' : `<details><summary>Hint</summary><code class="hint">${safe(g.hint)}</code></details>`}</div></li>`).join('')}</ol>`;
  };
  const draw = () => { pre.innerHTML = paint(cur, ta.value) + '\n'; const n = ta.value.split('\n').length; if (nums.childElementCount !== n) nums.innerHTML = Array.from({ length: n }, (_, i) => `<span>${i + 1}</span>`).join(''); scroll(); };
  const scroll = () => { pre.style.transform = `translate(${-ta.scrollLeft}px,${-ta.scrollTop}px)`; nums.style.transform = `translateY(${-ta.scrollTop}px)`; };
  const open = n => { cur = n; ta.value = files[n]; ta.scrollTop = ta.scrollLeft = 0; $$('[data-file]', root).forEach(b => b.classList.toggle('on', b.dataset.file === n)); $('.ed-keys', root).innerHTML = KEYS[n.split('.').pop()].map(k => `<button data-key="${safe(k)}">${safe(k)}</button>`).join(''); if (n.endsWith('.html') && n !== pageName) { pageName = n; run(); } draw(); };
  const line = (k, v) => { const p = document.createElement('p'); p.className = k; p.textContent = v; out.append(p); out.scrollTop = 1e6; };
  function advise() {
    if (opts.noCheck) { $('.chk', root).innerHTML = '<span class="tidy off">The checker is off in challenges. Read the code like a detective.</span>'; return; }
    const L = check(files), el = $('.chk', root), was = $('details', el)?.open;
    el.innerHTML = !L.length ? `<span class="tidy">${icon('check', 16)} No mistakes found in your HTML and CSS</span>` : `<details ${was ? 'open' : ''}><summary>${L.length} ${L.length === 1 ? 'thing' : 'things'} to check</summary><ul>${L.slice(0, 8).map(x => `<li><button data-at="${safe(x.file)}:${x.line}"><b>${names.length > 1 ? safe(x.file) + ', line' : 'Line'} ${x.line}</b> ${safe(x.msg)}</button></li>`).join('')}</ul></details>`;
  }
  function run() {
    if (dead) return;
    advise();
    out.textContent = ''; $('.pv-alert', root).hidden = true;
    const b = build(files, pageName); map = b.where; view.srcdoc = b.out;
    $('.pv-bar b', root).textContent = new DOMParser().parseFromString(files[pageName], 'text/html').title || pageName;
    if (goals.length && done.size < goals.length) probe.srcdoc = build(files, 'index.html', goals).out;
  }
  let timer, dirty = false; const later = () => { dirty = true; clearTimeout(timer); timer = setTimeout(() => { dirty = false; run(); opts.onSave?.(structuredClone(files)); }, 550); };
  function message(e) {
    const m = e.data; if (!m?.nt) return;
    if (e.source === view.contentWindow) {
      if (m.k === 'log') line('', m.v);
      if (m.k === 'err') { if (m.v?.m) { const [f, n] = map(m.v.line); line('bad', `${m.v.m}${n > 0 ? ` (${f}, line ${n})` : ''}`); const why = explain(m.v.m); if (why) line('tip', why); } else line('bad', m.v); }
      if (m.k === 'alert') { const a = $('.pv-alert', root); $('p', a).textContent = m.v; a.hidden = false; }
      if (m.k === 'nav') { const f = m.v.replace(/^\.\//, '').split('#')[0]; if (files[f] !== undefined) { pageName = f; run(); } else line('', /^https?:/.test(m.v) ? `This link opens ${m.v}` : `File not found: ${m.v}`); }
    }
    if (e.source === probe.contentWindow && m.k === 'goals') {
      let any = false; m.v.forEach((ok, i) => { if (ok && !done.has(i)) { done.add(i); any = true; opts.onGoal?.(i); } });
      if (any) { drawGoals(); splash($('.goals .bar', root), 18); if (done.size === goals.length) opts.onAll?.(); else toast('Goal done. Keep going.', 'good'); }
    }
  }
  addEventListener('message', message);
  const type = s => { ta.focus(); if (!document.execCommand('insertText', false, s)) { ta.setRangeText(s, ta.selectionStart, ta.selectionEnd, 'end'); ta.dispatchEvent(new Event('input')); } };
  ta.addEventListener('scroll', scroll);
  ta.addEventListener('input', e => {
    files[cur] = ta.value;
    // Close a tag automatically after typing >
    if (e.inputType === 'insertText' && e.data === '>' && cur.endsWith('.html')) {
      const p = ta.selectionStart, m = ta.value.slice(0, p).match(/<([a-z][\w-]*)(?:\s[^<>]*)?>$/i);
      if (m && !/^(br|img|input|meta|link|hr)$/i.test(m[1]) && !m[0].endsWith('/>') && !ta.value.slice(p).startsWith('</' + m[1])) { type(`</${m[1]}>`); ta.setSelectionRange(p, p); files[cur] = ta.value; }
    }
    draw(); later();
  });
  ta.addEventListener('keydown', e => {
    if (e.key === 'Tab' && !e.shiftKey) { e.preventDefault(); type('  '); }
    if (e.key === 'Escape') ta.blur();
    if (e.key === 'Enter' && !e.isComposing) {
      const b = ta.value.slice(0, ta.selectionStart), ind = b.slice(b.lastIndexOf('\n') + 1).match(/^\s*/)[0], a = ta.value[ta.selectionStart], up = /[{(]\s*$/.test(b) || (/>$/.test(b) && ta.value.slice(ta.selectionStart).startsWith('</'));
      e.preventDefault(); type('\n' + ind + (up ? '  ' : ''));
      if (up && (a === '}' || a === '<')) { const p = ta.selectionStart; type('\n' + ind); ta.setSelectionRange(p, p); }
    }
  });
  on(root, 'pointerdown', '[data-key]', e => e.preventDefault());
  on(root, 'click', '[data-key]', (e, b) => type(b.dataset.key));
  on(root, 'click', '[data-file]', (e, b) => open(b.dataset.file));
  on(root, 'click', '.lab-switch [data-pane]', (e, b) => { lab.dataset.pane = b.dataset.pane; $$('.lab-switch button', root).forEach(x => x.classList.toggle('on', x === b)); if (b.dataset.pane === 'page') run(); });
  on(root, 'click', '[data-run]', run);
  on(root, 'click', '[data-tidy]', () => { const t = tidy(cur, ta.value); if (t === ta.value) return toast('Your code is already lined up.'); const p = ta.scrollTop; ta.focus(); ta.select(); type(t); ta.setSelectionRange(0, 0); ta.scrollTop = p; files[cur] = ta.value; draw(); later(); toast('Lined up. What is inside something now stands further to the right.'); });
  on(root, 'click', '[data-phone]', (e, b) => b.setAttribute('aria-pressed', $('.pv-frame', root).classList.toggle('phone')));
  on(root, 'click', '[data-at]', (e, b) => { const [f, n] = b.dataset.at.split(':'); if (f !== cur) open(f); const L = ta.value.split('\n'), i = L.slice(0, n - 1).join('\n').length + (n > 1 ? 1 : 0); ta.focus(); ta.setSelectionRange(i, i + (L[n - 1] || '').length); ta.scrollTop = Math.max(0, (n - 4) * 24); });
  on(root, 'click', '[data-full]', () => { const p = $('.pv', root); document.fullscreenElement ? document.exitFullscreen() : p.requestFullscreen?.().catch(() => p.classList.toggle('big')); if (!p.requestFullscreen) p.classList.toggle('big'); });
  on(root, 'click', '.pv-alert button', () => { $('.pv-alert', root).hidden = true; });
  on(root, 'click', '[data-reset]', () => { files[cur] = (opts.start || opts.files)[cur]; ta.value = files[cur]; draw(); later(); toast(`${cur} is back to the start`); });
  drawGoals(); open(cur); run();
  return { stop() { if (dirty) opts.onSave?.(structuredClone(files)); dead = true; clearTimeout(timer); removeEventListener('message', message); }, files, insert(name, text) { open(name); const at = name.endsWith('.html') && /<\/body>/i.test(ta.value) ? ta.value.search(/<\/body>/i) : ta.value.length; ta.focus(); ta.setSelectionRange(at, at); type(text); lab.dataset.pane = 'code'; } };
}

// The whole project as one ordinary HTML file, to open anywhere or send to a friend.
export function oneFile(files) {
  let h = files['index.html'] || '';
  h = h.replace(/<link\b[^>]*>/gi, t => { const f = t.match(/href\s*=\s*["']?(?:\.\/)?([^"'\s>]+)/i)?.[1]; return /stylesheet/i.test(t) && files[f] !== undefined ? `<style>\n${files[f]}</style>` : t; });
  let end = '';
  h = h.replace(/<script\b([^>]*)>\s*<\/script\s*>/gi, (t, a) => { const f = a.match(/\bsrc\s*=\s*["']?(?:\.\/)?([^"'\s>]+)/i)?.[1]; if (files[f] === undefined) return t; const x = `<script>\n${files[f].replace(/<\/script/gi, '<\\/script')}</script>`; if (/\bdefer\b/i.test(a)) { end += x + '\n'; return ''; } return x; });
  h = h.replace(/(\bsrc\s*=\s*["'])(?:\.\/)?(images\/[^"']+)(["'])/gi, (t, a, f, z) => images[f] ? a + images[f] + z : t);
  return end ? (/<\/body>/i.test(h) ? h.replace(/<\/body>/i, () => end + '</body>') : h + end) : h;
}
