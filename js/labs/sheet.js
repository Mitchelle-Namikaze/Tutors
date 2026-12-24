// Practice spreadsheet with real formulas, drag selection, fill handle, resizing, sorting and a quick chart.
import { $, $$, safe, on, icon, clamp, toast } from '../core.js';
const COLS = 'ABCDEFGH'.split(''), ROWS = 20;
const num = v => v !== '' && v != null && /^\s*-?[\d,]*\.?\d+\s*%?\s*$/.test(String(v)) ? parseFloat(String(v).replace(/,/g, '')) / (/%/.test(v) ? 100 : 1) : null;
const split = a => [COLS.indexOf(a[0]), +a.slice(1)];
const addr = (c, r) => COLS[c] + r;

export function evaluate(cells, at, seen = new Set()) {
  const raw = cells[at]?.v ?? ''; if (raw === '') return '';
  if (String(raw)[0] !== '=') return num(raw) ?? raw;
  if (seen.has(at)) throw '#LOOP!'; seen = new Set(seen).add(at);
  const T = String(raw).slice(1).match(/"[^"]*"|\$?[A-Za-z]+\$?\d+|[A-Za-z]+|\d*\.?\d+|<=|>=|<>|[-+*/(),:<>=^&%;]|\S/g) || []; let i = 0;
  const cell = a => { a = a.toUpperCase().replace(/\$/g, ''); const [c, r] = split(a); if (c < 0 || r < 1 || r > ROWS || !/^[A-Z]\d+$/.test(a)) throw '#REF!'; return evaluate(cells, a, seen); };
  const range = (a, b) => { a = a.toUpperCase(); b = b.toUpperCase(); const [c1, r1] = split(a), [c2, r2] = split(b); if (c1 < 0 || c2 < 0) throw '#REF!'; const o = []; for (let r = Math.min(r1, r2); r <= Math.max(r1, r2); r++) for (let c = Math.min(c1, c2); c <= Math.max(c1, c2); c++) o.push(cell(addr(c, r))); return o; };
  const isC = t => /^\$?[A-Za-z]\$?\d+$/.test(t || '');
  const N = v => { if (v === '') return 0; if (typeof v === 'number') return v; if (typeof v === 'boolean') return +v; throw '#VALUE!'; };
  const arg = () => { if (isC(T[i]) && T[i + 1] === ':') { const a = T[i], b = T[i + 2]; if (!isC(b)) throw '#NAME?'; i += 3; return range(a.replace(/\$/g, ''), b.replace(/\$/g, '')); } return cmp(); };
  const F = { SUM: a => a.reduce((x, y) => x + y, 0), AVERAGE: a => { if (!a.length) throw '#DIV/0!'; return a.reduce((x, y) => x + y, 0) / a.length; }, MAX: a => a.length ? Math.max(...a) : 0, MIN: a => a.length ? Math.min(...a) : 0, COUNT: a => a.length };
  function atom() {
    const t = T[i++]; if (t === undefined) throw '#ERROR!';
    if (t === '(') { const v = cmp(); if (T[i++] !== ')') throw '#ERROR!'; return v; }
    if (t === '-') return -N(atom()); if (t === '+') return N(atom());
    if (/^\d|^\./.test(t)) return parseFloat(t); if (t[0] === '"') return t.slice(1, -1);
    if (isC(t)) return cell(t);
    if (/^[A-Za-z]+$/.test(t)) {
      const name = t.toUpperCase(); if (name === 'TRUE' || name === 'FALSE') return name === 'TRUE';
      if (T[i] !== '(') throw '#NAME?'; i++; const args = []; if (T[i] !== ')') do args.push(arg()); while ([',', ';'].includes(T[i]) && ++i); if (T[i++] !== ')') throw '#ERROR!';
      if (name === 'IF') return args[0] ? args[1] ?? true : args[2] ?? false; if (name === 'ROUND') { const k = 10 ** N(args[1] ?? 0); return Math.round(N(args[0]) * k) / k; }
      if (!F[name]) throw '#NAME?'; return F[name](args.flat().filter(v => typeof v === 'number'));
    } throw '#ERROR!';
  }
  const pow = () => { let v = atom(); while (T[i] === '^' || T[i] === '%') v = T[i++] === '%' ? N(v) / 100 : N(v) ** N(atom()); return v; };
  const mul = () => { let v = pow(); while (T[i] === '*' || T[i] === '/') { const o = T[i++], b = N(pow()); if (o === '/' && b === 0) throw '#DIV/0!'; v = o === '*' ? N(v) * b : N(v) / b; } return v; };
  const add = () => { let v = mul(); while (['+', '-', '&'].includes(T[i])) { const o = T[i++], b = mul(); v = o === '&' ? String(v) + b : o === '+' ? N(v) + N(b) : N(v) - N(b); } return v; };
  function cmp() { let v = add(); while (['<', '>', '=', '<=', '>=', '<>'].includes(T[i])) { const o = T[i++], b = add(); v = o === '<' ? v < b : o === '>' ? v > b : o === '=' ? v === b : o === '<=' ? v <= b : o === '>=' ? v >= b : v !== b; } return v; }
  const v = cmp(); if (i < T.length) throw '#ERROR!'; return typeof v === 'number' ? Math.round(v * 1e10) / 1e10 : v;
}
const show = v => typeof v === 'number' ? String(Math.round(v * 100) / 100) : typeof v === 'boolean' ? String(v).toUpperCase() : String(v);
const shift = (s, dc, dr) => s[0] !== '=' ? s : s.replace(/("[^"]*")|(\$?)([A-Ha-h])(\$?)(\d+)(?!\w|\()/g, (m, q, a, c, b, r) => q || a + (a ? c : COLS[clamp(COLS.indexOf(c.toUpperCase()) + dc, 0, 7)]) + b + (b ? r : Math.max(1, +r + dr)));

export function sheetLab(root, { start = {}, widths = {}, bold = [], saved, onState, onSave }) {
  let cells = saved?.cells || Object.fromEntries(Object.entries(start).map(([k, v]) => [k, { v, ...(bold.includes(k) && { b: 1 }) }]));
  const W = { ...Object.fromEntries(COLS.map(c => [c, 92])), ...widths, ...(saved?.widths || {}) }, used = new Set(saved?.used || []), visited = new Set();
  let cur = 'A1', end = 'A1', editing = false, drag = null, hist = [], redo = [], pick = null;
  const S = { get cells() { return cells; }, used, visited, width: c => W[c], value(c) { try { return evaluate(cells, c); } catch (e) { return typeof e === 'string' ? e : '#ERROR!'; } } };
  root.innerHTML = `<div class="sheet" tabindex="-1">
    <div class="tools"><button data-t="undo" title="Undo">${icon('review', 18)}</button><button data-t="b" title="Bold"><b>B</b></button><button data-t="i" title="Italic"><em>I</em></button><button data-t="bd">Borders</button><button data-t="fill" title="Colour the cells"><span class="swatch"></span>Fill</button><button data-t="az">Sort A to Z</button><button data-t="za">Sort Z to A</button><button data-t="sum">Sum</button><button data-t="chart">Chart</button><button data-t="clear">Clear</button></div>
    <div class="fbar"><output class="namebox" aria-label="Selected cell">A1</output><span class="fx">=</span><input id="sheet-formula" aria-label="Formula bar" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="next"></div>
    <div class="grid-wrap" tabindex="0" aria-label="Sheet. Use the arrow keys to move."><table class="grid"><thead><tr><th></th>${COLS.map(c => `<th data-col="${c}">${c}<span class="rs" data-rs="${c}"></span></th>`).join('')}</tr></thead><tbody>${Array.from({ length: ROWS }, (_, r) => `<tr><th data-row="${r + 1}">${r + 1}</th>${COLS.map(c => `<td data-c="${c}${r + 1}"></td>`).join('')}</tr>`).join('')}</tbody></table></div>
    <div class="chart-box" hidden></div></div>`;
  const wrap = $('.grid-wrap', root), bar = $('#sheet-formula', root), box = $('.namebox', root), td = c => $(`[data-c="${c}"]`, wrap);
  const rect = () => { const [a, b] = split(cur), [c, d] = split(end); return [Math.min(a, c), Math.min(b, d), Math.max(a, c), Math.max(b, d)]; };
  const sel = () => { const [a, b, c, d] = rect(), o = []; for (let r = b; r <= d; r++) for (let k = a; k <= c; k++) o.push(addr(k, r)); return o; };
  const snap = () => { hist.push(JSON.stringify(cells)); if (hist.length > 60) hist.shift(); redo = []; };
  const save = () => { onSave?.({ cells, widths: W, used: [...used] }); onState?.(S); };
  function paint() {
    COLS.forEach(c => { $(`[data-col="${c}"]`, wrap).style.width = W[c] + 'px'; });
    $('.grid', wrap).style.width = COLS.reduce((n, c) => n + W[c], 44) + 'px';
    const [a, b, c, d] = rect();
    $$('td', wrap).forEach(t => {
      const k = t.dataset.c, x = cells[k] || {}, [q, r] = split(k); let v = S.value(k), s = show(v); const n = typeof v === 'number';
      if (n && s.length * 8.4 + 10 > W[k[0]]) s = '#'.repeat(Math.max(2, Math.floor((W[k[0]] - 8) / 9)));
      t.textContent = s; t.className = (n ? 'n ' : '') + (x.b ? 'b ' : '') + (x.i ? 'i ' : '') + (x.bd ? 'bd ' : '') + (x.f ? 'f ' : '') + (/^#(REF|NAME|VALUE|DIV|ERROR|LOOP)/.test(s) ? 'er ' : '') + (k === cur ? 'cur ' : '') + (q >= a && q <= c && r >= b && r <= d ? 'insel ' : '') + (q === c && r === d ? 'corner ' : '');
    });
    $$('[data-col]', wrap).forEach((h, i) => h.classList.toggle('on', i >= a && i <= c)); $$('[data-row]', wrap).forEach((h, i) => h.classList.toggle('on', i + 1 >= b && i + 1 <= d));
    box.textContent = cur === end ? cur : `${addr(a, b)}:${addr(c, d)}`; if (!editing) bar.value = cells[cur]?.v ?? ''; else if (td(cur)) td(cur).textContent = bar.value;
    chart(true);
  }
  function go(c, extend) { cur = extend ? cur : c; end = c; visited.add(c); paint(); td(c)?.scrollIntoView({ block: 'nearest', inline: 'nearest' }); onState?.(S); }
  function commit(dc = 0, dr = 0) {
    if (editing) { editing = false; const v = bar.value.trim(); if (v !== String(cells[cur]?.v ?? '')) { snap(); if (v === '' && !Object.keys(cells[cur] || {}).some(k => k !== 'v')) delete cells[cur]; else cells[cur] = { ...cells[cur], v: v[0] === '=' ? v.replace(/^(=\w+)\(/, m => m.toUpperCase()) : v }; } save(); }
    const [c, r] = split(cur); go(addr(clamp(c + dc, 0, 7), clamp(r + dr, 1, ROWS)));
  }
  const begin = v => { editing = true; pick = null; bar.value = v; bar.focus({ preventScroll: true }); bar.setSelectionRange(v.length, v.length); paint(); };
  bar.addEventListener('focus', () => { editing = true; }); bar.addEventListener('input', () => { editing = true; pick = null; if (td(cur)) td(cur).textContent = bar.value; });
  bar.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); commit(0, e.shiftKey ? -1 : 1); wrap.focus({ preventScroll: true }); } else if (e.key === 'Tab') { e.preventDefault(); commit(e.shiftKey ? -1 : 1, 0); wrap.focus({ preventScroll: true }); } else if (e.key === 'Escape') { editing = false; wrap.focus(); paint(); } });
  bar.addEventListener('blur', () => setTimeout(() => { if (editing && document.activeElement !== bar && !drag) commit(); }, 120));
  wrap.addEventListener('keydown', e => {
    const M = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0], Enter: [0, 1], Tab: [e.shiftKey ? -1 : 1, 0] }[e.key], ctl = e.ctrlKey || e.metaKey;
    if (M) { if (e.key === 'Tab' && ((cur[0] === 'H' && !e.shiftKey) || (cur[0] === 'A' && e.shiftKey))) return; e.preventDefault(); const [c, r] = split(e.shiftKey && e.key.startsWith('Arrow') ? end : cur); go(addr(clamp(c + M[0], 0, 7), clamp(r + M[1], 1, ROWS)), e.shiftKey && e.key.startsWith('Arrow')); }
    else if (ctl && /^[biz]$/i.test(e.key)) { e.preventDefault(); tool(e.key.toLowerCase() === 'z' ? 'undo' : e.key.toLowerCase()); }
    else if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); tool('clear'); } else if (e.key === 'F2') begin(cells[cur]?.v ?? '');
    else if (e.key.length === 1 && !ctl && !e.altKey) { e.preventDefault(); begin(e.key); }
  });
  let tap = {}; // Two quick taps on a column edge fit the column to its content.
  const auto = c => { W[c] = clamp(Math.max(40, ...Array.from({ length: ROWS }, (_, r) => show(S.value(c + (r + 1))).length * 8.6 + 20)), 40, 260); paint(); save(); };
  wrap.addEventListener('pointerdown', e => {
    const rs = e.target.closest('[data-rs]');
    if (rs) { e.preventDefault(); const c = rs.dataset.rs, now = Date.now(); if (tap.c === c && now - tap.t < 450) { tap = {}; return auto(c); } tap = { c, t: now }; drag = { rs: rs.dataset.rs, x: e.clientX, w: W[rs.dataset.rs] }; wrap.setPointerCapture(e.pointerId); return; }
    const t = e.target.closest('td'); if (!t) return; const c = t.dataset.c;
    // While writing a formula, clicking a cell puts its address in the formula.
    if (editing && bar.value[0] === '=' && c !== cur && (pick || /[=+\-*/(,:<>&]$/.test(bar.value.trim()))) { e.preventDefault(); const base = pick ? pick.base : bar.value; pick = { base, from: c }; bar.value = base + c; drag = { pick: 1 }; bar.focus(); paint(); return; }
    if (editing) commit();
    const r = t.getBoundingClientRect();
    if (t.classList.contains('corner') && e.clientX > r.right - 14 && e.clientY > r.bottom - 14) { e.preventDefault(); drag = { fill: rect(), to: rect() }; wrap.setPointerCapture(e.pointerId); return; }
    if (e.pointerType === 'mouse') { drag = { sel: 1 }; } go(c, e.shiftKey);
  });
  wrap.addEventListener('pointermove', e => {
    if (!drag) return;
    if (drag.rs) { W[drag.rs] = clamp(drag.w + e.clientX - drag.x, 30, 260); paint(); return; }
    const c = document.elementFromPoint(e.clientX, e.clientY)?.closest?.('td[data-c]')?.dataset.c; if (!c) return;
    if (drag.pick) { bar.value = pick.base + (c === pick.from ? c : `${pick.from}:${c}`); paint(); }
    if (drag.sel && c !== end) go(c, true);
    if (drag.fill) { const [a, b, x, y] = drag.fill, [q, r] = split(c), dn = r - y, rt = q - x; drag.to = dn >= rt ? [a, b, x, Math.max(y, r)] : [a, b, Math.max(x, q), y]; cur = addr(a, b); end = addr(drag.to[2], drag.to[3]); paint(); }
  });
  const up = () => {
    if (drag?.fill) { const [a, b, x, y] = drag.fill, [, , X, Y] = drag.to; if (X !== x || Y !== y) { snap(); for (let r = b; r <= Y; r++) for (let c = a; c <= X; c++) { if (r <= y && c <= x) continue; const sr = b + (r - b) % (y - b + 1), sc = a + (c - a) % (x - a + 1), s = cells[addr(sc, sr)]; if (s) cells[addr(c, r)] = { ...s, v: shift(String(s.v ?? ''), c - sc, r - sr) }; } used.add('fill'); } }
    if (drag && !drag.pick) save(); drag = null; paint();
  };
  wrap.addEventListener('pointerup', up); wrap.addEventListener('pointercancel', () => { drag = null; });
  on(wrap, 'dblclick', 'td', (e, t) => begin(cells[t.dataset.c]?.v ?? ''));
  on(wrap, 'click', '[data-col],[data-row]', (e, h) => { if (e.target.closest('[data-rs]')) return; if (editing) commit(); if (h.dataset.col) { cur = h.dataset.col + 1; end = h.dataset.col + ROWS; } else { cur = 'A' + h.dataset.row; end = 'H' + h.dataset.row; } paint(); });
  function region() { let r = 1; while (r < ROWS && COLS.some(c => (cells[c + (r + 1)]?.v ?? '') !== '')) r++; return r; }
  function tool(t) {
    if (editing) commit(); const S1 = sel();
    if (t === 'undo') { if (!hist.length) return toast('Nothing to undo'); cells = JSON.parse(hist.pop()); }
    else if (['b', 'i', 'bd', 'f', 'fill'].includes(t)) { const k = t === 'fill' ? 'f' : t; snap(); const off = S1.every(c => cells[c]?.[k]); S1.forEach(c => { cells[c] = { v: '', ...cells[c] }; off ? delete cells[c][k] : cells[c][k] = 1; }); }
    else if (t === 'clear') { snap(); S1.forEach(c => { if (cells[c]) cells[c].v = ''; }); }
    else if (t === 'az' || t === 'za') {
      const c = cur[0], n = region(); if (n < 3) return toast('Add some rows first, then sort.');
      if (Array.from({ length: n - 1 }, (_, i) => i + 2).some(r => COLS.some(k => String(cells[k + r]?.v ?? '')[0] === '='))) return toast('Sort before you add formulas, so they keep the right rows.', 'bad');
      snap(); const rows = Array.from({ length: n - 1 }, (_, i) => COLS.map(k => cells[k + (i + 2)]));
      const key = r => { const v = r[COLS.indexOf(c)]?.v ?? ''; return num(v) ?? String(v).toLowerCase(); };
      rows.sort((a, b) => { const x = key(a), y = key(b); return (typeof x === typeof y ? x < y ? -1 : x > y ? 1 : 0 : typeof x === 'number' ? -1 : 1) * (t === 'az' ? 1 : -1); });
      rows.forEach((r, i) => COLS.forEach((k, j) => { r[j] ? cells[k + (i + 2)] = r[j] : delete cells[k + (i + 2)]; })); used.add('sort'); toast(`Sorted by column ${c}. Each row stayed together.`);
    }
    else if (t === 'sum') { const [c, r] = split(cur); let a = r - 1; while (a > 0 && typeof S.value(addr(c, a)) === 'number') a--; if (a === r - 1) return toast('Click the empty cell under a column of numbers first.'); return begin(`=SUM(${addr(c, a + 1)}:${addr(c, r - 1)})`); }
    else if (t === 'chart') return chart();
    save(); paint();
  }
  function chart(refresh) {
    const el = $('.chart-box', root); if (refresh && el.hidden) return; if (!refresh && !el.hidden) { el.hidden = true; return; }
    const n = region(), nc = COLS.slice(1).find(c => typeof S.value(c + 2) === 'number'); if (!nc) { if (!refresh) toast('Put names in column A and numbers in another column first.'); el.hidden = true; return; }
    const D = Array.from({ length: n - 1 }, (_, i) => [show(S.value('A' + (i + 2))), S.value(nc + (i + 2))]).filter(d => d[0] && typeof d[1] === 'number'), m = Math.max(1, ...D.map(d => d[1]));
    el.hidden = false; el.innerHTML = `<b>${safe(show(S.value(nc + 1)) || 'Column ' + nc)}</b>` + D.map(([k, v]) => `<div class="cb"><span>${safe(k)}</span><i><u style="width:${Math.max(0, v / m * 100)}%"></u></i><b>${show(v)}</b></div>`).join(''); used.add('chart');
  }
  on(root, 'click', '[data-t]', (e, b) => tool(b.dataset.t)); on(root, 'pointerdown', '[data-t]', e => { if (!editing) e.preventDefault(); });
  paint(); setTimeout(() => onState?.(S));
  return { stop() {}, state: S };
}
