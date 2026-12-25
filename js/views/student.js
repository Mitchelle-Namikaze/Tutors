import { $, $$, on, safe, rich, icon, first, plural, nice, ago, iso, addDays, shuffle, toast, splash, store, dialog, download } from '../core.js';
import { D, PASS, courseOf, labFor, questions, questionById, answerText, isRight, dueReview, answerReview, doneGoals, goalDone, saveWork, loadWork, saveAttempt, finishLesson, best, points, streak, submitWork, nextLesson, setState, touchDay, lessonById } from '../data.js';
import { waveMap } from './wave.js';
import { codeLab, paint } from '../labs/code.js';
import { playgroundFiles, snippets } from '../content/web-labs.js';
import { goalPanel } from '../labs/frame.js';
import { sheetLab } from '../labs/sheet.js';
import { docLab } from '../labs/doc.js';
import { slidesLab } from '../labs/slides.js';
import { desktopLab } from '../labs/desktop.js';
import { computerLab } from '../labs/computer.js';
import { trainer } from '../labs/typing.js';
import { saveRound } from './typing.js';
import { reader } from './practise.js';
import { askTutor } from './messages.js';
import { hwTitle, hwLink, tickHomework, settleHomework, unread } from '../data.js';
import { oneFile, build } from '../labs/code.js';
import { starters, reference } from '../content/studio.js';
import { copy } from '../core.js';

const isWeb = () => D.user.course_slug === 'web-development-1';
const centre = root => { const m = $('.wavemap', root), b = $('.buoy.me', root) || $$('.buoy', root).pop(); if (m && b) m.scrollLeft = b.offsetLeft - m.clientWidth / 2; };
const framed = (() => { try { return self !== top; } catch { return true; } })();

/* ---------- Home ---------- */
export function home(root) {
  settleHomework();
  const c = courseOf(D.user), next = nextLesson(c, D.progress), due = dueReview().length, st = streak(), h = new Date().getHours();
  const lab = next && labFor(next.id), g = next && doneGoals(next.id).size, sc = next ? best(next.id) : -1;
  const step = !next ? '' : g < (lab?.goals.length || 0) && g > 0 ? 'practice' : g ? 'quiz' : 'notes';
  const fb = D.submissions.filter(s => (s.feedback || s.grade != null) && !(store.get('seen:' + D.user.id, [])).includes(s.id));
  const hw = D.homework.filter(h => !h.done_at || h.done_at.slice(0, 10) === iso()).sort((a, b) => !!a.done_at - !!b.done_at || (a.due < b.due ? -1 : 1)), msg = unread();
  const mine = isWeb() && Object.entries(D.state.code || {}).filter(([, v]) => v?.data?.['index.html']).sort((a, b) => b[1].at - a[1].at)[0];
  const week = Array.from({ length: 7 }, (_, i) => addDays(iso(), i - 6)), days = new Set(D.state.days || []);
  root.innerHTML = `<section class="hero"><span class="sunball"></span><svg class="scene-bg" viewBox="0 0 1320 330" preserveAspectRatio="none" aria-hidden="true"><path class="hill" d="M0 190C120 60 210 40 330 120S520 190 640 96S860 20 980 110S1200 150 1320 60V330H0z"/><path class="hill2" d="M0 210C160 130 260 150 420 190S700 120 840 170S1120 190 1320 130V330H0z"/></svg><div class="hero-in"><div><h1>${h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening'}, ${safe(first(D.user.full_name))}</h1>
    <p>${next ? `Next is lesson ${c.lessons.indexOf(next) + 1}: ${safe(next.title)}.` : 'You finished all twelve lessons. Your certificate is ready.'}</p></div>
    ${next ? `<a class="btn big" href="#lesson-${next.id}${step === 'notes' ? '' : '-' + step}">${step === 'notes' ? 'Start the lesson' : step === 'practice' ? 'Continue practising' : 'Take the quiz'}</a>` : `<a class="btn big" href="#certificate">See my certificate</a>`}</div>${waveMap(c, D.progress)}</section>
  <div class="wrap">
    ${fb.length ? `<a class="note-line good" href="#work">${icon('bell')}<span><b>Your tutor replied</b> about ${safe(lessonById(fb[0].lesson_id)?.title || 'your work')}. Read the feedback.</span>${icon('right')}</a>` : ''}
    ${msg ? `<a class="note-line good" href="#messages">${icon('chat')}<span><b>${plural(msg, 'new message')}</b> from your tutor.</span>${icon('right')}</a>` : ''}
    ${hw.length ? `<section class="block hwhome"><h2>Homework</h2><ul class="hwlist">${hw.map(h => `<li class="${h.done_at ? 'ok' : ''}"><span class="tick">${h.done_at ? icon('check', 16) : ''}</span><span><b>${safe(hwTitle(h))}</b><small class="${!h.done_at && h.due < iso() ? 'bad' : ''}">${h.done_at ? 'Done' : h.due < iso() ? 'This is late' : h.due === iso() ? 'For today' : 'For ' + nice(h.due)}</small></span>${h.done_at ? '' : h.kind === 'other' ? `<button class="btn quiet small" data-tick="${h.id}">I did it</button>` : `<a class="btn small" href="#${hwLink(h)}">Start</a>`}</li>`).join('')}</ul></section>` : ''}
    <div class="duo">
      <section class="block"><h2>Today</h2><ul class="todo">
        ${next ? `<li><a href="#lesson-${next.id}">${icon('map')}<span><b>${safe(next.title)}</b><small>${sc >= 0 ? `Best quiz score ${sc} of 10. You need ${PASS} to finish.` : safe(next.summary)}</small></span>${icon('right')}</a></li>` : ''}
        <li><a href="#review">${icon('review')}<span><b>${due ? `Review ${plural(due, 'question')}` : 'Review is clear'}</b><small>${due ? 'These are questions you missed. They come back until you know them.' : 'Questions you miss in a quiz will come back here.'}</small></span>${icon('right')}</a></li>
        ${isWeb() ? `<li><a href="#studio">${icon('code')}<span><b>Build anything</b><small>Open the code studio and try your own idea.</small></span>${icon('right')}</a></li>` : `<li><a href="#typing">${icon('keys')}<span><b>Ten minutes of typing</b><small>${D.state.typing?.best ? `Your best is ${D.state.typing.best} words a minute.` : 'Start with the home row.'}</small></span>${icon('right')}</a></li>`}
      </ul></section>
      <section class="block"><h2>Your progress</h2><div class="nums"><div><strong>${D.progress.size}<small>/12</small></strong><span>lessons finished</span></div><div><strong>${points()}</strong><span>points</span></div><div><strong>${st}</strong><span>${st === 1 ? 'day' : 'days'} in a row</span></div></div>
        <div class="week" aria-label="Days you practised this week">${week.map(d => `<div class="${days.has(d) ? 'on' : ''}"><i>${days.has(d) ? icon('check', 16) : ''}</i><span>${new Date(d + 'T12:00').toLocaleDateString('en-GB', { weekday: 'short' })}</span></div>`).join('')}</div></section>
    </div>
    ${mine ? `<section class="mypage"><div><h2>Your latest page</h2><p>${safe(mine[0].startsWith('my:') ? mine[0].slice(3) : lessonById(mine[0].replace(/^c:.*/, ''))?.title || 'A challenge')}</p><a class="btn" href="#${mine[0].startsWith('my:') ? 'studio' : mine[0].startsWith('c:') ? 'challenge-' + mine[0].slice(2) : `lesson-${mine[0]}-practice`}">Keep building</a></div><div class="thumb"><iframe title="Your latest page" sandbox="allow-scripts" tabindex="-1"></iframe></div></section>` : ''}
  </div>`;
  if (mine) $('.thumb iframe', root).srcdoc = build(mine[1].data, 'index.html').out;
  centre(root); on(root, 'click', '[data-tick]', (e, b) => { tickHomework(b.dataset.tick); splash(b); const n = root.cloneNode(false); root.replaceWith(n); home(n); });
}

/* ---------- Lessons ---------- */
export function lessons(root) {
  const c = courseOf(D.user);
  root.innerHTML = `<div class="wrap"><header class="head"><h1>${safe(c.title)}</h1><p>${safe(c.description)} Finish a lesson by scoring ${PASS} out of 10 in its quiz.</p></header>
  ${c.weeks.map((w, i) => `<section class="weekset"><div class="wk"><h2>Week ${i + 1}</h2><p><b>${safe(w.title)}</b> ${safe(w.theme)}</p></div><ol class="rows">${w.lessonIds.map(id => { const l = lessonById(id), ok = D.progress.has(id), g = doneGoals(id).size, G = labFor(id)?.goals.length || 0, s = best(id); return `<li><a href="#lesson-${id}"><span class="seal ${ok ? 'ok' : ''}">${ok ? icon('check', 20) : c.lessons.indexOf(l) + 1}</span><span class="gr"><b>${safe(l.title)}</b><small>${safe(l.summary)}</small></span><span class="mini">${g ? `<em>Practice ${g}/${G}</em>` : ''}${s >= 0 ? `<em>Quiz ${s}/10</em>` : ''}</span>${icon('right')}</a></li>`; }).join('')}</ol></section>`).join('')}</div>`;
}

export const sectionHtml = s => `<section><h2>${safe(s.heading)}</h2>${s.text ? `<p>${rich(s.text)}</p>` : ''}${s.points ? `<ul>${s.points.map(p => { const m = p.match(/^([^:.]{2,34}):\s(.+)$/); return `<li>${m && !/[<=]/.test(m[1]) ? `<b>${safe(m[1])}:</b> ${rich(m[2])}` : rich(p)}</li>`; }).join('')}</ul>` : ''}</section>`;
export function lesson(root, id, step = 'notes') {
  const c = courseOf(D.user), l = c.lessons.find(x => x.id === id); if (!l) { location.hash = 'lessons'; return; }
  const lab = labFor(id), done = doneGoals(id), n = c.lessons.indexOf(l), steps = [['notes', 'Notes'], ['practice', 'Practice'], ['quiz', 'Quiz'], ['hand-in', 'Hand in']], b = best(id);
  const state = { notes: D.progress.has(id) || done.size > 0, practice: done.size === lab.goals.length, quiz: b >= PASS || D.progress.has(id), 'hand-in': D.submissions.some(s => s.lesson_id === id) };
  root.innerHTML = `<div class="wrap ${step === 'practice' ? 'full' : 'read'}"><a class="back" href="#lessons">${icon('left', 18)} All lessons</a><header class="head lh"><div><h1>${safe(l.title)}</h1>${step === 'notes' ? `<p>${safe(l.summary)}</p>` : ''}</div>${D.progress.has(id) ? `<span class="stamp" title="Finished">Finished</span>` : ''}</header>
    <nav class="steps" aria-label="Lesson steps">${steps.map(([k, t]) => `<a href="#lesson-${id}${k === 'notes' ? '' : '-' + k}" class="${k === step ? 'on' : ''} ${state[k] ? 'ok' : ''}" ${k === step ? 'aria-current="step"' : ''}>${state[k] ? icon('check', 16) : ''}${t}</a>`).join('')}</nav><div class="step"></div></div>`;
  const el = $('.step', root);
  if (step === 'notes') {
    el.innerHTML = `<button class="btn quiet readme"></button><article class="notes">${l.sections.map(sectionHtml).join('')}
      ${l.code ? `<section><h2>${isWeb() ? 'See it in code' : 'Remember this picture'}</h2><div class="sample"><pre>${isWeb() ? paint(l.week === 4 && n > 9 ? 'a.html' : 'a.html', l.code) : safe(l.code)}</pre></div></section>` : ''}
      <section><h2>Words to know</h2><p class="mut">Say what the word means, then turn the card over to check.</p><div class="cards">${l.vocabulary.map(([w, m]) => `<button class="flip-card" aria-label="${safe(w)}. Turn over"><span class="a">${safe(w)}</span><span class="b">${safe(m)}</span></button>`).join('')}</div></section></article>
      <div class="onward"><div><b>Now do it yourself</b><p>${safe(lab.title)}. ${plural(lab.goals.length, 'goal')}, checked as you work.</p></div><a class="btn big" href="#lesson-${id}-practice">Start practice</a></div>`;
    on(el, 'click', '.flip-card', (e, k) => k.classList.toggle('on')); return reader($('.notes', el), $('.readme', el));
  }
  if (step === 'practice') return practice(el, id, lab, done, n);
  if (step === 'quiz') return quiz(el, l, c);
  return handIn(el, l);
}

function practice(el, id, lab, done) {
  el.innerHTML = `<p class="lead">${safe(lab.intro)}</p><div class="lab-host"></div><div class="onward" ${done.size === lab.goals.length ? '' : 'hidden'}><div><b>All goals done</b><p>Now check what you remember. You need ${PASS} out of 10.</p></div><a class="btn big" href="#lesson-${id}-quiz">Take the quiz</a></div><p class="skip">${done.size === lab.goals.length ? '' : `Stuck? Open a hint, or <a href="#lesson-${id}-quiz">go to the quiz</a> and come back later.`}</p><div class="help"></div>`;
  let live = null; if (D.v3) $('.help', el).append(askTutor(() => ({ ref: id, title: lab.title, files: live?.files || null })));
  const host = $('.lab-host', el), onGoal = i => goalDone(id, i), onAll = () => { $('.onward', el).hidden = false; $('.skip', el).textContent = ''; toast('All goals done. Excellent work.', 'good'); splash($('.onward', el)); };
  if (lab.files) { const saved = loadWork('code', id); live = codeLab(host, { files: { ...lab.files, ...(saved || {}) }, start: lab.files, goals: lab.goals, done, onGoal, onAll, onSave: f => saveWork('code', id, f) }); return live.stop; }
  host.innerHTML = `<div class="lab office kind-${lab.kind}"><aside class="goals"></aside><div class="tool"></div></div>`;
  const check = goalPanel($('.goals', host), lab.goals, done, { onGoal, onAll }), tool = $('.tool', host);
  if (lab.kind === 'project') {
    let cur = null; const offs = lab.parts.map((p, i) => lab.parts.slice(0, i).reduce((n, q) => n + q.goals.length, 0));
    tool.innerHTML = `<div class="seg">${lab.parts.map((p, i) => `<button data-part-i="${i}">${p.name}</button>`).join('')}</div><div class="inner"></div>`;
    const show = i => { cur?.stop(); $$('[data-part-i]', tool).forEach((b, k) => b.classList.toggle('on', k === i)); const p = lab.parts[i], key = `${id}-${p.kind}`; const fresh = $('.inner', tool).cloneNode(false); $('.inner', tool).replaceWith(fresh); cur = open(p.kind, fresh, { ...p, saved: loadWork('office', key), onSave: d => saveWork('office', key, d), onState: s => check(s, offs[i], p.goals) }); };
    on(tool, 'click', '[data-part-i]', (e, b) => show(+b.dataset.partI)); show(0); return () => cur?.stop();
  }
  if (lab.kind === 'typing') { const S = { runs: [...(D.state.typing?.runs || [])] }; const t = trainer(tool, { typing: D.state.typing, onRound: (r, k) => { saveRound(r, k); S.runs.push(r); check(S); } }); check(S); return t.stop; }
  const { stop } = open(lab.kind, tool, { ...lab, saved: loadWork('office', id), onSave: d => saveWork('office', id, d), onState: check });
  return stop;
}
export const openTool = (kind, el, o) => open(kind, el, o);
const open = (kind, el, o) => ({ sheet: sheetLab, doc: docLab, slides: slidesLab, desktop: desktopLab, computer: computerLab }[kind])(el, o);

/* ---------- Questions ---------- */
function askOne(el, q, { index, total, onNext, label }) {
  const opts = q.options ? shuffle(q.options) : null; let answered = false;
  el.innerHTML = `<div class="q"><div class="q-top"><span>${label || `Question ${index + 1} of ${total}`}</span><span class="bar"><i style="width:${index / total * 100}%"></i></span></div><h2>${rich(q.q)}</h2>${opts ? `<div class="opts">${opts.map((o, i) => `<button class="opt" data-i="${i}"><i>${'ABCD'[i]}</i><span>${rich(o)}</span></button>`).join('')}</div>` : `<form class="typed"><input id="quiz-answer" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Your answer" placeholder="Type your answer"><button class="btn">Check</button></form>`}<div class="why" role="status" hidden></div></div>`;
  const finish = ok => {
    answered = true; const w = $('.why', el); w.hidden = false; w.className = 'why ' + (ok ? 'ok' : 'no');
    w.innerHTML = `<div><b>${ok ? 'Correct' : opts ? 'Not this time' : `The answer is ${safe(answerText(q))}`}</b><p>${rich(q.why)}</p></div><button class="btn" data-next>${index + 1 < total ? 'Next' : 'See my result'}</button>`; $('[data-next]', w).focus({ preventScroll: true }); w.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    $('[data-next]', w).onclick = () => onNext(ok);
  };
  on($('.q', el), 'click', '.opt', (e, b) => { if (answered) return; const ok = isRight(q, opts[b.dataset.i]); $$('.opt', el).forEach((x, i) => { x.disabled = true; if (opts[i] === q.options[0]) x.classList.add('right'); }); if (!ok) b.classList.add('wrong'); finish(ok); });
  $('form', el)?.addEventListener('submit', e => { e.preventDefault(); const i = $('input', el); if (answered || !i.value.trim()) return; const ok = isRight(q, i.value); i.disabled = true; i.classList.add(ok ? 'right' : 'wrong'); $('form button', el).hidden = true; finish(ok); });
  $('.q', el).onkeydown = e => { const i = 'abcd'.indexOf(e.key.toLowerCase()); if (opts && !answered && i >= 0) $(`.opt[data-i="${i}"]`, el)?.click(); };
  if (!opts && matchMedia('(hover:hover)').matches) $('input', el).focus({ preventScroll: true });
}
function quiz(el, l, c) {
  const past = D.attempts.filter(a => a.lesson_id === l.id), b = best(l.id);
  el.innerHTML = `<div class="q-intro"><h2>Ten questions about ${safe(l.title.charAt(0).toLowerCase() === l.title.charAt(0) ? l.title : l.title)}</h2><p>You see the answer after each one. Score ${PASS} or more to finish the lesson. Any you miss come back later in Review.</p>${b >= 0 ? `<p><b>Your best so far: ${b} out of 10</b>, from ${plural(past.length, 'try', 'tries')}.</p>` : ''}<button class="btn big" data-start>${b >= 0 ? 'Try again' : 'Start the quiz'}</button></div>`;
  on(el, 'click', '[data-start]', () => {
    const qs = shuffle(questions(l.id)), wrong = []; let i = 0;
    const ask = () => askOne(el, qs[i], { index: i, total: qs.length, onNext(ok) { if (!ok) wrong.push(qs[i]); ++i < qs.length ? ask() : result(); } });
    const result = () => {
      const s = qs.length - wrong.length, pass = s >= PASS; saveAttempt(l.id, s, qs.length, wrong.map(q => q.id)); const fresh = pass && finishLesson(l.id), nx = c.lessons[c.lessons.indexOf(l) + 1];
      el.innerHTML = `<div class="result ${pass ? 'pass' : ''}"><div class="score"><strong>${s}</strong><span>out of ${qs.length}</span></div><div><h2>${fresh ? 'Lesson finished' : pass ? s === 10 ? 'Every one correct' : 'Still got it' : 'Not yet'}</h2><p>${pass ? fresh ? `You earned ${25 + s * 2} points.` : 'Your best score is saved.' : `You need ${PASS}. Read the ${wrong.length} answers below, then try again.`}</p><div class="row">${pass ? nx ? `<a class="btn big" href="#lesson-${nx.id}">Next: ${safe(nx.title)}</a>` : `<a class="btn big" href="#certificate">See my certificate</a>` : `<button class="btn big" data-start>Try again</button>`}<a class="btn quiet" href="#lesson-${l.id}-hand-in">Hand in your work</a></div></div></div>${wrong.length ? `<h3>Read these once more</h3><dl class="missed">${wrong.map(q => `<dt>${rich(q.q)}</dt><dd><b>${rich(answerText(q))}</b> ${rich(q.why)}</dd>`).join('')}</dl>` : ''}`;
      if (pass) { splash($('.score', el), 34); $(`.steps a[href$="${l.id}-quiz"]`)?.classList.add('ok'); } scrollTo({ top: 0 });
    }; ask();
  });
}
export function review(root) {
  const ids = dueReview(), later = Object.entries(D.state.review || {}).filter(([k, v]) => k !== 'at' && v.b < 3 && !ids.includes(k)).length;
  root.innerHTML = `<div class="wrap read"><header class="head"><h1>Review</h1><p>Questions you missed come back after 1, 3 and 7 days. Answer one correctly three times and it is gone for good.</p></header><div class="step"></div></div>`; const el = $('.step', root);
  const end = n => { el.innerHTML = `<div class="empty"><h2>${n ? `${plural(n, 'question')} reviewed` : 'Nothing to review today'}</h2><p>${later ? `${plural(later, 'question')} will come back on another day.` : 'When you miss a question in a quiz, you will find it here.'}</p><a class="btn" href="#home">Back to home</a></div>`; if (n) splash($('h2', el)); };
  if (!ids.length) return end(0);
  const qs = shuffle(ids).slice(0, 12).map(questionById); let i = 0;
  const ask = () => askOne(el, qs[i], { index: i, total: qs.length, label: safe(lessonById(qs[i].lesson).title), onNext(ok) { answerReview(qs[i].id, ok); ++i < qs.length ? ask() : end(qs.length); } }); ask();
}

/* ---------- Handing in and feedback ---------- */
const feedbackHtml = s => s.feedback || s.grade != null ? `<div class="fb">${s.grade != null ? `<strong>${s.grade}<small>/100</small></strong>` : ''}<p>${safe(s.feedback || 'Marked.')}</p></div>` : `<p class="mut">Your tutor has not marked this yet.</p>`;
export const splitWork = a => { const [t, c] = String(a || '').split('\n\n[[code]]'); let files = null; try { files = c && JSON.parse(c); } catch { /* text only */ } return { text: t, files }; };
function handIn(el, l) {
  const mine = D.submissions.filter(s => s.lesson_id === l.id), code = isWeb() && loadWork('code', l.id), key = `draft:${D.user.id}:${l.id}`;
  el.innerHTML = `<div class="duo tasks"><section class="block"><h2>Your task</h2><p>${safe(l.activity)}</p></section><section class="block"><h2>Extra challenge</h2><p>${safe(l.challenge)}</p></section></div>
    <form class="block send"><h2>Tell your tutor how it went</h2><label for="work-note">What did you make? What was hard? What do you want help with?</label><textarea id="work-note" rows="6" maxlength="4000" required>${safe(store.get(key, ''))}</textarea>${code ? `<label class="tickbox"><input type="checkbox" id="work-code" checked> Send my practice code too, so my tutor can run my page</label>` : ''}<button class="btn big">Send to my tutor</button></form>
    ${mine.length ? `<h2>What you sent</h2>${mine.map(s => `<article class="sent"><small>${nice(s.submitted_at)}</small><p>${safe(splitWork(s.answer).text)}</p>${feedbackHtml(s)}</article>`).join('')}` : ''}`;
  $('#work-note', el).addEventListener('input', e => store.set(key, e.target.value));
  $('form', el).addEventListener('submit', e => { e.preventDefault(); const t = $('#work-note', el).value.trim(); if (!t) return; let a = t; if (code && $('#work-code', el).checked) { const x = t + '\n\n[[code]]' + JSON.stringify(code); if (x.length <= 8000) a = x; else toast('Your code is too long to attach, so only the note was sent.', 'bad'); } submitWork(l.id, a); store.del(key); toast(D.online || D.user.demo ? 'Sent to your tutor' : 'Saved. It will be sent when you are online.', 'good'); handIn2(); });
  const handIn2 = () => { const n = el.cloneNode(false); el.replaceWith(n); handIn(n, l); $(`.steps a[href$="hand-in"]`)?.classList.add('ok'); };
}
export function work(root) {
  store.set('seen:' + D.user.id, D.submissions.filter(s => s.feedback || s.grade != null).map(s => s.id));
  root.innerHTML = `<div class="wrap read"><header class="head"><h1>My work</h1><p>Everything you sent to your tutor, with the replies.</p></header>${D.submissions.map(s => `<article class="sent"><small><a href="#lesson-${s.lesson_id}-hand-in">${safe(lessonById(s.lesson_id)?.title || s.lesson_id)}</a>, ${nice(s.submitted_at)}</small><p>${safe(splitWork(s.answer).text)}</p>${feedbackHtml(s)}</article>`).join('') || `<div class="empty"><h2>You have not sent anything yet</h2><p>Finish a practice, then use Hand in at the top of the lesson.</p><a class="btn" href="#lessons">Choose a lesson</a></div>`}</div>`;
}

/* ---------- Free practice ---------- */
export function studio(root) {
  const saved = D.state.code || {}, names = Object.keys(saved).filter(k => k.startsWith('my:')).sort((a, b) => saved[b].at - saved[a].at);
  if (!names.length) names.push('my:My first idea'); let cur = names[0], lab;
  root.innerHTML = `<div class="wrap full"><header class="head line"><div><h1>Code studio</h1><p>Your own pages. They save by themselves.</p></div><div class="row"><label class="sel">Project <select id="project"></select></label><button class="btn" data-new>${icon('plus', 18)} New project</button>${framed ? `<button class="btn quiet" data-cp>${icon('copy', 18)} Copy my page</button>` : `<button class="btn quiet" data-dl>${icon('down', 18)} Download</button>`}</div></header><div class="snips"><button data-ref><b>Code reference</b></button><span>Add:</span>${snippets.map((s, i) => `<button data-snip="${i}">${s[0]}</button>`).join('')}</div><div class="lab-host"></div></div>`;
  const load = k => { lab?.stop(); $('.codelab', root)?.remove(); cur = k; const h = $('.lab-host', root), n = h.cloneNode(false); h.replaceWith(n); $('#project', root).innerHTML = names.map(x => `<option value="${safe(x)}" ${x === k ? 'selected' : ''}>${safe(x.slice(3))}</option>`).join(''); lab = codeLab(n, { files: loadWork('code', k) || playgroundFiles, start: playgroundFiles, onSave: f => { saveWork('code', k, f); touchDay(); } }); };
  on(root, 'change', '#project', (e, s) => load(s.value)); on(root, 'click', '[data-snip]', (e, b) => { const s = snippets[b.dataset.snip]; lab.insert(s[1], s[2]); });
  on(root, 'click', '[data-new]', async () => {
    const { v, form } = await dialog(`<h3>New project</h3><label for="project-name">Name</label><input id="project-name" name="n" maxlength="40" autocomplete="off" placeholder="My shop page"><p class="mut" style="margin-top:16px">Choose how to start. Everything can be changed.</p><div class="starters">${starters.map((s, i) => `<button data-v="s${i}" class="${i ? '' : 'main'}"><b>${s.name}</b><small>${s.about}</small></button>`).join('')}</div><div class="row end"><button class="btn quiet" data-v="">Cancel</button></div>`, { wide: true });
    if (!v) return; const s = starters[+v.slice(1)]; let n = form.n.trim() || s.name, k = 'my:' + n, i = 2; while (names.includes(k)) k = `my:${n} ${i++}`; names.unshift(k); saveWork('code', k, structuredClone(s.files)); load(k); toast(`${k.slice(3)} is ready`);
  });
  on(root, 'click', '[data-ref]', () => {
    const d = document.createElement('dialog'); d.className = 'dlg wide find ref'; let f = 'index.html'; document.body.append(d); d.showModal();
    const draw = () => { d.innerHTML = `<div class="find-top"><div class="seg">${[['index.html', 'HTML'], ['styles.css', 'CSS'], ['script.js', 'JavaScript']].map(([k, t]) => `<button data-f="${k}" class="${k === f ? 'on' : ''}">${t}</button>`).join('')}</div><span style="flex:1"></span><button class="iconbtn" data-x aria-label="Close">${icon('x')}</button></div><div class="find-out"><ul>${reference[f].map(([n, w, c], i) => `<li><div><b>${n}</b><p class="mut">${w}</p></div><pre>${paint(f, c.trim())}</pre><button class="btn quiet small" data-add="${i}">Add</button></li>`).join('')}</ul></div>`; }; draw();
    on(d, 'click', '[data-f]', (e, b) => { f = b.dataset.f; draw(); }); on(d, 'click', '[data-x]', () => d.close()); d.addEventListener('close', () => d.remove()); d.addEventListener('click', e => { if (e.target === d) d.close(); });
    on(d, 'click', '[data-add]', (e, b) => { const [n, , c] = reference[f][b.dataset.add]; d.close(); if (lab.files[f] === undefined) return toast(`This project has no ${f}.`, 'bad'); lab.insert(f, c); toast(`${n} added to ${f}`); });
  });
  on(root, 'click', '[data-dl]', () => { download(cur.slice(3).replace(/[^\p{L}\d ._-]/gu, '').trim().replace(/\s+/g, '-').toLowerCase() + '.html', oneFile(lab.files), 'text/html'); toast('Saved as one file. Open it in any browser, or send it to a friend.'); });
  on(root, 'click', '[data-cp]', () => copy(oneFile(lab.files), 'Copied as one file. Paste it into a text editor.'));
  load(cur); return () => lab.stop();
}
export function office(root, tab = 'sheet') {
  const T = { sheet: ['Sheet', 'like Excel'], doc: ['Document', 'like Word'], slides: ['Slides', 'like PowerPoint'], desktop: ['Desktop', 'files and folders'] }; let cur;
  root.innerHTML = `<div class="wrap full"><header class="head line"><div><h1>Practice office</h1><p>No Microsoft Office on this device? Practise here. Your work saves by itself.</p></div></header><div class="seg wrap">${Object.entries(T).map(([k, [n, d]]) => `<button data-tab="${k}">${n} <small>${d}</small></button>`).join('')}</div><div class="tool"></div></div>`;
  const show = k => { cur?.stop(); $$('[data-tab]', root).forEach(b => b.classList.toggle('on', b.dataset.tab === k)); const o = $('.tool', root), n = o.cloneNode(false); o.replaceWith(n); cur = open(k, n, { saved: loadWork('office', 'my-' + k), onSave: d => { saveWork('office', 'my-' + k, d); touchDay(); } }); };
  on(root, 'click', '[data-tab]', (e, b) => show(b.dataset.tab)); show(T[tab] ? tab : 'sheet'); return () => cur.stop();
}
export const trend = (runs, k = 'w') => { if (runs.length < 2) return ''; const v = runs.map(r => r[k]), m = Math.max(...v, 5), X = i => 8 + i * (384 / (v.length - 1)), Y = n => 92 - n / m * 76; return `<svg class="trend" viewBox="0 0 400 104" role="img" aria-label="Words a minute over ${v.length} rounds, from ${v[0]} to ${v[v.length - 1]}"><path class="area" d="M${X(0)} 100${v.map((n, i) => `L${X(i)} ${Y(n)}`).join('')}L${X(v.length - 1)} 100z"/><path class="ln" d="M${v.map((n, i) => `${X(i)} ${Y(n)}`).join('L')}"/><circle cx="${X(v.length - 1)}" cy="${Y(v[v.length - 1])}" r="5"/></svg>`; };
/* ---------- Certificate ---------- */
export function certificate(root) {
  const c = courseOf(D.user), left = c.lessons.length - D.progress.size;
  if (left > 0) { root.innerHTML = `<div class="wrap read"><header class="head"><h1>Certificate</h1></header><div class="empty"><h2>${plural(left, 'lesson')} to go</h2><p>Finish all twelve lessons and your certificate appears here with your name on it.</p><a class="btn" href="#lessons">Back to lessons</a></div></div>`; return; }
  root.innerHTML = `<div class="wrap read"><header class="head line"><div><h1>Your certificate</h1><p>${framed ? 'Press and hold the picture to save it.' : 'Download it, print it, and ask your tutor to sign it.'}</p></div>${framed ? '' : `<button class="btn" data-dl>${icon('down', 18)} Download</button>`}</header><img class="cert" alt="Certificate of completion for ${safe(D.user.full_name)}"></div>`;
  const cv = document.createElement('canvas'), W = cv.width = 1754, H = cv.height = 1240, g = cv.getContext('2d'), logo = new Image();
  const draw = () => {
    g.fillStyle = '#fff'; g.fillRect(0, 0, W, H); const web = isWeb(), a = web ? '#0a6fd8' : '#d81b6a', b = web ? '#39bdf8' : '#ff8fbd', wave = (y, amp, len, ph, col) => { g.fillStyle = col; g.beginPath(); g.moveTo(0, H); for (let x = 0; x <= W; x += 10) g.lineTo(x, y + Math.sin(x / len + ph) * amp); g.lineTo(W, H); g.fill(); }; wave(1040, 34, 190, 1, b + '66'); wave(1090, 30, 150, 3, b); wave(1140, 26, 210, 0, a);
    g.textAlign = 'center'; if (logo.width) g.drawImage(logo, W / 2 - 170, 80, 340, 340 * logo.height / logo.width); const T = (s, y, f, col = '#10203a') => { g.font = f; g.fillStyle = col; g.fillText(s, W / 2, y); };
    T('Certificate of completion', 350, '700 74px Gabarito, sans-serif'); T('This certifies that', 440, '400 34px "Atkinson Hyperlegible Next", sans-serif', '#4a5a70'); T(D.user.full_name, 560, '700 96px Gabarito, sans-serif', a); g.fillStyle = '#c9d4e0'; g.fillRect(W / 2 - 420, 592, 840, 3);
    T(`completed all twelve lessons of ${c.title}`, 670, '400 38px "Atkinson Hyperlegible Next", sans-serif'); T(web ? 'HTML, CSS and JavaScript' : 'Typing, Word, Excel and PowerPoint', 725, '400 32px "Atkinson Hyperlegible Next", sans-serif', '#4a5a70');
    const last = Object.values(D.doneAt).sort().pop() || new Date().toISOString(); g.fillStyle = '#10203a'; g.fillRect(300, 910, 440, 2); g.fillRect(1014, 910, 440, 2); g.font = '400 28px "Atkinson Hyperlegible Next", sans-serif'; g.fillText('Tutor, Namikaze Tutors', 520, 952); g.fillText('Date', 1234, 952); g.font = '600 34px "Atkinson Hyperlegible Next", sans-serif'; g.fillText(new Date(last).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }), 1234, 893);
    $('.cert', root).src = cv.toDataURL('image/png');
  };
  logo.onload = logo.onerror = () => document.fonts.ready.then(draw); logo.src = './assets/mark.png'; on(root, 'click', '[data-dl]', () => cv.toBlob(b => download(`Certificate ${D.user.full_name}.png`, b)));
}
