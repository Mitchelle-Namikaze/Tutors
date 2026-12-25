// Practise hub: challenges, word rush, week tests, badges. Also search and reading aloud.
import { $, $$, on, safe, rich, icon, plural, shuffle, toast, splash, store, iso, addDays } from '../core.js';
import { D, PASS, courseOf, best, solved, solvedCount, arenaGoals, arenaDone, arenaBest, missed, questions, answerText, isRight, dueReview, lessonById, loadWork, saveWork, labFor } from '../data.js';
import { courses } from '../content/lessons.js';
import { challenges, challengeById } from '../content/challenges.js';
import { codeLab } from '../labs/code.js';
import { goalPanel } from '../labs/frame.js';
import { askTutor } from './messages.js';
import { openTool } from './student.js';

const mine = () => challenges[courseOf(D.user) === courses.web ? 'web' : 'computer'];
const suggested = () => mine().find(c => !solved(c.id) && D.progress.has(c.after)) || mine().find(c => !solved(c.id));

export function practise(root) {
  const web = courseOf(D.user) === courses.web, L = mine(), n = solvedCount(courseOf(D.user)), s = suggested(), due = dueReview().length, A = D.state.arena || {}, B = badges(), got = B.filter(b => b.got).length, tests = Object.keys(A.tests || {}).length;
  const T = [...(web ? [['studio', 'code', 'Code studio', 'Six starter projects, or an empty page. It saves by itself.'], ['typing', 'keys', 'Typing', D.state.typing?.best ? `Your best is ${D.state.typing.best} words a minute.` : 'Learn to type code without looking.']] : [['typing', 'keys', 'Typing', D.state.typing?.best ? `Your best is ${D.state.typing.best} words a minute.` : 'A course in twelve steps, a race and a fishing game.'], ['office', 'office', 'Practice office', 'Sheet, document, slides and desktop.']]),
    ['rush', 'bolt', 'Word rush', A.rush ? `Your best is ${A.rush} words in a minute.` : 'How many words do you know in one minute?'], ['tests', 'clock', 'Week tests', tests ? `${tests} of 4 taken.` : 'Fifteen questions against the clock.'],
    ['review', 'review', 'Review', due ? `${plural(due, 'question')} ready for you.` : 'Nothing is waiting today.'], ['badges', 'medal', 'Badges', `${got} of ${B.length} earned.`]];
  root.innerHTML = `<div class="wrap"><header class="head"><h1>Practise</h1><p>Short things to do on any day, in any order.</p></header>
  ${s ? `<a class="feature" href="#challenge-${s.id}"><div><small>${web ? 'A broken page needs you' : 'A real problem needs you'}</small><h2>${safe(s.title)}</h2><p>${safe(s.story)}</p><span class="btn">${arenaGoals(s.id).size ? 'Continue' : web ? 'Repair it' : 'Solve it'}</span></div>${web ? bugArt : deskArt}</a>` : `<div class="feature"><div><h2>Every challenge solved</h2><p>All ${L.length}. That is rare. Ask your tutor for a harder one.</p></div>${web ? bugArt : deskArt}</div>`}
  <a class="note-line" href="#challenges">${icon('flag')}<span><b>All challenges</b> ${n} of ${L.length} solved</span>${icon('right')}</a>
  <ul class="tiles">${T.map(([h, i, t, d]) => `<li><a href="#${h}">${icon(i, 30)}<b>${t}</b><small>${d}</small></a></li>`).join('')}</ul></div>`;
}
const bugArt = `<svg viewBox="0 0 300 190" aria-hidden="true"><rect x="14" y="12" width="272" height="166" rx="14" fill="#fff"/><path d="M14 26q0-14 14-14h244q14 0 14 14v14H14z" fill="#0b2a5c"/><circle cx="32" cy="26" r="5" fill="#ff6a5c"/><circle cx="50" cy="26" r="5" fill="#ffd23f"/><circle cx="68" cy="26" r="5" fill="#52d6a4"/><path d="M36 62h110" stroke="#0b2a5c" stroke-width="15" stroke-linecap="round"/><path d="M36 92h180M36 112h140M36 132h166M36 152h90" stroke="#b8d3ee" stroke-width="9" stroke-linecap="round"/><g transform="translate(222 122) rotate(18)"><path d="M-30-14l-18-9M-32 2h-20M-30 18l-18 9M30-14l18-9M32 2h20M30 18l18 9" stroke="#0b2a5c" stroke-width="5" stroke-linecap="round"/><ellipse rx="30" ry="37" fill="#ff6a5c"/><path d="M0-36v72" stroke="#0b2a5c" stroke-width="4"/><circle cy="-36" r="15" fill="#0b2a5c"/><circle cx="-14" cy="-8" r="6" fill="#0b2a5c"/><circle cx="14" cy="-8" r="6" fill="#0b2a5c"/><circle cx="-12" cy="14" r="6" fill="#0b2a5c"/><circle cx="12" cy="14" r="6" fill="#0b2a5c"/></g></svg>`;
const deskArt = `<svg viewBox="0 0 300 190" aria-hidden="true"><path d="M20 78h260l-16 100H36z" fill="#8a4b28"/><path d="M28 104h244M32 130h236M35 154h230" stroke="#6d3819" stroke-width="5"/><path d="M8 40 40 8h220l32 32z" fill="#fff"/><path d="M8 40 40 8h32L54 40zM100 40l10-32h32l-6 32zM186 40l-4-32h32l10 32zM262 40 244 8h16l32 32z" fill="#ff5c9a"/><path d="M8 40h46a23 18 0 0 1-46 0zM100 40h46a23 18 0 0 1-46 0zM192 40h46a23 18 0 0 1-46 0z" fill="#ff5c9a"/><path d="M54 40h46a23 18 0 0 1-46 0zM146 40h46a23 18 0 0 1-46 0zM238 40h54a27 18 0 0 1-54 0z" fill="#fff"/><g fill="#ffb52e"><circle cx="66" cy="70" r="15"/><circle cx="92" cy="72" r="15"/><circle cx="79" cy="56" r="13"/></g><g fill="#2fa866"><ellipse cx="136" cy="72" rx="9" ry="17"/><ellipse cx="156" cy="72" rx="9" ry="17"/><ellipse cx="176" cy="72" rx="9" ry="17"/></g><g fill="#e5392f"><circle cx="212" cy="74" r="11"/><circle cx="234" cy="74" r="11"/><circle cx="223" cy="60" r="11"/></g></svg>`;

export function challengeList(root) {
  const L = mine(), web = courseOf(D.user) === courses.web;
  root.innerHTML = `<div class="wrap read"><a class="back" href="#practise">${icon('left', 18)} Practise</a><header class="head"><h1>Challenges</h1><p>${web ? 'Each page is broken. Find out why, then repair it.' : 'Everyday jobs for a computer. Use what you learned.'} ${solvedCount(courseOf(D.user))} of ${L.length} solved.</p></header><ol class="rows">${L.map((c, i) => { const ok = solved(c.id), g = arenaGoals(c.id).size; return `<li><a href="#challenge-${c.id}"><span class="seal ${ok ? 'ok' : ''}">${ok ? icon('check', 20) : i + 1}</span><span class="gr"><b>${safe(c.title)}</b><small>${ok ? safe(c.learned) : g ? `${g} of ${c.goals.length} goals done` : D.progress.has(c.after) ? 'You know enough for this one.' : `Easier after “${safe(lessonById(c.after).title)}”.`}</small></span>${icon('right')}</a></li>`; }).join('')}</ol></div>`;
}
export function challenge(root, id) {
  const c = challengeById(id), L = mine(); if (!c || !L.includes(c)) { location.hash = 'challenges'; return; }
  const done = arenaGoals(id), next = L[(L.indexOf(c) + 1) % L.length], key = 'c:' + id;
  root.innerHTML = `<div class="wrap full"><a class="back" href="#challenges">${icon('left', 18)} All challenges</a><header class="head line lh"><div><h1>${safe(c.title)}</h1><p>${safe(c.story)}</p></div></header><div class="lab-host"></div><div class="onward" ${solved(id) ? '' : 'hidden'}><div><b>Solved</b><p>${rich(c.learned)}</p></div><a class="btn big" href="#challenge-${next.id}">Next: ${safe(next.title)}</a></div><p class="skip"></p></div>`;
  const host = $('.lab-host', root), all = () => { $('.onward', root).hidden = false; splash($('.onward', root), 30); toast('Solved. 10 points for each goal.', 'good'); }, onGoal = i => arenaDone(id, i);
  if (D.v3) $('.skip', root).append(askTutor(() => ({ ref: id, title: c.title, files: lab?.files || null })));
  let lab;
  if (c.files) { lab = codeLab(host, { files: { ...c.files, ...(loadWork('code', key) || {}) }, start: c.files, noCheck: true, goals: c.goals, done, onGoal, onAll: all, onSave: f => saveWork('code', key, f) }); return lab.stop; }
  host.innerHTML = '<div class="lab office"><aside class="goals"></aside><div class="tool"></div></div>';
  const checkGoals = goalPanel($('.goals', host), c.goals, done, { onGoal, onAll: all }), t = openTool(c.kind, $('.tool', host), { ...c, saved: loadWork('office', key), onSave: d => saveWork('office', key, d), onState: s => checkGoals(s) });
  return t.stop;
}

/* ---------- Word rush ---------- */
export const vocabulary = (course, only) => { const m = new Map(); for (const l of course.lessons) if (!only || only.has(l.id)) for (const [w, d] of l.vocabulary) if (!m.has(w.toLowerCase())) m.set(w.toLowerCase(), { w, d, lesson: l.id }); return [...m.values()]; };
export function rush(root) {
  const c = courseOf(D.user), known = vocabulary(c, D.progress), words = known.length >= 8 ? known : vocabulary(c); let iv = 0;
  root.innerHTML = `<div class="wrap read"><a class="back" href="#practise">${icon('left', 18)} Practise</a><div class="rush"></div></div>`; const el = $('.rush', root);
  const intro = (extra = '') => { el.innerHTML = `<div class="q-intro">${extra || `<h1>Word rush</h1><p>Read the meaning. Tap the word. You have 60 seconds, and a wrong answer costs three.</p><p class="mut">${known.length >= 8 ? `${words.length} words from the lessons you finished.` : 'Words from all your lessons.'}</p>`}<button class="btn big" data-go>${extra ? 'Play again' : 'Start'}</button></div>`; };
  function play() {
    let end = performance.now() + 6e4, score = 0, now, last, bag = []; const bad = new Map();
    el.innerHTML = '<div class="r-top"><strong>0</strong><span class="bar"><i></i></span><time>60</time></div><h2 class="r-q"></h2><div class="opts two"></div>';
    const ask = () => { if (!bag.length) bag = shuffle(words); now = bag.pop(); if (now === last && bag.length) now = bag.pop(); last = now; $('.r-q', el).textContent = now.d; $('.opts', el).innerHTML = shuffle([now, ...shuffle(words.filter(x => x !== now && x.d !== now.d)).slice(0, 3)]).map(x => `<button class="opt" data-w="${safe(x.w)}"><span>${safe(x.w)}</span></button>`).join(''); };
    const tick = () => { const left = Math.max(0, end - performance.now()); $('time', el).textContent = Math.ceil(left / 1000); $('.bar i', el).style.width = left / 600 + '%'; if (left <= 0) stop(); };
    const stop = () => { clearInterval(iv); el.onclick = click; const was = D.state.arena?.rush || 0, rec = score > was; arenaBest('rush', score); intro(`<h1>${plural(score, 'word')}</h1><p>${rec ? 'Your best so far.' : `Your best is ${was}.`}</p>${bad.size ? `<h3>Look at these again</h3><dl class="missed">${[...bad].slice(0, 6).map(([w, d]) => `<dt>${safe(w)}</dt><dd>${safe(d)}</dd>`).join('')}</dl>` : ''}`); if (rec) splash($('h1', el)); };
    el.onclick = e => { const b = e.target.closest('[data-w]'); if (!b || b.disabled) return; if (b.dataset.w === now.w) { score++; $('.r-top strong', el).textContent = score; ask(); } else { bad.set(now.w, now.d); end -= 3000; b.classList.add('wrong'); b.disabled = true; } };
    ask(); iv = setInterval(tick, 100); tick();
  }
  const click = e => { if (e.target.closest('[data-go]')) play(); }; el.onclick = click; intro(); return () => clearInterval(iv);
}

/* ---------- Week tests ---------- */
export function tests(root, week) {
  const c = courseOf(D.user), T = D.state.arena?.tests || {}; let iv = 0;
  if (!/^[1-4]$/.test(week || '')) { root.innerHTML = `<div class="wrap read"><a class="back" href="#practise">${icon('left', 18)} Practise</a><header class="head"><h1>Week tests</h1><p>Fifteen questions, twelve minutes, no answers until the end. Just like an exam.</p></header><ol class="rows">${c.weeks.map((w, i) => { const k = 'w' + (i + 1), ready = w.lessonIds.every(id => D.progress.has(id)); return `<li><a href="#tests-${i + 1}"><span class="seal ${T[k] >= 12 ? 'ok' : ''}">${T[k] >= 12 ? icon('check', 20) : i + 1}</span><span class="gr"><b>${safe(w.title)}</b><small>${T[k] !== undefined ? `Best score ${T[k]} of 15.` : ready ? 'You finished these lessons, so you are ready.' : 'Finish the lessons of this week first, or try it now.'}</small></span>${icon('right')}</a></li>`; }).join('')}</ol></div>`; return; }
  const w = c.weeks[week - 1], qs = shuffle(w.lessonIds.flatMap(questions)).slice(0, 15), ans = [], order = qs.map(q => q.options && shuffle(q.options)); let i = 0, end = 0;
  root.innerHTML = `<div class="wrap read"><a class="back" href="#tests">${icon('left', 18)} Week tests</a><div class="test"><div class="q-intro"><h1>Week ${week}: ${safe(w.title)}</h1><p>Fifteen questions in twelve minutes. You can go back and change an answer. Your tutor sees your best score.</p><button class="btn big" data-start>Start the test</button></div></div></div>`; const el = $('.test', root);
  const keep = () => { const x = $('#test-answer', el); if (x) ans[i] = x.value; };
  const draw = () => { const q = qs[i]; el.innerHTML = `<div class="q-top"><span>Question ${i + 1} of 15</span><span class="bar"><i style="width:${ans.filter(a => a?.trim()).length / 15 * 100}%"></i></span><time></time></div><div class="q"><h2>${rich(q.q)}</h2>${q.options ? `<div class="opts">${order[i].map((o, k) => `<button class="opt ${ans[i] === o ? 'pick' : ''}" data-i="${k}" aria-pressed="${ans[i] === o}"><i>${'ABCD'[k]}</i><span>${rich(o)}</span></button>`).join('')}</div>` : `<input id="test-answer" class="big-in" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Your answer" placeholder="Type your answer" value="${safe(ans[i] || '')}">`}</div><div class="row between t-nav"><button class="btn quiet" data-by="-1" ${i ? '' : 'disabled'}>Back</button>${i < 14 ? '<button class="btn" data-by="1">Next</button>' : '<button class="btn" data-finish>Finish the test</button>'}</div>`; tick(); };
  const tick = () => { const s = Math.max(0, Math.ceil((end - Date.now()) / 1000)), t = $('.q-top time', el); if (t) { t.textContent = `${s / 60 | 0}:${String(s % 60).padStart(2, '0')}`; t.classList.toggle('bad', s < 60); } if (!s) finish(); };
  const finish = () => { clearInterval(iv); keep(); const wrong = qs.filter((q, k) => !ans[k]?.trim() || !isRight(q, ans[k])), s = 15 - wrong.length; arenaBest('tests', s, 'w' + week); missed(wrong.map(q => q.id));
    el.innerHTML = `<div class="result"><div class="score"><strong>${s}</strong><span>out of 15</span></div><div><h2>${s >= 13 ? 'Excellent' : s >= 10 ? 'Good, with a few gaps' : 'Read the lessons again, then retry'}</h2><p>${wrong.length ? 'The questions you missed are now in Review.' : 'Every answer is right.'}</p><div class="row"><a class="btn" href="#tests">All week tests</a></div></div></div><h3>By lesson</h3><ul class="bylesson">${w.lessonIds.map(id => { const n = qs.filter(q => q.lesson === id).length, ok = n - wrong.filter(q => q.lesson === id).length; return n ? `<li><a href="#lesson-${id}">${safe(lessonById(id).title)}</a><span class="bar"><i style="width:${ok / n * 100}%"></i></span><b>${ok} of ${n}</b></li>` : ''; }).join('')}</ul>${wrong.length ? `<h3>Correct answers</h3><dl class="missed">${wrong.map(q => `<dt>${rich(q.q)}</dt><dd><b>${rich(answerText(q))}</b> ${rich(q.why)}</dd>`).join('')}</dl>` : ''}`; if (s >= 13) splash($('.score', el), 34); scrollTo(0, 0); };
  on(el, 'click', '[data-start]', () => { end = Date.now() + 72e4; iv = setInterval(tick, 500); draw(); }); on(el, 'click', '.opt', (e, b) => { ans[i] = order[i][b.dataset.i]; $$('.opt', el).forEach(x => { x.classList.toggle('pick', x === b); x.setAttribute('aria-pressed', x === b); }); });
  on(el, 'click', '[data-by]', (e, b) => { keep(); i += +b.dataset.by; draw(); }); on(el, 'keydown', '#test-answer', e => { if (e.key === 'Enter') { keep(); if (i < 14) { i++; draw(); } } });
  on(el, 'click', '[data-finish]', () => { keep(); const n = 15 - ans.filter(a => a?.trim()).length; if (n && !el.dataset.sure) { el.dataset.sure = 1; toast(`${plural(n, 'question')} still empty. Press Finish again to hand in anyway.`, 'bad'); return; } finish(); });
  return () => clearInterval(iv);
}

/* ---------- Badges ---------- */
const longest = days => { let m = 0, n = 0, p = ''; for (const d of [...days].sort()) { n = p && addDays(p, 1) === d ? n + 1 : 1; m = Math.max(m, n); p = d; } return m; };
export function badges(s = D) {
  const c = courseOf(D.user), st = s.state, A = st.arena || {}, web = c === courses.web, first3 = c.weeks[0].lessonIds.every(id => s.progress.has(id)), n = solvedCount(c, st), all = challenges[web ? 'web' : 'computer'].length, run = longest(st.days || []), hw = D.homework.filter(h => h.done_at).length;
  const back = [...new Set(s.attempts.map(a => a.lesson_id))].some(id => best(id, s.attempts) >= PASS && s.attempts.some(a => a.lesson_id === id && a.score / a.total * 10 < PASS)), own = Object.keys(st.code || {}).filter(k => k.startsWith('my:')).length, wpm = st.typing?.best || 0, B = (id, ic, name, text, have, need) => ({ id, ic, name, text, have: Math.min(have, need), need, got: have >= need });
  return [B('first', 'map', 'First wave', 'Finish your first lesson', s.progress.size, 1), B('week', 'calendar', 'One week in', 'Finish every lesson of week 1', c.weeks[0].lessonIds.filter(id => s.progress.has(id)).length, 3), B('half', 'flag', 'Halfway', 'Finish six lessons', s.progress.size, 6), B('all', 'medal', 'Course complete', 'Finish all twelve lessons', s.progress.size, 12),
    B('ten', 'check', 'Perfect ten', 'Get every question right in a quiz', Math.max(0, ...s.attempts.map(a => Math.round(a.score / a.total * 10))), 10), B('back', 'review', 'Comeback', 'Pass a quiz that you did not pass before', back ? 1 : 0, 1), B('days', 'sun', 'Five in a row', 'Practise on five days in a row', run, 5), B('home', 'home', 'Homework done', 'Finish five pieces of homework', hw, 5),
    B('five', 'bolt', 'Problem solver', 'Solve three challenges', n, 3), B('every', 'medal', 'Nothing left', `Solve all ${all} challenges`, n, all), B('word', 'office', 'Word master', 'Reach 20 in word rush', A.rush || 0, 20), web ? B('own', 'code', 'My own idea', 'Build three projects in the studio', own, 3) : B('fast', 'keys', 'Quick fingers', 'Type 25 words a minute', wpm, 25)];
}
export function badgePage(root) {
  const B = badges(), got = B.filter(b => b.got).length;
  root.innerHTML = `<div class="wrap"><a class="back" href="#practise">${icon('left', 18)} Practise</a><header class="head"><h1>Badges</h1><p>${got} of ${B.length} earned.</p></header><ul class="badges">${B.map(b => `<li class="${b.got ? 'got' : ''}"><span class="medal">${icon(b.ic, 38)}</span><b>${b.name}</b><small>${b.text}</small>${b.got ? '' : `<span class="bar"><i style="width:${b.have / b.need * 100}%"></i></span><small>${b.have} of ${b.need}</small>`}</li>`).join('')}</ul></div>`;
}
export function newBadges() { const k = 'badges:' + D.user.id, had = store.get(k), now = badges().filter(b => b.got).map(b => b.id); if (!had || now.some(x => !had.includes(x))) store.set(k, [...new Set([...(had || []), ...now])]); if (!had) return; const fresh = badges().filter(b => b.got && !had.includes(b.id)); if (fresh.length) toast(fresh.length > 1 ? `${fresh.length} new badges. See them in Practise.` : `New badge: ${fresh[0].name}`, 'good'); }

/* ---------- Search ---------- */
export function search() {
  const list = D.user.role === 'tutor' ? Object.values(courses) : [courseOf(D.user)], tutor = D.user.role === 'tutor', words = list.flatMap(c => vocabulary(c)).sort((a, b) => a.w.localeCompare(b.w)), link = id => tutor ? `#teach-${id}` : `#lesson-${id}`;
  const parts = list.flatMap(c => c.lessons.flatMap(l => [{ t: l.title, x: l.summary, l }, ...l.sections.map(s => ({ t: s.heading, x: [s.text, ...(s.points || [])].filter(Boolean).join(' '), l }))]));
  const d = document.createElement('dialog'); d.className = 'dlg wide find'; d.innerHTML = `<div class="find-top">${icon('search')}<input id="find-text" type="search" placeholder="Search lessons and words" autocomplete="off" aria-label="Search"><button class="iconbtn" data-x aria-label="Close">${icon('x')}</button></div><div class="find-out"></div>`; document.body.append(d); d.showModal();
  const hi = (t, q) => { const i = q ? t.toLowerCase().indexOf(q) : -1; if (i < 0) return safe(t.slice(0, 130)) + (t.length > 130 ? '…' : ''); const a = Math.max(0, i - 50); return (a ? '…' : '') + safe(t.slice(a, i)) + `<mark>${safe(t.slice(i, i + q.length))}</mark>` + safe(t.slice(i + q.length, i + q.length + 80)) + (t.length > i + q.length + 80 ? '…' : ''); };
  const draw = () => { const q = $('#find-text', d).value.trim().toLowerCase(), W = words.filter(w => !q || w.w.toLowerCase().includes(q) || (q.length > 3 && w.d.toLowerCase().includes(q))).slice(0, q ? 6 : 200), P = q.length > 1 ? parts.filter(p => p.t.toLowerCase().includes(q) || p.x.toLowerCase().includes(q)).sort((a, b) => b.t.toLowerCase().includes(q) - a.t.toLowerCase().includes(q)).slice(0, 12) : [];
    $('.find-out', d).innerHTML = (W.length ? `<h3>${q ? 'Words' : `All ${words.length} words, A to Z`}</h3><dl>${W.map(w => `<dt>${hi(w.w, q)}</dt><dd>${hi(w.d, q)}</dd>`).join('')}</dl>` : '') + (P.length ? `<h3>In the lessons</h3><ul>${P.map(p => `<li><a href="${link(p.l.id)}"><b>${hi(p.t, q)}</b><small>${safe(p.l.title)}</small><span>${hi(p.x, q)}</span></a></li>`).join('')}</ul>` : '') || `<p class="mut">Nothing found for “${safe(q)}”. Try one shorter word.</p>`; };
  $('#find-text', d).addEventListener('input', draw); on(d, 'click', 'a', () => d.close()); on(d, 'click', '[data-x]', () => d.close()); d.addEventListener('click', e => { if (e.target === d) d.close(); }); d.addEventListener('close', () => d.remove()); draw();
}

/* ---------- Reading aloud ---------- */
export function reader(article, button) {
  const S = window.speechSynthesis; if (!S || !window.SpeechSynthesisUtterance) { button.hidden = true; return () => {}; }
  let on = false; const parts = $$('section', article).filter(s => !s.querySelector('.sample,.cards')).flatMap(s => [...s.querySelectorAll('h2,p,li')]);
  const off = () => { on = false; S.cancel(); parts.forEach(p => p.classList.remove('said')); button.innerHTML = `${icon('sound', 20)} Read to me`; };
  const say = i => { if (!on || i >= parts.length) return off(); parts.forEach((p, k) => p.classList.toggle('said', k === i)); parts[i].scrollIntoView({ block: 'center', behavior: 'smooth' }); const u = new SpeechSynthesisUtterance(parts[i].textContent.replace(/[<>]/g, ' ')); u.lang = 'en-GB'; u.rate = .92; u.onend = () => say(i + 1); u.onerror = () => { if (on) { off(); toast('This device could not read aloud.', 'bad'); } }; S.speak(u); };
  button.onclick = () => { if (on) return off(); on = true; button.innerHTML = `${icon('x', 20)} Stop reading`; say(0); }; off(); return off;
}
