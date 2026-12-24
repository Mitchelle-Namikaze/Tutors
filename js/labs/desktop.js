// Practice desktop: folders, renaming, a small writing program, Save as, and opening files again.
import { $, $$, on, icon, safe, dialog, toast, uuid } from '../core.js';
const ART = {
  folder: '<svg viewBox="0 0 64 52"><path d="M4 8q0-4 4-4h16l6 7h26q4 0 4 4v30q0 4-4 4H8q-4 0-4-4z" fill="#e8a720"/><path d="M4 19h56v26q0 4-4 4H8q-4 0-4-4z" fill="#ffd058"/></svg>',
  file: '<svg viewBox="0 0 64 52"><path d="M16 2h22l12 12v36H16z" fill="#fff" stroke="#8fa3b8" stroke-width="2"/><path d="M38 2v12h12" fill="#dbe6f0" stroke="#8fa3b8" stroke-width="2"/><path d="M22 24h22M22 31h22M22 38h14" stroke="#2f6fd0" stroke-width="3"/></svg>',
  writer: '<svg viewBox="0 0 64 52"><rect x="10" y="2" width="44" height="48" rx="8" fill="#1f5fc4"/><path d="m19 16 6 21 7-17 7 17 6-21" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/></svg>',
  bin: '<svg viewBox="0 0 64 52"><path d="M16 12h32l-4 38H20z" fill="#b9c7d6"/><path d="M12 8h40M27 4h10M26 19l1 24M38 19l-1 24" stroke="#5e7187" stroke-width="4" stroke-linecap="round"/></svg>',
};
export function desktopLab(root, { saved, onState, onSave }) {
  const S = { items: [{ id: 'docs', type: 'folder', name: 'Documents', parent: null, fixed: true }], reopened: false, draftWords: 0, ...(saved || {}) };
  let win = null, menu = null, seen = false, last = { t: 0, id: '' }, closedOnce = !!saved?.items?.some(i => i.type === 'file');
  root.innerHTML = `<div class="desktop"><div class="dk" tabindex="0" aria-label="Practice desktop"></div><div class="taskbar"><button data-new>${icon('plus', 18)} New folder</button><span></span><time></time></div></div>`;
  const dk = $('.dk', root), clock = () => { $('time', root).textContent = new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }); }; clock(); const tick = setInterval(clock, 20000);
  const save = () => { onSave?.({ items: S.items, reopened: S.reopened }); onState?.(S); };
  const ic = (id, t, n) => `<button class="dk-i" data-id="${id}" data-type="${t}">${ART[t]}<span>${safe(n)}</span></button>`;
  const kids = p => S.items.filter(i => (i.parent || null) === p);
  const file = f => f.name + (/\.docx$/i.test(f.name) ? '' : '.docx');
  function draw() {
    dk.innerHTML = `<div class="dk-grid">${ic('writer', 'writer', 'Writer')}${kids(null).map(i => ic(i.id, i.type, i.type === 'file' ? file(i) : i.name)).join('')}${ic('bin', 'bin', 'Bin')}</div>` + (win ? windowHtml() : '') + (menu ? `<div class="ctx" style="left:${menu.x}px;top:${menu.y}px">${menu.id ? `<button data-x="open">Open</button>${menu.fixed ? '' : '<button data-x="rename">Rename</button><button data-x="delete">Delete</button>'}` : '<button data-x="new">New folder</button>'}</div>` : '');
    if (win?.kind === 'writer') { const t = $('textarea', dk); t.value = win.text; t.addEventListener('input', () => { win.text = t.value; win.dirty = true; S.draftWords = t.value.trim().split(/\s+/).filter(Boolean).length; onState?.(S); $('.wt b', dk).textContent = title(); }); }
  }
  const title = () => win.kind === 'folder' ? S.items.find(i => i.id === win.id)?.name || 'Bin' : `${win.id ? file(S.items.find(i => i.id === win.id)) : 'New document'}${win.dirty ? ' (not saved)' : ''}`;
  const windowHtml = () => `<div class="win"><div class="wt"><b>${safe(title())}</b><button data-close aria-label="Close window">${icon('x', 18)}</button></div>${win.kind === 'folder' ? `<div class="wf">${kids(win.id).map(i => ic(i.id, i.type, i.type === 'file' ? file(i) : i.name)).join('') || '<p>This folder is empty.</p>'}</div>` : `<div class="wb"><button data-save>Save</button><button data-saveas>Save as</button></div><textarea id="writer-text" aria-label="Document text" placeholder="Type here"></textarea>`}</div>`;
  async function rename(id) { const it = S.items.find(i => i.id === id), { v, form } = await dialog(`<h3>Rename</h3><label>Name<input id="rename-to" name="n" value="${safe(it.name)}" autocomplete="off"></label><div class="row end"><button class="btn quiet" data-v="">Cancel</button><button class="btn main" data-v="ok">Rename</button></div>`); if (v && form.n.trim()) { it.name = form.n.trim(); draw(); save(); } }
  async function newFolder() { const n = S.items.filter(i => /^New folder/.test(i.name)).length, it = { id: uuid(), type: 'folder', name: 'New folder' + (n ? ` (${n + 1})` : ''), parent: win?.kind === 'folder' && win.id !== 'bin' ? win.id : null }; S.items.push(it); draw(); save(); }
  function open(id) {
    if (win?.dirty && id !== 'writer') toast('You have work that is not saved in Writer.');
    if (id === 'writer') win = win?.kind === 'writer' ? win : { kind: 'writer', id: null, text: '', dirty: false };
    else if (id === 'bin') { toast('The bin is empty.'); return; }
    else { const it = S.items.find(i => i.id === id); if (it.type === 'folder') win = { kind: 'folder', id }; else { win = { kind: 'writer', id, text: it.text, dirty: false }; if (closedOnce && it.text.trim()) S.reopened = true; } }
    draw(); save(); if (win.kind === 'writer') $('textarea', dk).focus();
  }
  async function saveAs() {
    if (!win.text.trim()) return toast('Type something first.');
    const folders = [['', 'Desktop'], ...S.items.filter(i => i.type === 'folder').map(i => [i.id, i.name])];
    const { v, form } = await dialog(`<h3>Save as</h3><label>Folder<select id="save-folder" name="p">${folders.map(([i, n]) => `<option value="${i}">${safe(n)}</option>`).join('')}</select></label><label>File name<input id="save-name" name="n" value="Document1" autocomplete="off"></label><div class="row end"><button class="btn quiet" data-v="">Cancel</button><button class="btn main" data-v="ok">Save</button></div>`);
    if (!v || !form.n.trim()) return; const name = form.n.trim().replace(/\.docx$/i, ''), parent = form.p || null; let it = S.items.find(i => i.type === 'file' && i.name === name && (i.parent || null) === parent);
    if (!it) S.items.push(it = { id: uuid(), type: 'file', name, parent }); it.text = win.text; win.id = it.id; win.dirty = false; toast(`Saved in ${folders.find(f => f[0] === form.p)[1]}`); draw(); save();
  }
  dk.addEventListener('click', e => {
    const x = e.target.closest('[data-x]'); if (x) { const m = menu; menu = null; if (x.dataset.x === 'new') return newFolder(); if (x.dataset.x === 'open') return open(m.id); if (x.dataset.x === 'rename') { draw(); return rename(m.id); } S.items = S.items.filter(i => i.id !== m.id && i.parent !== m.id); if (win?.id === m.id) win = null; draw(); return save(); }
    if (menu) { menu = null; draw(); }
    if (e.target.closest('[data-close]')) return close(); if (e.target.closest('[data-saveas]')) return saveAs(); if (e.target.closest('[data-save]')) { if (!win.id) return saveAs(); S.items.find(i => i.id === win.id).text = win.text; win.dirty = false; toast('Saved'); draw(); return save(); }
    const b = e.target.closest('.dk-i'); if (!b) return; const id = b.dataset.id, now = Date.now();
    // Counting two quick clicks ourselves keeps this working on touch screens.
    if (last.id === id && now - last.t < 600) { last = { t: 0, id: '' }; return open(id); } last = { t: now, id }; $$('.dk-i', dk).forEach(z => z.classList.toggle('on', z === b)); if (!seen) { seen = true; setTimeout(() => { if (last.id) toast('One click selects. Click twice quickly to open.'); }, 700); }
  });
  async function close() { if (win.dirty) { const { v } = await dialog(`<h3>Save your work first?</h3><p>If you close Writer now, you lose what you typed.</p><div class="row end"><button class="btn quiet" data-v="lose">Close without saving</button><button class="btn main" data-v="save">Save as</button></div>`); if (v === 'save') return saveAs(); if (v !== 'lose') return; } if (win.kind === 'writer') closedOnce = true; win = null; draw(); }
  const ctx = (x, y, t) => { const r = dk.getBoundingClientRect(), b = t.closest('.dk-i'); if (t.closest('.win') && !b) return; const it = b && S.items.find(i => i.id === b.dataset.id); menu = { x: Math.min(x - r.left, r.width - 150), y: Math.min(y - r.top, r.height - 130), id: b?.dataset.id, fixed: b && (!it || it.fixed) }; draw(); };
  dk.addEventListener('contextmenu', e => { if (e.target.matches('textarea')) return; e.preventDefault(); ctx(e.clientX, e.clientY, e.target); });
  dk.addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's' && win?.kind === 'writer') { e.preventDefault(); $('[data-save]', dk).click(); } if (e.key === 'Enter' && e.target.matches('.dk-i')) { e.preventDefault(); open(e.target.dataset.id); } if (e.key === 'F2' && e.target.matches('.dk-i') && S.items.some(i => i.id === e.target.dataset.id && !i.fixed)) rename(e.target.dataset.id); });
  on(root, 'click', '[data-new]', newFolder);
  draw(); setTimeout(() => onState?.(S)); return { stop() { clearInterval(tick); }, state: S };
}
