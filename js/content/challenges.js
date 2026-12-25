// Challenges. Each one is a small real problem. Goals check themselves, the same way as in the lessons.
// Keep the ids, because saved results use them. Add new challenges at the end.
const page = (body, title, head = '') => `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>${title}</title>${head}
</head>
<body>
${body}
</body>
</html>`;
const css = '\n  <link rel="stylesheet" href="styles.css">', js = '\n  <script src="script.js" defer></script>';
// Checks for web challenges are copied into the sandbox as text, so they cannot use helpers from this file.

export const bugHunts = [
  { id: 'bug-01', after: 'web-02', title: 'The page that shouts', story: 'Auntie Fatu’s cook shop has a new page, but every word on it is huge. Only the name should be big.',
    files: { 'index.html': page('  <h1>Auntie Fatu’s Cook Shop\n  <p>Cassava leaf, groundnut soup and rice.</p>\n  <p>Open from Monday to Saturday.</p>', 'Cook shop') },
    goals: [{ text: 'Only the shop name is inside the big heading', hint: 'A heading starts with <h1>. What must come after the last word of the heading?', check: d => { const h = d.querySelector('h1'); return !!h && /Cook Shop/.test(h.textContent) && !/Cassava|Monday/.test(h.textContent) && d.querySelectorAll('p').length >= 2; } }],
    learned: 'A missing closing tag lets the browser carry on with the same style.' },
  { id: 'bug-02', after: 'web-04', title: 'The picture that never came', story: 'The photo is saved as images/beach.svg. The page shows a broken picture.',
    files: { 'index.html': page('  <h1>Sunday at the beach</h1>\n  <img src="image/beach.svg">\n  <p>We swam all afternoon.</p>', 'Beach') },
    goals: [{ text: 'The picture appears', hint: 'Compare the folder name in the code with the real folder name, letter by letter.', check: (d, w, s) => !!new DOMParser().parseFromString(s['index.html'], 'text/html').querySelector('img[src="images/beach.svg"],img[src="./images/beach.svg"]') },
      { text: 'The picture has a description for people who cannot see it', hint: 'Add alt="…" inside the img tag.', check: d => (d.querySelector('img')?.getAttribute('alt') || '').trim().length > 4 }],
    learned: 'The path must match the folder and file name exactly.' },
  { id: 'bug-03', after: 'web-04', title: 'The link that does nothing', story: 'You click About us and nothing happens. Two letters are to blame.',
    files: { 'index.html': page('  <h1>Hill Station Football Club</h1>\n  <p><a herf="about.html">About us</a></p>', 'Football club'), 'about.html': page('  <h1>About us</h1>\n  <p>We train every Saturday.</p>', 'About us') },
    goals: [{ text: 'About us opens about.html', hint: 'Read the attribute name slowly. The correct word is short for “hypertext reference”.', check: d => /^(\.\/)?about\.html$/.test(d.querySelector('a')?.getAttribute('href') || '') }],
    learned: 'The browser ignores an attribute it does not know. It does not warn you.' },
  { id: 'bug-04', after: 'web-07', title: 'The style that got lost', story: 'All the CSS is written, but the page is still plain black and white.',
    files: { 'index.html': page('  <h1>Kenema Tailors</h1>\n  <p>Uniforms, dresses and repairs.</p>', 'Tailors', '\n  <link rel="stylesheet" href="style.css">'), 'styles.css': 'body {\n  background-color: ivory;\n}\n\nh1 {\n  color: darkgreen;\n}\n' },
    goals: [{ text: 'The page uses the stylesheet', hint: 'Look at the file name on the tab, then at the file name in the link.', check: (d, w) => !!d.querySelector('h1') && w.getComputedStyle(d.querySelector('h1')).color === 'rgb(0, 100, 0)' }],
    learned: 'One missing letter in a file name is enough to lose the whole file.' },
  { id: 'bug-05', after: 'web-07', title: 'British spelling', story: 'The heading should be blue. The CSS looks right to anyone from Freetown or London.',
    files: { 'styles.css': 'h1 {\n  colour: blue;\n}\n', 'index.html': page('  <h1>Ocean facts</h1>\n  <p>The sea covers most of the Earth.</p>', 'Ocean facts', css) },
    goals: [{ text: 'The heading is blue', hint: 'CSS uses American spelling for this word.', check: (d, w) => !!d.querySelector('h1') && w.getComputedStyle(d.querySelector('h1')).color === 'rgb(0, 0, 255)' }],
    learned: 'CSS property names use American spelling: color, center.' },
  { id: 'bug-06', after: 'web-08', title: 'Hash or dot?', story: 'The three price boxes should have a yellow background. None of them does.',
    files: { 'styles.css': '#price {\n  background-color: gold;\n  padding: 12px;\n}\n', 'index.html': page('  <h1>Phone credit</h1>\n  <p class="price">Small</p>\n  <p class="price">Medium</p>\n  <p class="price">Large</p>', 'Phone credit', css) },
    goals: [{ text: 'All three boxes are gold', hint: 'The HTML says class. Which symbol selects a class?', check: (d, w) => { const p = [...d.querySelectorAll('p')]; return p.length === 3 && p.every(x => w.getComputedStyle(x).backgroundColor === 'rgb(255, 215, 0)'); } },
      { text: 'They still share one class', hint: 'Do not change the HTML. An id may only be used once on a page.', check: (d, w) => { const p = [...d.querySelectorAll('.price')]; return p.length === 3 && p.every(x => w.getComputedStyle(x).backgroundColor === 'rgb(255, 215, 0)'); } }],
    learned: 'A dot selects a class. A hash selects an id.' },
  { id: 'bug-07', after: 'web-03', title: 'Everything is important', story: 'Only the word “today” should be bold. Now the whole rest of the page is.',
    files: { 'index.html': page('  <h1>School notice</h1>\n  <p>Bring your books <strong>today<strong> before assembly.</p>\n  <p>The library opens at nine.</p>\n  <p>Thank you.</p>', 'Notice') },
    goals: [{ text: 'Only “today” is bold', hint: 'Look at the second strong tag. What is missing in it?', check: d => { const s = [...d.querySelectorAll('strong')]; return s.length === 1 && s[0].textContent.trim() === 'today'; } }],
    learned: 'Without the slash, a closing tag becomes a second opening tag.' },
  { id: 'bug-08', after: 'web-09', title: 'Cards that will not line up', story: 'Someone switched on flexbox, but the cards still stand on top of each other.',
    files: { 'styles.css': '.cards {\n  gap: 12px;\n}\n\n.card {\n  display: flex;\n  padding: 14px;\n  background: #d9f0ff;\n}\n', 'index.html': page('  <h1>Our team</h1>\n  <div class="cards">\n    <div class="card">Isata</div>\n    <div class="card">Mohamed</div>\n    <div class="card">Fatu</div>\n  </div>', 'Team', css) },
    goals: [{ text: 'The three cards stand in one row', hint: 'Flexbox lines up the children. Which box is the parent?', check: (d, w) => { const c = [...d.querySelectorAll('.card')]; return c.length === 3 && w.getComputedStyle(d.querySelector('.cards')).display === 'flex' && c[0].getBoundingClientRect().top === c[2].getBoundingClientRect().top; } }],
    learned: 'Write display: flex on the parent, not on the items.' },
  { id: 'bug-09', after: 'web-12', title: 'The silent button', story: 'Press the button. Nothing. The console knows why.',
    files: { 'script.js': 'const button = document.querySelector("greet");\nconst text = document.querySelector("#text");\n\nbutton.addEventListener("click", () => {\n  text.textContent = "Kushe, everybody!";\n});\n', 'index.html': page('  <h1>Greeting</h1>\n  <p id="text">Waiting…</p>\n  <button id="greet">Say hello</button>', 'Greeting', js) },
    goals: [{ text: 'The button changes the text', hint: 'querySelector uses CSS selectors. How do you select an id?', check: d => { const b = d.querySelector('button'); b?.click(); return /Kushe/.test(d.querySelector('#text')?.textContent || ''); } }],
    learned: '“null” in an error usually means that a selector found nothing.' },
  { id: 'bug-10', after: 'web-11', title: 'Five and three make 53', story: 'This shop till has a serious problem.',
    files: { 'script.js': 'const bread = "5";\nconst egg = "3";\nconst total = bread + egg;\n\nconsole.log("Total: " + total);\n', 'index.html': page('  <h1>Shop till</h1>\n  <p>Look at the Console.</p>', 'Shop till', js) },
    goals: [{ text: 'total is the number 8', hint: 'Quotation marks make text. Prices should be numbers.', check: (d, w, s, t) => t.read('total') === 8 && /bread/.test(s['script.js'].split('total =')[1] || '') }],
    learned: 'With text, + joins. With numbers, + adds.' },
  { id: 'bug-11', after: 'web-11', title: 'Everybody passes', story: 'The score is 30, but the computer says Pass. The students are happy. The teacher is not.',
    files: { 'script.js': 'let score = 30;\n\nif (score = 50) {\n  console.log("Pass");\n} else {\n  console.log("Try again");\n}\n', 'index.html': page('  <h1>Exam results</h1>\n  <p>The pass mark is 50.</p>', 'Exam results', js) },
    goals: [{ text: 'A score of 30 prints Try again', hint: 'One = stores a value. To ask “at least 50”, use >=.', check: (d, w, s, t) => /score\s*=\s*30\b/.test(s['script.js']) && t.read('score') === 30 && t.logs().includes('Try again') && !t.logs().includes('Pass') },
      { text: 'The question is “at least 50”', hint: 'if (score >= 50)', check: (d, w, s) => /score\s*>=\s*50|50\s*<=\s*score/.test(s['script.js']) }],
    learned: 'A single = inside if changes the variable instead of asking a question.' },
  { id: 'bug-12', after: 'web-12', title: 'The counter that forgets', story: 'Click as often as you like. The counter never gets past 1.',
    files: { 'script.js': 'const button = document.querySelector("#add");\nconst out = document.querySelector("#out");\n\nbutton.addEventListener("click", () => {\n  let count = 0;\n  count = count + 1;\n  out.textContent = count;\n});\n', 'index.html': page('  <h1>Passenger counter</h1>\n  <p id="out">0</p>\n  <button id="add">One more</button>', 'Counter', js) },
    goals: [{ text: 'Three clicks show 3', hint: 'Each click runs every line inside the function. Which line should run only once?', check: d => { const b = d.querySelector('#add'); if (!b) return false; const a = +d.querySelector('#out').textContent; b.click(); b.click(); b.click(); return +d.querySelector('#out').textContent === a + 3; } }],
    learned: 'A variable made inside a function starts again every time the function runs.' },
];

const v = (s, c) => s.value(c), f = (s, c) => String(s.cells[c]?.v || '').toUpperCase().replace(/\s/g, ''), isF = (s, c) => f(s, c)[0] === '=';
const near = (a, b) => typeof a === 'number' && Math.abs(a - b) < .01;
export const officeChallenges = [
  { id: 'off-01', after: 'pc-09', kind: 'sheet', title: 'Market day', story: 'Your mother sells at the market. Work out what she earned today.',
    start: { A1: 'Item', B1: 'Sold', C1: 'Price', D1: 'Money', A2: 'Mango', B2: '24', C2: '5', A3: 'Pepper', B3: '40', C3: '2', A4: 'Cassava', B4: '15', C4: '10', A5: 'Okra', B5: '30', C5: '3', A6: 'Total' }, bold: ['A1', 'B1', 'C1', 'D1', 'A6'],
    goals: [{ text: 'Column D shows the money for each item', hint: 'In D2 type =B2*C2, then drag the corner down to D5.', check: s => [2, 3, 4, 5].every(r => isF(s, 'D' + r) && near(v(s, 'D' + r), v(s, 'B' + r) * v(s, 'C' + r))) },
      { text: 'D6 adds it all up', hint: '=SUM(D2:D5)', check: s => isF(s, 'D6') && near(v(s, 'D6'), v(s, 'D2') + v(s, 'D3') + v(s, 'D4') + v(s, 'D5')) && v(s, 'D6') > 0 }], learned: 'One formula, copied down, does the work for every row.' },
  { id: 'off-02', after: 'pc-09', kind: 'sheet', title: 'Saving for a phone', story: 'Foday wants a phone that costs 1500. He saves something every week.',
    start: { A1: 'Week', B1: 'Saved', A2: '1', B2: '120', A3: '2', B3: '80', A4: '3', B4: '200', A5: '4', B5: '150', D1: 'Phone', E1: '1500', D2: 'Saved so far', D3: 'Still needed' }, widths: { D: 110 },
    goals: [{ text: 'E2 adds up his savings', hint: '=SUM(B2:B5)', check: s => isF(s, 'E2') && near(v(s, 'E2'), v(s, 'B2') + v(s, 'B3') + v(s, 'B4') + v(s, 'B5')) },
      { text: 'E3 shows how much he still needs', hint: 'Take the savings away from the price: =E1-E2', check: s => isF(s, 'E3') && near(v(s, 'E3'), v(s, 'E1') - v(s, 'E2')) }], learned: 'A formula can use the answer of another formula.' },
  { id: 'off-03', after: 'pc-09', kind: 'sheet', title: 'Who needs help?', story: 'Your tutor wants the sheet to say Pass or Try again by itself. The pass mark is 50.',
    start: { A1: 'Name', B1: 'Score', C1: 'Result', A2: 'Kadiatu', B2: '67', A3: 'Ibrahim', B3: '42', A4: 'Hassan', B4: '50', A5: 'Mabinty', B5: '38' }, bold: ['A1', 'B1', 'C1'], widths: { C: 110 },
    goals: [{ text: 'C2 decides with a formula', hint: '=IF(B2>=50,"Pass","Try again")', check: s => /^=IF\(/.test(f(s, 'C2')) && v(s, 'C2') === 'Pass' },
      { text: 'All four results are right', hint: 'Drag the corner of C2 down to C5. Hassan has exactly 50, so he passes.', check: s => [2, 3, 4, 5].every(r => /^=IF\(/.test(f(s, 'C' + r)) && v(s, 'C' + r) === (v(s, 'B' + r) >= 50 ? 'Pass' : 'Try again')) }], learned: 'IF asks a question and gives one of two answers.' },
  { id: 'off-04', after: 'pc-09', kind: 'sheet', title: 'League table', story: 'A win gives 3 points and a draw gives 1. Which team leads?',
    start: { A1: 'Team', B1: 'Won', C1: 'Drawn', D1: 'Lost', E1: 'Points', A2: 'East End', B2: '5', C2: '2', D2: '1', A3: 'Lumley', B3: '4', C3: '4', D3: '0', A4: 'Kissy', B4: '3', C4: '1', D4: '4', A6: 'Most points' }, bold: ['A1', 'B1', 'C1', 'D1', 'E1'], widths: { A: 110 },
    goals: [{ text: 'Column E works out the points', hint: 'In E2 type =B2*3+C2, then drag it down.', check: s => [2, 3, 4].every(r => isF(s, 'E' + r) && near(v(s, 'E' + r), v(s, 'B' + r) * 3 + v(s, 'C' + r))) },
      { text: 'E6 finds the most points', hint: '=MAX(E2:E4)', check: s => /MAX\(/.test(f(s, 'E6')) && near(v(s, 'E6'), Math.max(v(s, 'E2'), v(s, 'E3'), v(s, 'E4'))) }], learned: 'Excel multiplies before it adds, just like in maths.' },
  { id: 'off-05', after: 'pc-06', kind: 'doc', title: 'A letter to the principal', story: 'Ask the principal for permission to use the computer room after school.', start: '<p>12 Wilkinson Road</p><p>Freetown</p><p>Dear Principal,</p><p><br></p>',
    goals: [{ text: 'Your address is on the right', hint: 'Select both address lines, then align right.', check: s => s.blocks.filter(b => /Wilkinson Road|^Freetown$/.test(b.text) && b.align === 'right').length >= 2 },
      { text: 'Add a bold subject line under “Dear Principal,”', hint: 'For example: Permission to use the computer room. Then press B.', check: s => s.bold.some(t => t.split(/\s+/).length >= 3) },
      { text: 'Write at least 40 words and end with “Yours faithfully”', hint: 'Say who you are, what you ask for, and why. Then sign off.', check: s => s.text.trim().split(/\s+/).length >= 40 && /yours faithfully/i.test(s.text) }], learned: '“Dear Principal” ends with Yours faithfully. If you use a name, end with Yours sincerely.' },
  { id: 'off-06', after: 'pc-05', kind: 'doc', title: 'Write down a recipe', story: 'Choose a dish you know and write it so that a stranger could cook it.', start: '<p>My recipe</p><p>Ingredients</p><p><br></p><p>Method</p><p><br></p>',
    goals: [{ text: 'The title is Heading 1. Ingredients and Method are Heading 2', hint: 'Click in each line and use the style list.', check: s => s.blocks.some(b => b.tag === 'H1') && ['Ingredients', 'Method'].every(w => s.blocks.some(b => b.tag === 'H2' && b.text.startsWith(w))) },
      { text: 'Ingredients are a bullet list of four or more', hint: 'The order does not matter, so use bullets.', check: s => s.lists.some(l => l.tag === 'UL' && l.n >= 4) },
      { text: 'The method is a numbered list of three or more steps', hint: 'The order matters, so use numbers.', check: s => s.lists.some(l => l.tag === 'OL' && l.n >= 3) }], learned: 'Bullets for things, numbers for steps.' },
  { id: 'off-07', after: 'pc-10', kind: 'slides', title: 'Teach it in three slides', story: 'Explain something you are good at to a younger child. Few words, clear pictures.',
    goals: [{ text: 'Exactly three slides, each with a title', hint: 'What it is, how to do it, one tip.', check: s => s.slides.length === 3 && s.slides.every(x => x.title.trim() && x.body.trim()) },
      { text: 'No line is longer than seven words', hint: 'Say the rest with your voice.', check: s => s.slides.length === 3 && s.slides.every(x => x.body.trim() && x.body.split('\n').every(l => l.trim().split(/\s+/).length <= 7)) },
      { text: 'At least two pictures', hint: 'Press Picture on two different slides.', check: s => s.slides.filter(x => x.pic).length >= 2 }], learned: 'If a slide can be read in five seconds, people listen to you.' },
  { id: 'off-08', after: 'pc-03', kind: 'desktop', title: 'Tidy the computer', story: 'Prepare this computer for the new school year.',
    goals: [{ text: 'Make a folder called School', hint: 'Right-click the desktop, New folder, then rename it.', check: s => s.items.some(i => i.type === 'folder' && /^school$/i.test(i.name) && !i.parent) },
      { text: 'Inside School, make two folders: Maths and English', hint: 'Open School first. Then press New folder at the bottom, twice. Rename each one.', check: s => { const p = s.items.find(i => i.type === 'folder' && /^school$/i.test(i.name) && !i.parent); return !!p && ['maths', 'english'].every(n => s.items.some(i => i.type === 'folder' && i.parent === p.id && i.name.trim().toLowerCase() === n)); } },
      { text: 'Save a document called Timetable in School', hint: 'Open Writer, type a few words, press Save as and choose School.', check: s => { const p = s.items.find(i => i.type === 'folder' && /^school$/i.test(i.name) && !i.parent); return !!p && s.items.some(i => i.type === 'file' && i.parent === p.id && /^timetable$/i.test(i.name.replace(/\.docx$/i, '').trim())); } }], learned: 'Folders inside folders keep years of work easy to find.' },
];
export const challenges = { web: bugHunts, computer: officeChallenges };
export const challengeById = id => [...bugHunts, ...officeChallenges].find(c => c.id === id);
