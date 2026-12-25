// Starts the app: sign in, navigation and page changes. Pages live in js/views, practice tools in js/labs.
import { $, $$, on, safe, icon, store, theme, toggleTheme, toast, dialog, first } from './core.js';
import { D, mode, connect, signIn, openAccount, openDemo, signOut, onSignedOut, onChange, onFresh, waiting, flush, load, dueReview, touchDay, setState, demoUsers, resetDemo } from './data.js';
import * as S from './views/student.js';
import * as T from './views/tutor.js';
import { account } from './views/account.js';
import { face } from './views/tutor.js';
import * as P from './views/practise.js';
import { messages } from './views/messages.js';
import { plan } from './views/plan.js';
import { typing } from './views/typing.js';
import { unread, pollMessages } from './data.js';

let stop = null;
const NAV = () => D.user.role === 'tutor'
  ? [['today', 'home', 'Today'], ['students', 'users', 'Students'], ['attendance', 'calendar', 'Attendance'], ['messages', 'chat', 'Messages', unread()], ['reviews', 'work', 'Reviews', D.submissions.filter(s => !s.feedback && s.grade == null).length], ['teach', 'teach', 'Teach']]
  : [['home', 'home', 'Home'], ['lessons', 'map', 'Lessons'], ['practise', 'bolt', 'Practise', dueReview().length], ['messages', 'chat', 'Messages', unread()], ['work', 'work', 'My work']];

function chrome(page) {
  const n = NAV(), at = { lesson: 'lessons', student: 'students', certificate: 'lessons', plan: 'today', ...Object.fromEntries(['studio', 'typing', 'office', 'review', 'challenges', 'challenge', 'rush', 'tests', 'badges'].map(k => [k, 'practise'])) }[page] || page;
  $('#nav').innerHTML = `<a class="mark" href="#${n[0][0]}" aria-label="Namikaze Tutors, home"><img src="./assets/mark.png" alt=""></a>` + n.map(([id, ic, t, c]) => `<a href="#${id}" class="${id === at ? 'on' : ''}" ${id === at ? 'aria-current="page"' : ''}>${icon(ic, 24)}<span>${t}</span>${c ? `<em>${c}</em>` : ''}</a>`).join('');
  $('#me').innerHTML = face(D.user) + `<span>${safe(first(D.user.full_name))}</span>`; sync();
}
function sync() {
  const el = $('#sync'); if (!el || !D.user) return; const w = waiting();
  el.hidden = D.user.demo ? false : D.online && !w; el.className = D.user.demo ? 'sample' : D.online ? '' : 'off';
  el.textContent = D.user.demo ? 'Sample data' : !D.online ? (w ? `Offline, ${w} saved here` : 'Offline') : 'Saving…';
}
function go() {
  if (!D.user) return;
  const h = location.hash.slice(1), tutor = D.user.role === 'tutor', start = tutor ? 'today' : 'home';
  stop?.(); stop = null; $$('dialog').forEach(d => d.close?.());
  const old = $('#page'), el = old.cloneNode(false); old.replaceWith(el); let m, page = h.split('-')[0] || start;
  try {
    if (page === 'account') account(el, { refresh: () => chrome('account'), leave });
    else if (page === 'messages') messages(el, h.slice(9));
    else if (tutor) {
      if (h.startsWith('plan-')) stop = plan(el, h.slice(5)); else
      if ((m = h.match(/^teach-((?:web|pc)-\d\d)$/))) { T.teach(el); stop = T.present(m[1]); }
      else if ((m = h.match(/^student-(.+)$/))) stop = T.student(el, m[1]);
      else { if (!['today', 'students', 'attendance', 'reviews', 'teach'].includes(page)) page = start; stop = T[page](el); }
    } else if ((m = h.match(/^lesson-((?:web|pc)-\d\d)(?:-(practice|quiz|hand-in))?$/))) stop = S.lesson(el, m[1], m[2]);
    else if (page === 'practise') P.practise(el); else if (page === 'challenges') P.challengeList(el); else if (page === 'challenge') stop = P.challenge(el, h.slice(10)); else if (page === 'rush') stop = P.rush(el); else if (page === 'tests') stop = P.tests(el, h.split('-')[1]); else if (page === 'badges') P.badgePage(el); else if (page === 'typing') stop = typing(el, h.split('-')[1], h.split('-')[2]);
    else { if (!['home', 'lessons', 'studio', 'typing', 'office', 'review', 'work', 'certificate'].includes(page)) page = start; stop = S[page](el, h.split('-')[1]); }
  } catch (e) { console.error(e); el.innerHTML = `<div class="wrap read"><div class="empty"><h2>This page did not open</h2><p>Go back to the start and try again. If it happens twice, tell your tutor what you pressed.</p><a class="btn" href="#${start}">Back to the start</a></div></div>`; }
  if (typeof stop !== 'function') stop = null;
  chrome(page); document.title = `${$('h1', el)?.textContent || 'Namikaze Tutors'} | Namikaze Tutors`; { const t = $('.steps', el), o = $('.steps .on', el); if (t && o) t.scrollLeft = o.offsetLeft - 60; } if (page !== 'messages') scrollTo(0, 0); el.focus({ preventScroll: true }); if (!tutor) P.newBadges();
}
addEventListener('hashchange', go);

async function enter() {
  const web = D.user.course_slug === 'web-development-1'; document.documentElement.dataset.look = D.user.role === 'tutor' ? 'tutor' : web ? 'ocean' : 'bloom';
  if (!store.get('theme2')) theme(D.user.role === 'student' && web ? 'dark' : 'light'); else theme(store.get('theme2'));
  if (D.user.role === 'student') { const o = +store.get('typing-best:' + D.user.id, 0); if (o > (D.state.typing?.best || 0)) setState('typing', { ...(D.state.typing || {}), best: o, at: Date.now() }); }
  $('#login').hidden = true; $('#shell').hidden = false; go();
}
async function leave() {
  if (waiting() && !D.user.demo) { await flush(); if (waiting()) { const { v } = await dialog(`<h3>Some work is not sent yet</h3><p>${waiting()} changes are saved only on this device. They will be sent the next time you sign in here.</p><div class="row end"><button class="btn quiet" data-v="">Stay</button><button class="btn main" data-v="ok">Sign out</button></div>`); if (!v) return; } }
  stop?.(); stop = null; await signOut(); showLogin();
}
const leaveNow = async msg => { stop?.(); stop = null; await signOut(); showLogin(msg); };
function showLogin(msg = '') { $('#shell').hidden = true; $('#login').hidden = false; document.documentElement.dataset.look = 'ocean'; theme(store.get('theme2', 'dark')); try { if (location.hash) history.replaceState(null, '', location.pathname + location.search); } catch { /* embedded page */ } say(msg); }
const say = (t, ok) => { const e = $('#login-msg'); e.textContent = t; e.className = ok ? '' : 'bad'; };

async function start() {
  if (mode === 'demo') {
    $('#demo').hidden = false; $('#login-form').hidden = true; $('#login-lead').textContent = 'Choose who you want to be. Everything here is sample data.';
    $('#demo').innerHTML = demoUsers.map(u => `<button data-demo="${u.id}">${face(u)}<span><b>${safe(u.full_name)}</b><small>${u.role === 'tutor' ? 'Tutor' : u.course_slug === 'computer-skills' ? 'JSS1 student, Computer Skills' : 'SSS1 student, Web Design'}</small></span>${icon('right')}</button>`).join('') + `<button class="link" data-reset>Start the sample again</button>`;
    on($('#demo'), 'click', '[data-demo]', async (e, b) => { await openDemo(b.dataset.demo); touchIfStudent(); enter(); }); on($('#demo'), 'click', '[data-reset]', () => { resetDemo(); toast('Sample data is back to the start'); });
  }
  on(document, 'click', '[data-theme-toggle]', () => { toggleTheme(); }); on(document, 'click', '[data-peek]', (e, b) => { const i = $('#password'); i.type = i.type === 'password' ? 'text' : 'password'; b.textContent = i.type === 'password' ? 'Show' : 'Hide'; });
  onChange(sync); document.documentElement.dataset.size = store.get('size', '');
  on(document, 'click', '[data-find]', () => P.search());
  document.addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k' && D.user && !$('dialog')) { e.preventDefault(); P.search(); } });
  setInterval(async () => { if (document.hidden || !(await pollMessages())) return; const page = location.hash.slice(1).split('-')[0]; if (page === 'messages') $('#page').update?.(); else if (unread()) toast('You have a new message'); chrome(page || (D.user.role === 'tutor' ? 'today' : 'home')); }, 25000);
  // Newer records arrived. Redraw pages that only show information, never one the person is working in.
  onFresh(what => {
    if (what === 'gone') return leaveNow('Your tutor has not connected your account to a course yet.');
    const page = location.hash.slice(1).split('-')[0]; if (['', 'home', 'lessons', 'work', 'today', 'students', 'teach', 'practise', 'messages'].includes(page) && !$('dialog')) { const y = scrollY; go(); scrollTo(0, y); } else chrome(page);
  });
  $('#login-form').addEventListener('submit', async e => {
    e.preventDefault(); const b = $('button[type=submit]', e.target); if (mode === 'none') return say('This site is not connected yet. Add the Supabase URL and key in js/config.js.');
    b.disabled = true; say('Signing in…', true);
    try { await ready; const u = await signIn($('#email').value.trim().toLowerCase(), $('#password').value); await openAccount(u); $('#password').value = ''; await enter(); }
    catch (x) { console.error(x); say(/invalid login/i.test(x.message) ? 'That email and password do not match. Check both, or ask your tutor.' : x.message === 'no profile' && !x.network ? 'Your sign-in works, but your tutor has not connected your account to a course yet.' : /fetch|network|offline|failed/i.test(x.message) || x.network ? 'There is no connection. Check your internet and try again.' : x.message); if (x.message === 'no profile' && !x.network) await signOut().catch(() => {}); }
    b.disabled = false;
  });
  const ready = connect().catch(e => { console.error(e); say('The sign-in service did not load. Check your connection and refresh.'); return null; });
  const user = await Promise.race([ready, new Promise(r => setTimeout(r, 6000))]);
  if (user) { try { await openAccount(user); await enter(); } catch (e) { console.error(e); showLogin(e.network ? 'There is no connection. Connect once to open your lessons.' : ''); } } else showLogin($('#login-msg').textContent);
  onSignedOut(() => { if (D.user && !D.user.demo) { stop?.(); D.user = null; showLogin('You have been signed out.'); } });
  const shown = performance.now(); setTimeout(() => { document.body.classList.add('ready'); setTimeout(() => $('#splash')?.remove(), 900); }, Math.max(0, 1500 - shown)); // long enough to see, never longer than loading needs
}
const touchIfStudent = () => { if (D.user.role === 'student') touchDay(); };
// Coming back to an open tab: send waiting work, and refresh the tutor's records.
document.addEventListener('visibilitychange', async () => { if (document.hidden || !D.user || D.user.demo) return; await flush(); if (D.user?.role === 'tutor' && /^#?(today|students)?$/.test(location.hash)) { await load().catch(() => {}); go(); } });
if ('serviceWorker' in navigator && location.protocol.startsWith('http') && mode !== 'demo') {
  const had = navigator.serviceWorker.controller; navigator.serviceWorker.register('./sw.js').catch(e => console.warn('Offline mode is not available', e));
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (had) toast('The app was updated. Refresh to use the new version.'); });
}
window.__started = true; start();
