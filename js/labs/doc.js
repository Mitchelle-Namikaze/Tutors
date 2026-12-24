// Practice word processor: styles, bold, lists, alignment, tables, page setup, header and page number.
import { $, $$, on, icon, safe, toast } from '../core.js';
const OK = { P: 1, DIV: 1, BR: 1, B: 1, STRONG: 1, I: 1, EM: 1, U: 1, SPAN: 1, FONT: 1, H1: 1, H2: 1, UL: 1, OL: 1, LI: 1, TABLE: 1, TBODY: 1, TR: 1, TD: 1, TH: 1 };
export function clean(html) {
  const d = new DOMParser().parseFromString(html, 'text/html');
  const walk = n => [...n.childNodes].forEach(c => { if (c.nodeType === 8) return c.remove(); if (c.nodeType !== 1) return; if (/^(SCRIPT|STYLE|IFRAME|SVG|OBJECT)$/i.test(c.tagName)) return c.remove(); walk(c); if (!OK[c.tagName]) return c.replaceWith(...c.childNodes); const a = c.style.textAlign, w = c.style.fontWeight, z = c.style.fontSize; [...c.attributes].forEach(x => c.removeAttribute(x.name)); if (a) c.style.textAlign = a; if (w && /^(SPAN)$/.test(c.tagName)) c.style.fontWeight = w; if (z && /^\d+(px|pt)$/.test(z)) c.style.fontSize = z; });
  walk(d.body); return d.body.innerHTML;
}
export function docLab(root, { start = '<p><br></p>', saved, onState, onSave }) {
  const page = { wide: false, margin: 'normal', header: '', number: false, ...(saved?.page || {}) }, used = new Set(saved?.used || []); let clip = '', range = null;
  root.innerHTML = `<div class="doc">
    <div class="tools"><button data-c="undo" title="Undo">${icon('review', 18)}</button><button data-c="redo" title="Redo"><span class="flip">${icon('review', 18)}</span></button>
      <select id="doc-style" aria-label="Style"><option value="p">Normal</option><option value="h1">Heading 1</option><option value="h2">Heading 2</option></select>
      <button data-c="bold" title="Bold, Ctrl + B"><b>B</b></button><button data-c="italic" title="Italic, Ctrl + I"><em>I</em></button><button data-c="underline" title="Underline, Ctrl + U"><u>U</u></button>
      <button data-c="justifyLeft" title="Align left" class="al l"><i></i><i></i><i></i></button><button data-c="justifyCenter" title="Centre" class="al c"><i></i><i></i><i></i></button><button data-c="justifyRight" title="Align right" class="al r"><i></i><i></i><i></i></button>
      <button data-c="insertUnorderedList" title="Bullet list">• List</button><button data-c="insertOrderedList" title="Numbered list">1. List</button>
      <button data-c="cut">Cut</button><button data-c="copy">Copy</button><button data-c="paste">Paste</button>
      <span class="menu"><button data-m="tbl">Table</button><span class="pop tbl" hidden>${Array.from({ length: 30 }, (_, i) => `<i data-r="${(i / 5 | 0) + 1}" data-k="${i % 5 + 1}"></i>`).join('')}<b>Choose a size</b></span></span>
      <span class="menu"><button data-m="pg">Page</button><span class="pop" hidden><button data-p="tall">Portrait</button><button data-p="wide">Landscape</button><hr><button data-p="narrow">Narrow margins</button><button data-p="normal">Normal margins</button><hr><button data-p="number">Page number</button></span></span>
    </div>
    <div class="desk"><div class="paper"><div class="hd" contenteditable="true" id="doc-header" role="textbox" aria-label="Header" data-ph="Header: click to type a title"></div><div class="txt" id="doc-text" contenteditable="true" role="textbox" aria-multiline="true" aria-label="Document" spellcheck="false"></div><div class="ft"></div></div></div>
    <div class="status"></div></div>`;
  const txt = $('.txt', root), hd = $('.hd', root), paper = $('.paper', root);
  txt.innerHTML = clean(saved?.html || start); hd.textContent = page.header;
  const cmd = (c, v) => { document.execCommand('styleWithCSS', false, false); document.execCommand(c, false, v); };
  try { document.execCommand('defaultParagraphSeparator', false, 'p'); } catch { /* old browser */ }
  const inside = () => { const s = getSelection(); return s.rangeCount && txt.contains(s.anchorNode); };
  const restore = () => { txt.focus({ preventScroll: true }); if (range) { const s = getSelection(); s.removeAllRanges(); s.addRange(range); } };
  function state() {
    const lines = $$('p,h1,h2,li,div', txt).filter(b => !b.querySelector('p,h1,h2,li,div,ul,ol,table') && !b.closest('table'));
    const blocks = lines.map(b => ({ tag: b.tagName, text: b.textContent.replace(/\u00a0/g, ' ').trim(), align: b.style.textAlign || b.getAttribute('align') || (b.closest('[align]')?.getAttribute('align')) || '' }));
    return { used, page, blocks, text: txt.innerText.replace(/\u00a0/g, ' '), bold: $$('b,strong,span', txt).filter(x => x.tagName !== 'SPAN' || +getComputedStyle(x).fontWeight >= 600).map(x => x.textContent.trim()),
      lists: $$('ul,ol', txt).map(l => ({ tag: l.tagName, n: $$('li', l).filter(x => x.textContent.trim()).length })),
      tables: $$('table', txt).map(t => ({ rows: t.rows.length, cols: t.rows[0]?.cells.length || 0, head: [...(t.rows[0]?.cells || [])].map(c => c.textContent.trim()).concat(['', '', '']), filled: [...t.rows].slice(1).filter(r => [...r.cells].filter(c => c.textContent.trim()).length >= 3).length })) };
  }
  let timer;
  const look = () => {
    paper.classList.toggle('wide', page.wide); paper.classList.toggle('narrow', page.margin === 'narrow'); $('.ft', root).textContent = page.number ? 'Page 1' : '';
    const n = txt.innerText.trim().split(/\s+/).filter(Boolean).length; $('.status', root).textContent = `${n} ${n === 1 ? 'word' : 'words'}. ${page.wide ? 'Landscape' : 'Portrait'} page.`;
    clearTimeout(timer); timer = setTimeout(() => { onSave?.({ html: clean(txt.innerHTML), page, used: [...used] }); onState?.(state()); }, 250);
  };
  const buttons = () => { if (!inside()) return; range = getSelection().getRangeAt(0).cloneRange(); for (const c of ['bold', 'italic', 'underline', 'justifyCenter', 'justifyRight', 'insertUnorderedList', 'insertOrderedList']) { try { $(`[data-c="${c}"]`, root)?.classList.toggle('on', document.queryCommandState(c)); } catch { /* ignore */ } } const b = getSelection().anchorNode, e = (b.nodeType === 1 ? b : b.parentElement).closest('h1,h2'); $('#doc-style', root).value = e ? e.tagName.toLowerCase() : 'p'; };
  document.addEventListener('selectionchange', buttons);
  txt.addEventListener('input', e => { if (e.inputType === 'historyUndo') used.add('undo'); if (e.inputType === 'historyRedo') used.add('redo'); look(); });
  txt.addEventListener('paste', e => { e.preventDefault(); const h = e.clipboardData.getData('text/html'), t = e.clipboardData.getData('text/plain'); used.add('paste'); document.execCommand(h ? 'insertHTML' : 'insertText', false, h ? clean(h) : t); });
  hd.addEventListener('input', () => { page.header = hd.textContent; look(); });
  hd.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); txt.focus(); } });
  txt.addEventListener('keydown', e => {
    const td = getSelection().anchorNode && (getSelection().anchorNode.nodeType === 1 ? getSelection().anchorNode : getSelection().anchorNode.parentElement)?.closest('td');
    if (e.key === 'Tab' && td) { e.preventDefault(); const c = $$('td', td.closest('table')), i = c.indexOf(td) + (e.shiftKey ? -1 : 1); if (i >= c.length) { const r = td.closest('tr').cloneNode(true); $$('td', r).forEach(x => x.innerHTML = '<br>'); td.closest('tbody').append(r); caret(r.cells[0]); look(); } else if (c[i]) caret(c[i]); }
  });
  const caret = el => { const r = document.createRange(); r.selectNodeContents(el); r.collapse(true); const s = getSelection(); s.removeAllRanges(); s.addRange(r); };
  on(root, 'pointerdown', '.tools button,.pop i', e => e.preventDefault());
  on(root, 'click', '[data-c]', async (e, b) => {
    const c = b.dataset.c; restore();
    if (c === 'undo' || c === 'redo') used.add(c);
    if (c === 'copy' || c === 'cut') { const s = getSelection(); if (s.isCollapsed) return toast('Select some text first.'); const d = document.createElement('div'); d.append(s.getRangeAt(0).cloneContents()); clip = clean(d.innerHTML); try { document.execCommand(c); } catch { if (c === 'cut') cmd('delete'); } used.add(c); if (c === 'copy') toast('Copied. Click where it should go, then paste.'); }
    else if (c === 'paste') { if (!clip) return toast('Copy or cut something first.'); document.execCommand('insertHTML', false, clip); used.add('paste'); }
    else cmd(c);
    look(); buttons();
  });
  $('#doc-style', root).addEventListener('change', e => { restore(); cmd('formatBlock', `<${e.target.value}>`); look(); });
  on(root, 'click', '[data-m]', (e, b) => { const p = b.nextElementSibling, h = p.hidden; $$('.pop', root).forEach(x => x.hidden = true); p.hidden = !h; });
  on(root, 'pointerover', '.pop i', (e, i) => { const { r, k } = i.dataset; $$('.pop i', root).forEach(x => x.classList.toggle('on', +x.dataset.r <= +r && +x.dataset.k <= +k)); $('.tbl b', root).textContent = `${k} columns, ${r} rows`; });
  on(root, 'click', '.pop i', (e, i) => { restore(); const cell = '<td><br></td>'; document.execCommand('insertHTML', false, `<table><tbody>${`<tr>${cell.repeat(i.dataset.k)}</tr>`.repeat(i.dataset.r)}</tbody></table><p><br></p>`); $$('.pop', root).forEach(x => x.hidden = true); const t = $$('table', txt).pop(); if (t) caret(t.rows[0].cells[0]); look(); });
  on(root, 'click', '[data-p]', (e, b) => { const v = b.dataset.p; if (v === 'tall' || v === 'wide') page.wide = v === 'wide'; if (v === 'narrow' || v === 'normal') page.margin = v; if (v === 'number') page.number = !page.number; $$('.pop', root).forEach(x => x.hidden = true); look(); });
  look(); return { stop() { document.removeEventListener('selectionchange', buttons); clearTimeout(timer); }, get state() { return state(); } };
}
