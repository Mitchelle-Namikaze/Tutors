// Messages between a student and the tutor. A student can attach the code they are stuck on.
import { $, $$, on, safe, icon, nice, first, dialog, toast, plural, iso } from '../core.js';
import { D, thread, unread, sendMessage, readThread, courseOf } from '../data.js';
import { build, paint } from '../labs/code.js';
import { check } from '../labs/check.js';
import { face } from './tutor.js';

const clock = t => new Date(t).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
function bubble(m) {
  const me = m.sender_id === D.user.id, F = m.context?.files;
  return `<li class="${me ? 'me' : ''}"><div class="bub"><p>${safe(m.body)}</p>${m.context ? `<div class="ctxbox"><small>From “${safe(m.context.title)}”</small>${F ? `<button class="btn quiet small" data-code="${safe(m.id)}">${icon('code', 18)} Open the code</button>` : ''}</div>` : ''}</div><small>${clock(m.created_at)}${me && m.read_at ? ', seen' : ''}</small></li>`;
}
function showCode(m) {
  const F = Object.fromEntries(Object.entries(m.context.files).filter(([, v]) => typeof v === 'string')), L = check(F), d = document.createElement('dialog'); d.className = 'dlg wide codebox';
  d.innerHTML = `<h3>${safe(m.context.title)}</h3>${F['index.html'] ? '<iframe title="The page" sandbox="allow-scripts"></iframe>' : ''}${L.length ? `<h4>What the checker sees</h4><ul>${L.slice(0, 6).map(x => `<li><b>${safe(x.file)}, line ${x.line}</b> ${safe(x.msg)}</li>`).join('')}</ul>` : '<p class="mut">The checker finds no mistakes in the HTML and CSS. Look at the logic together.</p>'}${Object.entries(F).map(([k, v]) => `<h4>${safe(k)}</h4><pre>${paint(k, v).split('\n').map((x, i) => `<span class="ln">${i + 1}</span>${x}`).join('\n')}</pre>`).join('')}<div class="row end"><button class="btn" data-x>Close</button></div>`;
  document.body.append(d); d.showModal(); if (F['index.html']) $('iframe', d).srcdoc = build(F, 'index.html').out; on(d, 'click', '[data-x]', () => d.close()); d.addEventListener('close', () => d.remove());
}
function talk(root, student, title, sub) {
  root.innerHTML = `<div class="wrap read talk">${title}<ol class="chat" aria-live="polite"></ol><form class="compose"><textarea id="message-text" rows="2" maxlength="4000" placeholder="Write a message" aria-label="Message" required></textarea><button class="btn" aria-label="Send">${icon('send')}</button></form></div>`;
  const list = $('.chat', root), box = $('#message-text', root);
  const draw = () => { const T = thread(student); let day = ''; list.innerHTML = T.map(m => { const d = iso(new Date(m.created_at)), h = d !== day ? `<li class="day">${d === iso() ? 'Today' : nice(m.created_at)}</li>` : ''; day = d; return h + bubble(m); }).join('') || `<li class="day">${sub}</li>`; if (!document.hidden) readThread(student); requestAnimationFrame(() => scrollTo(0, document.body.scrollHeight)); };
  const send = () => { const t = box.value.trim(); if (!t) return; sendMessage(student, t); box.value = ''; draw(); };
  $('.compose', root).addEventListener('submit', e => { e.preventDefault(); send(); }); box.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey && matchMedia('(hover:hover)').matches) { e.preventDefault(); send(); } });
  on(list, 'click', '[data-code]', (e, b) => showCode(D.messages.find(m => m.id === b.dataset.code))); root.update = draw; draw();
}
const notYet = root => { root.innerHTML = `<div class="wrap read"><header class="head"><h1>Messages</h1></header><div class="empty"><h2>Messages are not switched on yet</h2><p>${D.user.role === 'tutor' ? 'Run supabase/upgrade-v3.sql in Supabase, then refresh this page.' : 'Your tutor needs to finish the update first.'}</p></div></div>`; };
export function messages(root, id) {
  if (!D.v3) return notYet(root);
  if (D.user.role === 'student') return talk(root, D.user.id, '<header class="head"><h1>Messages</h1><p>Only you and your tutor can read these.</p></header>', 'Ask your tutor anything about your lessons.');
  if (id && D.byId[id]) { const s = D.byId[id]; return talk(root, id, `<a class="back" href="#messages">${icon('left', 18)} All messages</a><header class="head line"><div class="who">${face(s)}<h1>${safe(s.full_name)}</h1></div><a class="btn quiet" href="#student-${id}">Open records</a></header>`, `Say hello to ${safe(first(s.full_name))}.`); }
  const draw = () => { root.innerHTML = `<div class="wrap read"><header class="head"><h1>Messages</h1><p>${unread() ? `${plural(unread(), 'new message')}.` : 'You have read everything.'}</p></header><ol class="rows">${[...D.roster].sort((a, b) => (thread(b.id).pop()?.created_at || '') > (thread(a.id).pop()?.created_at || '') ? 1 : -1).map(s => { const m = thread(s.id).pop(), n = unread(s.id); return `<li><a href="#messages-${s.id}">${face(s)}<span class="gr"><b>${safe(s.full_name)}</b><small>${m ? (m.sender_id === D.user.id ? 'You: ' : '') + safe(m.body) : 'No messages yet'}</small></span>${n ? `<span class="count">${n}</span>` : ''}${icon('right')}</a></li>`; }).join('')}</ol></div>`; }; root.update = draw; draw();
}
// The “Ask my tutor” button. get() returns what the student is working on right now.
export function askTutor(get) {
  const b = document.createElement('button'); b.className = 'btn quiet'; b.type = 'button'; b.innerHTML = `${icon('chat', 20)} Ask my tutor`;
  b.onclick = async () => { const c = get(), big = c.files && JSON.stringify(c.files).length > 50000; const { v, form } = await dialog(`<h3>Ask about “${safe(c.title)}”</h3><label for="ask-text">What is happening, and what did you expect?</label><textarea id="ask-text" name="t" rows="4" maxlength="2000"></textarea>${c.files && !big ? '<p class="mut">Your code goes with the message, so your tutor can run it.</p>' : ''}<div class="row end"><button class="btn quiet" data-v="">Cancel</button><button class="btn main" data-v="ok">Send</button></div>`); if (!v) return; if (!form.t.trim()) return toast('Write a few words first.', 'bad'); sendMessage(D.user.id, form.t.trim(), { ref: c.ref, title: c.title, ...(c.files && !big && { files: structuredClone(c.files) }) }); toast('Sent. The answer will be in Messages.', 'good'); };
  return b;
}
