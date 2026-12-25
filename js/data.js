// All reading and writing of learner data. Works in two modes:
//  - Supabase, when js/config.js has a URL and key
//  - Sample mode, when DEMO_MODE is true and there is no URL (nothing leaves the browser)
// Every write is applied on the device first and queued, so lessons keep working when the connection drops.
import { store, iso, addDays, uuid, toast } from './core.js';
import { courses } from './content/lessons.js';
import { quizzes } from './content/quizzes.js';
import { webLabs } from './content/web-labs.js';
import { officeLabs } from './content/office-labs.js';
import { challengeById, challenges } from './content/challenges.js';

const CFG = window.NAMIKAZE_CONFIG || {};
export const mode = CFG.SUPABASE_URL && CFG.SUPABASE_ANON_KEY ? 'live' : CFG.DEMO_MODE ? 'demo' : 'none';
export const labFor = id => webLabs[id] || officeLabs[id];
export const lessonsAll = [...courses.web.lessons, ...courses.computer.lessons];
export const lessonById = id => lessonsAll.find(l => l.id === id);
export const courseOf = u => u?.course_slug === courses.web.slug ? courses.web : courses.computer;
export const PASS = 7; // correct answers out of 10 needed to finish a lesson

export function questions(lessonId) {
  const l = lessonById(lessonId);
  return [...l.core, ...(quizzes[lessonId] || [])].map((q, i) => ({ id: `${lessonId}:${i}`, lesson: lessonId, q: q[0], options: Array.isArray(q[1]) ? q[1] : null, accept: Array.isArray(q[1]) ? null : q[1].split('|'), why: q[2] }));
}
export const questionById = id => { const [l, i] = id.split(':'); return lessonById(l) && questions(l)[+i]; };
export const answerText = q => q.options ? q.options[0] : q.accept[0];
export const isRight = (q, a) => q.options ? a === q.options[0] : q.accept.includes(String(a).trim().toLowerCase().replace(/\s+/g, ' '));

let sb = null, stateTable = true;
export const D = {
  user: null, online: navigator.onLine, upgraded: true, v3: true, // v3: the tables from upgrade-v3.sql are there
  messages: [], homework: [], notes: [],
  progress: new Set(), doneAt: {}, attempts: [], submissions: [], attendance: [], state: {},
  roster: [], byId: {},
};
const listeners = new Set();
export const onChange = fn => (listeners.add(fn), () => listeners.delete(fn));
const changed = () => listeners.forEach(f => f());

/* ---------- sign in ---------- */
export async function connect() {
  if (mode !== 'live') return null;
  const { createClient } = await import('../vendor/supabase.js');
  sb = createClient(CFG.SUPABASE_URL, CFG.SUPABASE_ANON_KEY, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } });
  const { data } = await sb.auth.getSession();
  return data?.session?.user || null;
}
export const onSignedOut = fn => sb?.auth.onAuthStateChange((e) => { if (e === 'SIGNED_OUT') fn(); });
export async function signIn(email, password) {
  const { data, error } = await sb.auth.signInWithPassword({ email, password });
  if (error) throw error;
  return data.user;
}
// If this device has a copy, open it at once and refresh it in the background.
// That makes the app start instantly on a slow connection, and start at all without one.
export async function openAccount(auth) {
  const key = 'profile:' + auth.id, copy = store.get(key);
  const fromServer = async () => {
    const { data, error } = await sb.from('profiles').select('*').eq('id', auth.id).single();
    if (error) throw Object.assign(new Error('no profile'), { network: isNetwork(error) });
    if (!['tutor', 'student'].includes(data.role)) throw new Error('no profile');
    store.set(key, data);
    const url = await avatar(data.avatar_path);
    if (background && D.user?.id !== auth.id) return false;
    D.user = { ...data, email: auth.email || '', avatar_url: url };
    await load(); return true;
  };
  const background = !!(copy && store.get('cache:' + auth.id));
  if (!background) return fromServer();
  D.user = { ...copy, email: auth.email || '' };
  if (copy.role === 'tutor') useRecords(store.get(cacheKey())); else useCopy();
  if (!navigator.onLine) { D.online = false; return; }
  fromServer().then(ok => ok && fresh('new')).catch(e => { if (e.message === 'no profile' && !e.network) fresh('gone'); else { console.warn(e); D.online = navigator.onLine; changed(); } });
}
let fresh = () => {};
export const onFresh = fn => { fresh = fn; };
export async function openDemo(id) { D.user = structuredClone(demoUsers.find(u => u.id === id)); Object.assign(D.user, demo().profiles[id] || {}, { demo: true }); await load(); }
export async function signOut() { const u = D.user; if (u && !u.demo) await flush(); if (sb && u && !u.demo) await sb.auth.signOut(); Object.assign(D, { user: null, progress: new Set(), doneAt: {}, attempts: [], submissions: [], attendance: [], state: {}, roster: [], byId: {}, messages: [], homework: [], notes: [] }); }
async function avatar(path) { if (!path || !sb) return null; try { return (await sb.storage.from('profile-avatars').createSignedUrl(path, 3600)).data?.signedUrl || null; } catch { return null; } }
const isNetwork = e => !navigator.onLine || /fetch|network|load failed|timeout/i.test(e?.message || '');

/* ---------- offline queue ---------- */
const boxKey = () => 'outbox:' + D.user.id;
export const waiting = () => D.user && !D.user.demo ? store.get(boxKey(), []).length : 0;
let flushing = null, retry = 0, tries = 0;
function send(op) {
  const q = store.get(boxKey(), []).filter(o => !(op.once && o.once === op.once));
  q.push(op); store.set(boxKey(), q); changed();
  return flush();
}
export function flush() {
  if (!D.user || D.user.demo || !sb) return Promise.resolve();
  return flushing ||= (async () => {
    await null; // Without this, an empty queue would finish before "flushing" is set and block every later save.
    const key = boxKey();
    try {
      for (let q; (q = store.get(key, [])).length;) {
        const o = q[0];
        const t = sb.from(o.table);
        const { error } = o.op === 'upsert' ? await t.upsert(o.row, { onConflict: o.on }) : o.op === 'update' ? await t.update(o.row).eq('id', o.id) : o.op === 'delete' ? await t.delete().eq('id', o.id) : await t.insert(o.row);
        if (error && isNetwork(error)) { D.online = false; break; }
        if (error && error.code !== '23505') {
          console.error('Not saved:', o.table, error);
          if (o.table === 'learner_state' && o.row.key === 'arena') D.v3 = false; // the older database does not know this key yet
          else if (o.table === 'learner_state') { stateTable = false; D.upgraded = false; } else toast(`This could not be saved: ${o.label || o.table}. Tell your tutor.`, 'bad');
        }
        D.online = true;
        const now = store.get(key, []); store.set(key, now.filter(x => x.qid !== o.qid));
      }
    } catch (e) { console.warn(e); D.online = false; }
    finally {
      flushing = null; changed();
      // The connection may return while an attempt is still failing, so look again soon instead of waiting for the next click.
      clearTimeout(retry); if (D.user && navigator.onLine && store.get(key, []).length) retry = setTimeout(flush, 1500 * Math.min(20, ++tries)); else tries = 0;
    }
  })();
}
const op = o => ({ qid: uuid(), ...o });
addEventListener('online', () => { D.online = true; changed(); flush(); });
addEventListener('offline', () => { D.online = false; changed(); });

/* ---------- loading ---------- */
const cacheKey = () => 'cache:' + D.user.id;
function remember() {
  if (D.user.role !== 'student') return;
  if (D.user.demo) { const d = demo(), u = D.user.id; Object.assign(d, { progress: { ...d.progress, [u]: D.doneAt }, state: { ...d.state, [u]: D.state } }); d.attempts = [...d.attempts.filter(a => a.user_id !== u), ...D.attempts]; d.submissions = [...d.submissions.filter(a => a.user_id !== u), ...D.submissions]; saveDemo(d); return; }
  store.set(cacheKey(), { messages: D.messages, homework: D.homework, doneAt: D.doneAt, attempts: D.attempts, submissions: D.submissions, attendance: D.attendance, state: D.state });
}
function useCopy() {
  const c = store.get(cacheKey(), {});
  Object.assign(D, { doneAt: c.doneAt || {}, attempts: c.attempts || [], submissions: c.submissions || [], attendance: c.attendance || [], state: c.state || {}, messages: c.messages || [], homework: c.homework || [] });
  D.progress = new Set(Object.keys(D.doneAt));
}
// Server rows, plus anything made on this device in the last few minutes that the reply may not include yet.
const join = (rows, mine, when) => [...mine.filter(m => Date.now() - new Date(m[when]) < 3e5 && !rows.some(r => r.id === m.id)), ...rows];
export async function load() {
  if (D.user.role === 'tutor') return loadTutor();
  if (D.user.demo) {
    const d = demo(), u = D.user.id;
    D.doneAt = d.progress[u] || {}; D.state = d.state[u] || {}; D.attempts = d.attempts.filter(a => a.user_id === u); D.submissions = d.submissions.filter(a => a.user_id === u); D.attendance = d.attendance.filter(a => a.student_id === u); D.messages = d.messages.filter(a => a.student_id === u); D.homework = d.homework.filter(a => a.student_id === u);
  } else {
    useCopy();
    await flush();
    const u = D.user.id;
    try {
      const [p, a, s, t, st, ms, hw] = await Promise.all([
        sb.from('lesson_progress').select('lesson_id,completed_at').eq('user_id', u),
        sb.from('quiz_attempts').select('*').eq('user_id', u).order('attempted_at', { ascending: false }),
        sb.from('submissions').select('*').eq('user_id', u).order('submitted_at', { ascending: false }),
        sb.from('attendance').select('*').eq('student_id', u).order('session_date', { ascending: false }),
        sb.from('learner_state').select('*').eq('user_id', u),
        sb.from('messages').select('*').eq('student_id', u).order('created_at', { ascending: false }).limit(200),
        sb.from('homework').select('*').eq('student_id', u).order('due'),
      ]);
      const queue = store.get(boxKey(), []);
      if (!p.error) { const recent = Object.entries(D.doneAt).filter(([, t]) => Date.now() - new Date(t) < 3e5); D.doneAt = Object.fromEntries([...recent, ...p.data.map(x => [x.lesson_id, x.completed_at])]); queue.filter(o => o.table === 'lesson_progress').forEach(o => D.doneAt[o.row.lesson_id] = o.row.completed_at); }
      if (!a.error) { const wait = queue.filter(o => o.table === 'quiz_attempts').map(o => o.row).filter(r => !a.data.some(x => x.id === r.id)); D.attempts = [...wait, ...join(a.data, D.attempts.filter(x => !wait.some(q => q.id === x.id)), 'attempted_at')]; }
      if (!s.error) { const wait = queue.filter(o => o.table === 'submissions' && o.op === 'insert').map(o => o.row).filter(r => !s.data.some(x => x.id === r.id)); D.submissions = [...wait, ...join(s.data, D.submissions.filter(x => !wait.some(q => q.id === x.id)), 'submitted_at')]; }
      if (!t.error) D.attendance = t.data;
      if (!ms.error) takeMessages(ms.data); else if (!isNetwork(ms.error)) D.v3 = false;
      if (!hw.error) D.homework = hw.data.map(h => ({ ...h, done_at: h.done_at || D.homework.find(x => x.id === h.id)?.done_at || null }));
      if (st.error) { if (!isNetwork(st.error)) { stateTable = false; D.upgraded = false; } }
      else for (const r of st.data) D.state[r.key] = merge(r.key, D.state[r.key], r.value);
    } catch (e) { console.warn('Working from the copy on this device', e); D.online = false; }
  }
  D.progress = new Set(Object.keys(D.doneAt)); settleHomework(); remember();
}
// The same learner may use a phone and a laptop. Join both copies so nothing is lost.
function merge(key, a, b) {
  if (!a) return b; if (!b) return a;
  if (key === 'days') return [...new Set([...a, ...b])].sort().slice(-120);
  if (key === 'labs') { const o = { ...b }; for (const k in a) o[k] = [...new Set([...(b[k] || []), ...a[k]])]; return o; }
  if (key === 'typing') {
    const runs = [...new Map([...(a.runs || []), ...(b.runs || [])].map(r => [r.t, r])).values()].sort((x, y) => x.t - y.t).slice(-60);
    return { ...b, ...(a.at > (b.at || 0) ? a : {}), runs, best: Math.max(a.best || 0, b.best || 0), fish: Math.max(a.fish || 0, b.fish || 0), level: Math.max(a.level || 0, b.level || 0), wins: Math.max(a.wins || 0, b.wins || 0), minute: Math.max(a.minute || 0, b.minute || 0), stars: Object.fromEntries([...new Set([...Object.keys(a.stars || {}), ...Object.keys(b.stars || {})])].map(k => [k, Math.max(a.stars?.[k] || 0, b.stars?.[k] || 0)])) };
  }
  if (key === 'arena') { const o = { done: { ...b.done }, tests: { ...b.tests }, rush: Math.max(a.rush || 0, b.rush || 0) }; for (const k in a.done) o.done[k] = [...new Set([...(o.done[k] || []), ...a.done[k]])]; for (const k in a.tests) o.tests[k] = Math.max(a.tests[k], o.tests[k] || 0); return o; }
  if (key === 'code' || key === 'office') { const o = { ...b }; for (const k in a) if (!b[k] || (a[k].at || 0) > (b[k].at || 0)) o[k] = a[k]; return o; }
  return (a.at || 0) > (b.at || 0) ? a : b;
}

/* ---------- student writes ---------- */
const timers = {};
export function setState(key, value, wait = 0) {
  D.state[key] = value; remember();
  if (D.user.demo || !stateTable) return;
  const u = D.user.id;
  clearTimeout(timers[key]);
  timers[key] = setTimeout(() => D.user?.id === u && send(op({ table: 'learner_state', op: 'upsert', on: 'user_id,key', once: 'state:' + key, row: { user_id: u, key, value: D.state[key], updated_at: new Date().toISOString() } })), wait);
}
export function touchDay() { const d = D.state.days || [], t = iso(); if (!d.includes(t)) setState('days', [...d, t].slice(-120)); }
export function streak(days = D.state.days || [], today = iso()) {
  const s = new Set(days); let d = s.has(today) ? today : addDays(today, -1), n = 0;
  while (s.has(d)) { n++; d = addDays(d, -1); }
  return n;
}
export function finishLesson(id) {
  if (D.progress.has(id)) return false;
  const at = new Date().toISOString(); D.progress.add(id); D.doneAt[id] = at; touchDay(); remember();
  if (!D.user.demo) send(op({ table: 'lesson_progress', op: 'upsert', on: 'user_id,lesson_id', label: 'lesson progress', row: { user_id: D.user.id, lesson_id: id, course_slug: D.user.course_slug, completed_at: at } }));
  return true;
}
export function saveAttempt(id, score, total, wrongIds) {
  const row = { id: uuid(), user_id: D.user.id, lesson_id: id, course_slug: D.user.course_slug, score, total, attempted_at: new Date().toISOString() };
  D.attempts.unshift(row);
  const r = { ...(D.state.review || {}) }, t = iso();
  for (const w of wrongIds) r[w] = { b: 0, d: t, n: (r[w]?.n || 0) + 1 };
  r.at = Date.now(); setState('review', r); touchDay(); remember();
  if (!D.user.demo) send(op({ table: 'quiz_attempts', op: 'insert', label: 'quiz score', row }));
}
export const dueReview = (r = D.state.review || {}) => Object.keys(r).filter(k => k !== 'at' && r[k].b < 3 && r[k].d <= iso() && questionById(k));
export function answerReview(id, ok) {
  const r = { ...D.state.review }, c = r[id]; if (!c) return;
  r[id] = ok ? { ...c, b: c.b + 1, d: addDays(iso(), [1, 3, 7][c.b] || 7) } : { ...c, b: 0, d: iso(), n: (c.n || 1) + 1 };
  r.at = Date.now(); setState('review', r, 400); touchDay();
}
export function doneGoals(id, s = D.state) { return new Set(s.labs?.[id] || []); }
export function goalDone(id, i) { const g = doneGoals(id); if (g.has(i)) return false; g.add(i); setState('labs', { ...(D.state.labs || {}), [id]: [...g] }, 600); touchDay(); return true; }
export function saveWork(kind, id, data) { setState(kind, { ...(D.state[kind] || {}), [id]: { data, at: Date.now() } }, 2500); }
export const loadWork = (kind, id) => D.state[kind]?.[id]?.data;
export function submitWork(id, answer) {
  const row = { id: uuid(), user_id: D.user.id, lesson_id: id, course_slug: D.user.course_slug, answer, submitted_at: new Date().toISOString() };
  D.submissions.unshift(row); touchDay(); remember();
  if (!D.user.demo) send(op({ table: 'submissions', op: 'insert', label: 'your work', row }));
}
export const best = (id, a = D.attempts) => a.filter(x => x.lesson_id === id).reduce((m, x) => Math.max(m, Math.round(x.score / x.total * 10)), -1);
export function points(done = D.progress, st = D.state, att = D.attempts) {
  const goals = Object.values(st.labs || {}).reduce((n, g) => n + g.length, 0);
  const quiz = [...new Set(att.map(a => a.lesson_id))].reduce((n, id) => n + Math.max(0, best(id, att)), 0);
  const arena = Object.values(st.arena?.done || {}).reduce((n, g) => n + g.length, 0), tests = Object.values(st.arena?.tests || {}).reduce((n, t) => n + t, 0);
  return done.size * 25 + goals * 5 + quiz * 2 + arena * 10 + tests;
}

/* ---------- challenges ---------- */
export const arenaGoals = (id, st = D.state) => new Set(st.arena?.done?.[id] || []);
export const solved = (id, st = D.state) => arenaGoals(id, st).size >= (challengeById(id)?.goals.length || 99);
export const solvedCount = (course, st = D.state) => challenges[course === courses.web ? 'web' : 'computer'].filter(c => solved(c.id, st)).length;
export function arenaDone(id, i) { const a = D.state.arena || {}, g = arenaGoals(id); if (g.has(i)) return; g.add(i); setState('arena', { ...a, done: { ...a.done, [id]: [...g] } }, 400); touchDay(); }
export function arenaBest(what, value, key) { const a = D.state.arena || {}; if (key) { if (value > (a.tests?.[key] ?? -1)) setState('arena', { ...a, tests: { ...a.tests, [key]: value } }); } else if (value > (a.rush || 0)) setState('arena', { ...a, rush: value }); touchDay(); }
export function missed(ids) { const r = { ...(D.state.review || {}) }; for (const w of ids) r[w] = { b: 0, d: iso(), n: (r[w]?.n || 0) + 1 }; r.at = Date.now(); setState('review', r); }

/* ---------- messages ---------- */
const byTime = (a, b) => a.created_at < b.created_at ? -1 : 1;
function takeMessages(rows) { const wait = store.get(boxKey(), []).filter(o => o.table === 'messages'), out = new Map(rows.map(m => [m.id, m])); for (const m of D.messages) if (!out.has(m.id) && Date.now() - new Date(m.created_at) < 3e5) out.set(m.id, m); for (const o of wait) if (o.op === 'insert') out.set(o.row.id, o.row); else if (out.get(o.id)) Object.assign(out.get(o.id), o.row); D.messages = [...out.values()].sort(byTime); }
export const thread = student => D.messages.filter(m => m.student_id === student);
export const unread = student => D.messages.filter(m => m.sender_id !== D.user?.id && !m.read_at && (!student || m.student_id === student)).length;
export function sendMessage(student, body, context = null) {
  const row = { id: uuid(), student_id: student, sender_id: D.user.id, body, context, created_at: new Date().toISOString() };
  D.messages.push(row); if (D.user.demo) { const d = demo(); d.messages.push(row); saveDemo(d); } else { remember(); send(op({ table: 'messages', op: 'insert', label: 'your message', row })); }
}
export function readThread(student) {
  const at = new Date().toISOString(), L = D.messages.filter(m => m.student_id === student && m.sender_id !== D.user.id && !m.read_at); if (!L.length) return;
  for (const m of L) { m.read_at = at; if (!D.user.demo) send(op({ table: 'messages', op: 'update', id: m.id, label: 'read mark', row: { read_at: at } })); }
  if (D.user.demo) { const d = demo(); for (const m of L) Object.assign(d.messages.find(x => x.id === m.id) || {}, { read_at: at }); saveDemo(d); } else remember();
}
// Looks for new messages while the app is open. Returns true when something new arrived.
export async function pollMessages() {
  if (!sb || !D.user || D.user.demo || !D.v3 || !navigator.onLine) return false;
  const u = D.user, n = D.messages.length; let q = sb.from('messages').select('*').order('created_at', { ascending: false }).limit(u.role === 'tutor' ? 500 : 200); if (u.role === 'student') q = q.eq('student_id', u.id);
  const { data, error } = await q; if (error || D.user?.id !== u.id) return false; takeMessages(data); remember(); return D.messages.length > n;
}

/* ---------- homework ---------- */
export const HW = { lesson: 'Finish the lesson', practice: 'Finish the practice', quiz: 'Pass the quiz', challenge: 'Solve the challenge', typing: 'Do three typing rounds', other: 'Something else' };
export const hwTitle = h => h.kind === 'other' ? h.note : h.kind === 'typing' ? HW.typing : `${HW[h.kind]}: ${h.kind === 'challenge' ? challengeById(h.ref)?.title : lessonById(h.ref)?.title}`;
export const hwLink = h => h.kind === 'challenge' ? 'challenge-' + h.ref : h.kind === 'typing' ? 'typing' : h.kind === 'other' ? '' : `lesson-${h.ref}${h.kind === 'lesson' ? '' : '-' + h.kind}`;
const hwMet = h => h.kind === 'lesson' ? D.progress.has(h.ref) : h.kind === 'practice' ? doneGoals(h.ref).size >= (labFor(h.ref)?.goals.length || 99) : h.kind === 'quiz' ? best(h.ref) >= PASS : h.kind === 'challenge' ? solved(h.ref) : h.kind === 'typing' ? (D.state.typing?.runs || []).filter(r => r.t > Date.parse(h.created_at)).length >= 3 : false;
export function tickHomework(id) { const h = D.homework.find(x => x.id === id); if (!h || h.done_at) return; h.done_at = new Date().toISOString(); touchDay(); if (D.user.demo) { const d = demo(); Object.assign(d.homework.find(x => x.id === id) || {}, { done_at: h.done_at }); saveDemo(d); } else { remember(); send(op({ table: 'homework', op: 'update', id, once: 'hw:' + id, label: 'homework', row: { done_at: h.done_at } })); } }
export function settleHomework() { let n = 0; for (const h of D.homework) if (!h.done_at && hwMet(h)) { tickHomework(h.id); n++; } return n; }
export function setHomework(student, kind, ref, note, due) {
  const row = { id: uuid(), student_id: student, kind, ref: ref || null, note: note || null, due, created_at: new Date().toISOString() };
  D.homework.push({ ...row, done_at: null }); if (D.user.demo) { const d = demo(); d.homework.push({ ...row, done_at: null }); saveDemo(d); } else send(op({ table: 'homework', op: 'insert', label: 'homework', row }));
}
export function dropHomework(id) { D.homework = D.homework.filter(h => h.id !== id); if (D.user.demo) { const d = demo(); d.homework = d.homework.filter(h => h.id !== id); saveDemo(d); } else send(op({ table: 'homework', op: 'delete', id, label: 'homework', row: {} })); }
export function saveNote(student, date, covered, next) {
  const row = { student_id: student, session_date: date, covered, next_time: next }, put = L => { const i = L.findIndex(n => n.student_id === student && n.session_date === date); i < 0 ? L.push({ ...row }) : Object.assign(L[i], row); };
  put(D.notes); if (D.user.demo) { const d = demo(); put(d.notes); saveDemo(d); } else send(op({ table: 'session_notes', op: 'upsert', on: 'student_id,session_date', once: `note:${student}:${date}`, label: 'your lesson note', row }));
}
export const notesOf = id => D.notes.filter(n => n.student_id === id).sort((a, b) => a.session_date < b.session_date ? 1 : -1);

/* ---------- account ---------- */
export async function saveProfile(name, file) {
  if (D.user.demo) { D.user.full_name = name; const d = demo(); d.profiles[D.user.id] = { full_name: name }; saveDemo(d); return; }
  let path = null; const old = D.user.avatar_path;
  if (file) {
    path = `${D.user.id}/avatar-${Date.now()}.${{ 'image/png': 'png', 'image/webp': 'webp' }[file.type] || 'jpg'}`;
    const { error } = await sb.storage.from('profile-avatars').upload(path, file, { contentType: file.type }); if (error) throw error;
  }
  const { data, error } = await sb.from('profiles').update({ full_name: name, ...(path && { avatar_path: path }) }).eq('id', D.user.id).select('*').single();
  if (error) { if (path) await sb.storage.from('profile-avatars').remove([path]); throw error; }
  if (path && old) await sb.storage.from('profile-avatars').remove([old]);
  Object.assign(D.user, data); if (path) D.user.avatar_url = await avatar(path);
  store.set('profile:' + D.user.id, data);
}
export async function changePassword(p) { const { error } = await sb.auth.updateUser({ password: p }); if (error) throw error; }

/* ---------- tutor ---------- */
async function loadTutor() {
  let R;
  if (D.user.demo) { const d = demo(); R = { students: demoUsers.filter(u => u.role === 'student').map(u => ({ ...u, ...(d.profiles[u.id] || {}) })), progress: Object.entries(d.progress).flatMap(([u, o]) => Object.entries(o).map(([l, t]) => ({ user_id: u, lesson_id: l, completed_at: t }))), attempts: d.attempts, messages: d.messages, homework: d.homework, notes: d.notes, submissions: d.submissions, attendance: d.attendance, state: Object.entries(d.state).flatMap(([u, o]) => Object.entries(o).map(([key, value]) => ({ user_id: u, key, value }))) }; }
  else {
    await flush();
    const q = await Promise.all([
      sb.from('profiles').select('*').eq('role', 'student').order('full_name'), sb.from('lesson_progress').select('user_id,lesson_id,completed_at'),
      sb.from('quiz_attempts').select('*').order('attempted_at', { ascending: false }).limit(1000), sb.from('submissions').select('*').order('submitted_at', { ascending: false }).limit(500),
      sb.from('attendance').select('*').order('session_date', { ascending: false }).limit(1000), sb.from('learner_state').select('*').in('key', ['labs', 'days', 'typing', 'review', 'arena']),
      sb.from('messages').select('*').order('created_at', { ascending: false }).limit(500), sb.from('homework').select('*').order('due').limit(500), sb.from('session_notes').select('*').order('session_date', { ascending: false }).limit(300),
    ]).catch(() => null);
    const c = store.get(cacheKey());
    if (!q || (q[0].error && isNetwork(q[0].error))) { D.online = false; R = c; if (!R) throw Object.assign(new Error('offline'), { network: true }); }
    else {
      D.upgraded = !q[5].error || isNetwork(q[5].error);
      q.slice(0, 5).forEach(x => x.error && (console.error(x.error), toast('Some records could not be loaded: ' + x.error.message, 'bad')));
      R = { students: q[0].data || [], progress: q[1].data || [], attempts: q[2].data || [], submissions: q[3].data || [], attendance: q[4].data || [], state: q[5].data || [], messages: q[6].data || [], homework: q[7].data || [], notes: q[8].data || [] };
      D.v3 = !q[6].error || isNetwork(q[6].error);
      store.set(cacheKey(), R);
      // Marks and attendance still waiting to be sent must show too.
      for (const o of store.get(boxKey(), [])) { if (o.table === 'homework') { if (o.op === 'insert') R.homework.push({ ...o.row, done_at: null }); if (o.op === 'delete') R.homework = R.homework.filter(h => h.id !== o.id); } if (o.table === 'session_notes') { R.notes = R.notes.filter(n => !(n.student_id === o.row.student_id && n.session_date === o.row.session_date)); R.notes.push(o.row); } if (o.table === 'attendance') putAttendance(R.attendance, o.row); if (o.table === 'submissions') Object.assign(R.submissions.find(s => s.id === o.id) || {}, o.row); }
      await Promise.all(R.students.map(async s => { s.avatar_url = await avatar(s.avatar_path); }));
    }
  }
  useRecords(R);
}
function useRecords(R) {
  D.roster = R.students.map(s => {
    const done = R.progress.filter(p => p.user_id === s.id), state = Object.fromEntries(R.state.filter(x => x.user_id === s.id).map(x => [x.key, x.value]));
    const attempts = R.attempts.filter(a => a.user_id === s.id), subs = R.submissions.filter(a => a.user_id === s.id), att = R.attendance.filter(a => a.student_id === s.id);
    const last = [...done.map(d => d.completed_at), ...attempts.map(a => a.attempted_at), ...subs.map(a => a.submitted_at), ...(state.days || []).map(d => d + 'T12:00')].sort().pop() || null;
    return { ...s, course: courseOf(s), done: new Set(done.map(d => d.lesson_id)), doneAt: Object.fromEntries(done.map(d => [d.lesson_id, d.completed_at])), state, attempts, submissions: subs, attendance: att, last };
  });
  D.homework = R.homework || []; D.notes = R.notes || []; if (D.user.demo) D.messages = R.messages; else takeMessages(R.messages || []);
  D.byId = Object.fromEntries(D.roster.map(s => [s.id, s])); D.submissions = R.submissions; D.attendance = R.attendance;
}
function putAttendance(list, row) { const i = list.findIndex(a => a.student_id === row.student_id && a.session_date === row.session_date); if (i < 0) list.push(row); else Object.assign(list[i], row); }
export function mark(student, date, status) {
  const row = { student_id: student, session_date: date, status, created_by: D.user.id };
  putAttendance(D.attendance, row); putAttendance(D.byId[student].attendance, row);
  if (D.user.demo) { const d = demo(); putAttendance(d.attendance, row); saveDemo(d); return; }
  send(op({ table: 'attendance', op: 'upsert', on: 'student_id,session_date', once: `att:${student}:${date}`, label: 'attendance', row }));
}
export function reviewWork(id, grade, feedback) {
  const row = { grade, feedback, reviewed_at: new Date().toISOString() };
  Object.assign(D.submissions.find(s => s.id === id), row); for (const s of D.roster) Object.assign(s.submissions.find(x => x.id === id) || {}, row);
  if (D.user.demo) { const d = demo(); Object.assign(d.submissions.find(s => s.id === id), row); saveDemo(d); return; }
  send(op({ table: 'submissions', op: 'update', id, once: 'rev:' + id, label: 'your review', row }));
}
export const nextLesson = (course, done) => course.lessons.find(l => !done.has(l.id));

/* ---------- sample data ---------- */
export const demoUsers = [
  { id: 'demo-web', full_name: 'Isata Kamara', username: 'isata', role: 'student', course_slug: 'web-development-1' },
  { id: 'demo-pc', full_name: 'Hawa Conteh', username: 'hawa', role: 'student', course_slug: 'computer-skills' },
  { id: 'demo-tutor', full_name: 'Mitchelle Namikaze', username: 'tutor', role: 'tutor', course_slug: null },
];
const saveDemo = d => store.set('demo3', d);
export const resetDemo = () => store.del('demo3');
function demo() {
  const have = store.get('demo3'); if (have) return have;
  const T = iso(), at = (n, h = 16) => new Date(addDays(T, -n) + `T${String(h).padStart(2, '0')}:20:00`).toISOString();
  const d = { messages: [], homework: [], notes: [], profiles: {}, progress: {}, attempts: [], submissions: [], attendance: [], state: {} };
  const mk = (u, slug, ids, scores, start) => {
    d.progress[u] = {}; const days = [];
    ids.forEach((id, i) => { const n = start - i * 2; d.progress[u][id] = at(n); days.push(addDays(T, -n)); d.attempts.unshift({ id: uuid(), user_id: u, lesson_id: id, course_slug: slug, score: scores[i], total: 10, attempted_at: at(n) }); d.attendance.push({ student_id: u, session_date: addDays(T, -n), status: ['present', 'present', 'late', 'present', 'absent', 'present', 'present'][i], created_by: 'demo-tutor' }); });
    d.state[u] = { days: [...new Set([...days, addDays(T, -2), addDays(T, -1)])].sort() };
  };
  mk('demo-web', 'web-development-1', ['web-01', 'web-02', 'web-03', 'web-04', 'web-05', 'web-06'], [9, 8, 10, 7, 7, 9], 13);
  mk('demo-pc', 'computer-skills', ['pc-01', 'pc-02', 'pc-03', 'pc-04'], [10, 9, 8, 7], 10);
  const all = n => [...Array(n).keys()];
  d.state['demo-web'].labs = { 'web-01': all(4), 'web-02': all(5), 'web-03': all(5), 'web-04': all(4), 'web-05': all(5), 'web-06': all(3) };
  d.state['demo-pc'].labs = { 'pc-01': all(3), 'pc-02': all(3), 'pc-03': all(5), 'pc-04': all(3) };
  d.state['demo-web'].review = { 'web-04:5': { b: 0, d: T, n: 2 }, 'web-04:7': { b: 0, d: T, n: 1 }, 'web-05:5': { b: 0, d: T, n: 2 }, 'web-05:6': { b: 1, d: T, n: 1 }, at: 1 };
  d.state['demo-pc'].review = { 'pc-04:3': { b: 0, d: T, n: 1 }, 'pc-04:7': { b: 0, d: T, n: 2 }, 'pc-03:8': { b: 1, d: T, n: 1 }, at: 1 };
  d.state['demo-pc'].typing = { best: 14, fish: 90, level: 2, wins: 1, minute: 13, stars: { t1: 3, t2: 3, t3: 2, t4: 2, t5: 1 }, at: 1, keys: { p: [9, 6], q: [5, 4], x: [6, 3], ';': [12, 5], a: [40, 1], s: [38, 2], e: [44, 2], r: [20, 2] }, runs: [[9, 6, 84], [8, 7, 86], [6, 9, 88], [5, 9, 92], [3, 11, 91], [2, 12, 94], [1, 14, 95]].map(([n, w, a]) => ({ t: Date.parse(at(n)), w, a, l: 'words' })) };
  d.submissions = [
    { id: uuid(), user_id: 'demo-pc', lesson_id: 'pc-04', course_slug: 'computer-skills', answer: 'I copied my sentence and pasted it at the end. I mixed up cut and copy at first but Ctrl + Z helped me.', submitted_at: at(3) },
    { id: uuid(), user_id: 'demo-web', lesson_id: 'web-05', course_slug: 'web-development-1', answer: 'I made my timetable with a caption and five days. The label did not work until I made the for and the id the same.', submitted_at: at(4) },
    { id: uuid(), user_id: 'demo-web', lesson_id: 'web-03', course_slug: 'web-development-1', answer: 'My About Me page has one h1, three h2 headings and two lists.', submitted_at: at(8), grade: 88, feedback: 'Clear headings, Isata. Next time, write a full sentence under each h2, not only a list.', reviewed_at: at(7) },
  ];
  const m = (s, from, n, h, body, read = true, context = null) => d.messages.push({ id: uuid(), student_id: s, sender_id: from, body, context, created_at: at(n, h), read_at: read ? at(n, h + 1) : null });
  m('demo-web', 'demo-tutor', 3, 10, 'Well done on your timetable page, Isata. Try one of the broken pages in Challenges before we meet.');
  m('demo-web', 'demo-web', 2, 17, 'OK. I finished the first one. The tag was not closed.');
  m('demo-web', 'demo-web', 1, 18, 'My heading stays black. I do not know why.', false, { ref: 'web-07', title: 'What CSS does', files: { 'index.html': '<!DOCTYPE html>\n<html lang="en">\n<head>\n  <title>CSS methods</title>\n  <style>\n    h1 {\n      colour: tomato;\n    }\n  </style>\n</head>\n<body>\n  <h1>Three ways to add CSS</h1>\n  <p>I am learning CSS.<p>\n</body>\n</html>' } });
  m('demo-pc', 'demo-tutor', 2, 9, 'Your typing is getting faster, Hawa. Keep your eyes on the screen.');
  m('demo-pc', 'demo-tutor', 1, 9, 'Next time we start formatting in Word. Bring the timetable from your classroom.', false);
  const hw = (s, kind, ref, note, n, due, done) => d.homework.push({ id: uuid(), student_id: s, kind, ref, note, due: addDays(T, due), created_at: at(n), done_at: done ? at(1) : null });
  hw('demo-web', 'challenge', 'bug-01', null, 3, 0, true); hw('demo-web', 'challenge', 'bug-05', null, 1, 2); hw('demo-web', 'practice', 'web-07', null, 1, 3);
  hw('demo-pc', 'typing', null, null, 1, 1); hw('demo-pc', 'other', null, 'Copy your class timetable on paper and bring it', 1, 2);
  d.state['demo-web'].arena = { done: { 'bug-01': [0] }, tests: { w1: 13 }, rush: 11 }; d.state['demo-pc'].arena = { done: { 'off-08': [0] }, tests: {}, rush: 7 };
  d.notes.push({ student_id: 'demo-web', session_date: addDays(T, -2), covered: 'Finished the complete page. Header, nav and footer are clear now.', next_time: 'Start CSS. Compare inline, internal and external with the same page.' }, { student_id: 'demo-pc', session_date: addDays(T, -2), covered: 'Cut, copy and paste. She mixes up cut and copy.', next_time: 'Five minutes on Ctrl + X, then formatting.' });
  saveDemo(d); return d;
}
