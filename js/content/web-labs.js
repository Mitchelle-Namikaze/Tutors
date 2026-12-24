// Coding missions for Web Design 1. Each goal has a check that runs inside a sandboxed copy of the student's page.
// check(d, w, src, t): d = document, w = window, src = the student's files, t = helper tools. Return true when done.
const page = (body, title = 'My page', head = '') => `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>${head}
</head>
<body>
${body}
</body>
</html>`;
const linked = '\n  <link rel="stylesheet" href="styles.css">';

export const webLabs = {
'web-01': {
  title: 'Change a real page',
  intro: 'This page already works. Change the code on one side and watch the page change on the other.',
  files: { 'index.html': page(`  <h1>Welcome to my website</h1>
  <p>I am learning how the web works.</p>

  <button onclick="alert('Kushe!')">Say hello</button>`, 'My first page', `
  <style>
    h1 { color: royalblue; }
  </style>`) },
  goals: [
    { text: 'HTML: change the words in the big heading', hint: 'Find <h1> and replace the words between <h1> and </h1>.', check: d => { const h = d.querySelector('h1'); return !!h && h.textContent.trim().length > 2 && h.textContent.trim() !== 'Welcome to my website'; } },
    { text: 'CSS: change the heading colour', hint: 'Find royalblue near the top. Try crimson, green or purple.', check: (d, w) => { const h = d.querySelector('h1'); return !!h && !['rgb(65, 105, 225)', 'rgb(0, 0, 0)'].includes(w.getComputedStyle(h).color); } },
    { text: 'JavaScript: make the button say something else', hint: "Change the word inside alert('…'). Keep the quotation marks.", check: (d, w, s, t) => { const b = d.querySelector('button'); if (!b) return false; b.click(); const m = t.alerts(); return m.length > 0 && m[m.length - 1].trim() !== '' && m[m.length - 1] !== 'Kushe!'; } },
    { text: 'Add a second paragraph under the first', hint: 'On a new line, type <p>Your words</p>.', check: d => [...d.querySelectorAll('p')].filter(p => p.textContent.trim()).length >= 2 },
  ],
},
'web-02': {
  title: 'Build the skeleton',
  intro: 'Someone deleted most of this page. Put the structure back.',
  files: { 'index.html': `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">

</head>
<body>

</body>
</html>` },
  goals: [
    { text: 'Give the page a title for the browser tab', hint: 'Inside <head>, type <title>My First Page</title>.', check: d => d.title.trim().length > 1 },
    { text: 'Add a main heading in the body', hint: 'Between <body> and </body>, type <h1>…</h1>.', check: d => !!d.querySelector('h1')?.textContent.trim() },
    { text: 'Add a paragraph under the heading', hint: '<p>…</p> after your </h1>.', check: d => { const h = d.querySelector('h1'), p = d.querySelector('p'); return !!h && !!p?.textContent.trim() && !!(h.compareDocumentPosition(p) & 4) && !h.contains(p); } },
    { text: 'Tell the browser the page is in English', hint: 'Add an attribute to the html tag: <html lang="en">.', check: d => /^en/i.test(d.documentElement.lang) },
    { text: 'Make one word strong, inside your paragraph', hint: 'Nest it: <p>I am <strong>learning</strong> HTML.</p>', check: d => !!d.querySelector('p strong')?.textContent.trim() },
  ],
},
'web-03': {
  title: 'Write your About Me page',
  intro: 'Use headings, paragraphs and lists to introduce yourself.',
  files: { 'index.html': page(`  <h1>About Me</h1>
  <p>My name is ...</p>

  <!-- Add your sections here -->
`, 'About Me') },
  goals: [
    { text: 'Add two section headings with <h2>', hint: 'For example <h2>My school</h2> and <h2>My hobbies</h2>.', check: d => [...d.querySelectorAll('h2')].filter(x => x.textContent.trim()).length >= 2 },
    { text: 'Make a bullet list of three things you like', hint: 'Start with <ul>, put each item in <li>…</li>, end with </ul>.', check: d => [...d.querySelectorAll('ul')].some(u => [...u.children].filter(x => x.tagName === 'LI' && x.textContent.trim()).length >= 3) },
    { text: 'Make a numbered list with three steps', hint: 'The same as a bullet list, but use <ol>.', check: d => [...d.querySelectorAll('ol')].some(u => [...u.children].filter(x => x.tagName === 'LI' && x.textContent.trim()).length >= 3) },
    { text: 'Stress a word with <em> or <strong>', hint: '<em>really</em>', check: d => !!d.querySelector('em,strong')?.textContent.trim() },
    { text: 'Keep only one <h1> on the page', hint: 'If you added another h1, change it to h2.', check: d => d.querySelectorAll('h1').length === 1 && d.querySelectorAll('h2').length > 0 },
  ],
},
'web-04': {
  title: 'Connect two pages',
  intro: 'This project has two pages and an images folder with beach.svg inside it. Link the pages and show the picture.',
  files: { 'index.html': page(`  <h1>Home</h1>
  <p>Welcome to my small website.</p>
`, 'Home'), 'about.html': page(`  <h1>About me</h1>
  <p>I live in Sierra Leone.</p>
`, 'About me') },
  goals: [
    { text: 'On the home page, link to about.html', hint: '<a href="about.html">About me</a>', check: d => !!d.querySelector('a[href="about.html"],a[href="./about.html"]')?.textContent.trim() },
    { text: 'On the about page, link back to index.html', hint: 'Open the about.html tab, then add <a href="index.html">Home</a>.', check: (d, w, s) => !!new DOMParser().parseFromString(s['about.html'], 'text/html').querySelector('a[href="index.html"],a[href="./index.html"]')?.textContent.trim() },
    { text: 'Show the picture images/beach.svg on the home page', hint: '<img src="images/beach.svg" alt="…">. Check the folder name.', check: (d, w, s) => !!new DOMParser().parseFromString(s['index.html'], 'text/html').querySelector('img[src="images/beach.svg"],img[src="./images/beach.svg"]') },
    { text: 'Describe the picture with alt text', hint: 'Write a few words that describe a beach: alt="A beach with …"', check: d => { const i = d.querySelector('img'); return !!i && (i.getAttribute('alt') || '').trim().length > 5; } },
    { text: 'Add a link to a website on the internet', hint: 'Start the address with https://', check: d => [...d.querySelectorAll('a')].some(a => /^https?:\/\/[^\s/]+\.[^\s]+/.test(a.getAttribute('href') || '') && a.textContent.trim()) },
  ],
},
'web-05': {
  title: 'Timetable and sign-up form',
  intro: 'Finish the timetable, then build a small form under it.',
  files: { 'index.html': page(`  <h1>My week</h1>

  <table border="1">
    <tr>
      <th>Day</th>
      <th>Subject</th>
    </tr>
    <tr>
      <td>Monday</td>
      <td>Mathematics</td>
    </tr>
  </table>

  <h2>Join the coding club</h2>
`, 'My timetable') },
  goals: [
    { text: 'Add two more days to the table', hint: 'Copy the whole <tr>…</tr> for Monday, paste it below and change the words.', check: d => [...d.querySelectorAll('table tr')].filter(r => r.querySelectorAll('td').length >= 2 && r.textContent.trim()).length >= 3 },
    { text: 'Give the table a caption', hint: 'Straight after <table>, type <caption>My class timetable</caption>.', check: d => !!d.querySelector('table caption')?.textContent.trim() },
    { text: 'Create a form with a text input', hint: '<form> … <input type="text" id="name" name="name"> … </form>', check: d => !!d.querySelector('form input') },
    { text: 'Connect a label to your input', hint: 'The label for="name" must match the input id="name".', check: d => [...d.querySelectorAll('form label')].some(l => l.textContent.trim() && l.control) },
    { text: 'Make the input required and add a submit button', hint: 'Add the word required inside the input tag, then <button type="submit">Join</button>.', check: d => !!d.querySelector('form input[required]') && !!d.querySelector('form button:not([type=button]),form input[type=submit]') },
  ],
},
'web-06': {
  title: 'A complete page for a real place',
  intro: 'Build a page for a shop, a school or your street. Use the elements that say what each part is.',
  files: { 'index.html': page(`  <header>
    <h1>Name of your place</h1>
  </header>

  <!-- nav -->

  <!-- main with two sections -->

  <!-- footer -->
`, 'My place') },
  goals: [
    { text: 'Add a <nav> with two links', hint: '<nav><a href="#about">About</a> <a href="#visit">Visit us</a></nav>', check: d => d.querySelectorAll('nav a[href]').length >= 2 },
    { text: 'Add a <main> with two <section> parts', hint: '<main> <section>…</section> <section>…</section> </main>', check: d => d.querySelectorAll('main section').length >= 2 },
    { text: 'Give each section a heading and a paragraph', hint: 'Inside each section: <h2>…</h2> then <p>…</p>.', check: d => { const s = [...d.querySelectorAll('main section')]; return s.length >= 2 && s.every(x => x.querySelector('h2')?.textContent.trim() && x.querySelector('p')?.textContent.trim()); } },
    { text: 'Make a nav link jump to a section', hint: 'Link: href="#about". Section: <section id="about">.', check: d => [...d.querySelectorAll('nav a[href^="#"]')].some(a => a.getAttribute('href').length > 1 && d.getElementById(a.getAttribute('href').slice(1))) },
    { text: 'Add a list, and a <footer> at the end', hint: 'Put a <ul> in one section. After </main>, add <footer><p>© Your name</p></footer>.', check: d => !!d.querySelector('ul li,ol li') && !!d.querySelector('footer')?.textContent.trim() },
  ],
},
'web-07': {
  title: 'Three ways to add CSS',
  intro: 'Style the same page in three different ways. The styles.css tab is a separate file.',
  files: { 'index.html': page(`  <h1>Three ways to add CSS</h1>
  <p id="one">Use inline CSS on me.</p>
  <h2>Use internal CSS on me</h2>
  <blockquote>Use external CSS on me.</blockquote>`, 'CSS methods', `

  <style>

  </style>`), 'styles.css': `/* This file is not connected yet. */
blockquote {
  color: purple;
  font-size: 24px;
}
` },
  goals: [
    { text: 'Inline: colour the first paragraph with a style attribute', hint: '<p id="one" style="color: green;">', check: d => !!d.querySelector('#one')?.style.color },
    { text: 'Internal: colour the <h2> inside the <style> element', hint: 'Between <style> and </style>, type h2 { color: tomato; }', check: (d, w) => { const h = d.querySelector('h2'); return !!h && !h.style.color && w.getComputedStyle(h).color !== 'rgb(0, 0, 0)'; } },
    { text: 'External: connect styles.css', hint: 'In <head>, type <link rel="stylesheet" href="styles.css">', check: (d, w, s) => !!new DOMParser().parseFromString(s['index.html'], 'text/html').querySelector('link[rel~="stylesheet"][href="styles.css"],link[rel~="stylesheet"][href="./styles.css"]') },
    { text: 'In styles.css, give the page a background colour', hint: 'Open the styles.css tab and add body { background-color: lavender; }', check: (d, w, s) => /background(-color)?\s*:/.test(s['styles.css']) && !['rgba(0, 0, 0, 0)', 'rgb(255, 255, 255)'].includes(w.getComputedStyle(d.body).backgroundColor) },
  ],
},
'web-08': {
  title: 'Style two cards',
  intro: 'The HTML is ready. Write the CSS in styles.css.',
  files: { 'styles.css': `body {
  font-family: Arial, sans-serif;
}

/* Style the heading by its id */


/* Style both cards by their class */

`, 'index.html': page(`  <h1 id="welcome">Places I know</h1>

  <div class="card">
    <h2>Lumley Beach</h2>
    <p>Long, sandy and busy at the weekend.</p>
  </div>

  <div class="card">
    <h2>Tacugama</h2>
    <p>A home for rescued chimpanzees.</p>
  </div>`, 'Places I know', linked) },
  goals: [
    { text: 'Use #welcome to colour the heading', hint: '#welcome { color: teal; }', check: (d, w, s) => /#welcome\s*\{/.test(s['styles.css']) && w.getComputedStyle(d.querySelector('#welcome')).color !== 'rgb(0, 0, 0)' },
    { text: 'Use .card to give both cards a background colour', hint: '.card { background-color: honeydew; }', check: (d, w, s) => /\.card\s*\{/.test(s['styles.css']) && d.querySelectorAll('.card').length > 1 && [...d.querySelectorAll('.card')].every(c => w.getComputedStyle(c).backgroundColor !== 'rgba(0, 0, 0, 0)') },
    { text: 'Give the cards a border', hint: 'Inside .card { }, add border: 2px solid seagreen;', check: (d, w) => { const c = d.querySelector('.card'); return !!c && w.getComputedStyle(c).borderTopStyle !== 'none' && parseFloat(w.getComputedStyle(c).borderTopWidth) > 0; } },
    { text: 'Centre the main heading', hint: 'In #welcome { }, add text-align: center;', check: (d, w) => w.getComputedStyle(d.querySelector('#welcome')).textAlign === 'center' },
    { text: 'Make the text in the cards at least 18px', hint: '.card p { font-size: 18px; }', check: (d, w) => { const p = d.querySelector('.card p'); return !!p && parseFloat(w.getComputedStyle(p).fontSize) >= 18; } },
  ],
},
'web-09': {
  title: 'Give everything room',
  intro: 'These cards are squeezed together. Use the box model and flexbox to fix the layout.',
  files: { 'styles.css': `* { box-sizing: border-box; }

body {
  font-family: Arial, sans-serif;
}

.cards {

}

.card {
  background: #e3f4ff;
  border: 2px solid #1177cc;
}
`, 'index.html': page(`  <h1>Market prices</h1>

  <div class="cards">
    <div class="card"><h2>Mango</h2><p>Sweet and ripe.</p></div>
    <div class="card"><h2>Orange</h2><p>Fresh this morning.</p></div>
    <div class="card"><h2>Pineapple</h2><p>From up the line.</p></div>
  </div>`, 'Market prices', linked) },
  goals: [
    { text: 'Put space inside each card', hint: 'In .card { }, add padding: 16px;', check: (d, w) => { const c = d.querySelector('.card'); return !!c && parseFloat(w.getComputedStyle(c).paddingLeft) >= 8 && parseFloat(w.getComputedStyle(c).paddingTop) >= 8; } },
    { text: 'Arrange the cards in a row', hint: 'In .cards { }, add display: flex;', check: (d, w) => { const c = d.querySelector('.cards'); return !!c && w.getComputedStyle(c).display === 'flex'; } },
    { text: 'Put space between the cards', hint: 'In .cards { }, add gap: 16px;', check: (d, w) => { const c = d.querySelector('.cards'); return !!c && (parseFloat(w.getComputedStyle(c).columnGap) >= 8 || parseFloat(w.getComputedStyle(d.querySelector('.card')).marginRight) >= 8); } },
    { text: 'Let the cards wrap onto a new line on a small screen', hint: 'In .cards { }, add flex-wrap: wrap;', check: (d, w) => { const c = d.querySelector('.cards'); return !!c && w.getComputedStyle(c).flexWrap === 'wrap'; } },
    { text: 'Round the corners of the cards', hint: 'In .card { }, add border-radius: 12px;', check: (d, w) => { const c = d.querySelector('.card'); return !!c && parseFloat(w.getComputedStyle(c).borderTopLeftRadius) > 0; } },
  ],
},
'web-10': {
  title: 'Talk to the console',
  intro: 'Write your first JavaScript in script.js. Messages appear in the Console under the page.',
  files: { 'script.js': `// Write your JavaScript under this line
console.log("The script is running");
`, 'index.html': page(`  <h1>My first script</h1>
  <p>Open the Console below to see messages.</p>`, 'My first script', '\n  <script src="script.js" defer></script>') },
  goals: [
    { text: 'Print your own message in the console', hint: 'console.log("I am learning JavaScript");', check: (d, w, s, t) => t.logs().some(l => l.trim().length > 2 && l !== 'The script is running' && !/^[\d.]+$/.test(l)) },
    { text: 'Let JavaScript work out 25 × 4', hint: 'console.log(25 * 4); with no quotation marks', check: (d, w, s, t) => t.logs().includes('100') && /25\s*\*\s*4|4\s*\*\s*25/.test(s['script.js']) },
    { text: 'Show a pop-up message', hint: 'alert("Welcome!");', check: (d, w, s, t) => t.alerts().some(a => a.trim()) },
    { text: 'Finish with no errors in the console', hint: 'Read the red message. It tells you which line to check.', check: (d, w, s, t) => t.errors().length === 0 && t.logs().length >= 2 },
  ],
},
'web-11': {
  title: 'Pass or try again?',
  intro: 'Store a score, then let JavaScript decide what to say.',
  files: { 'script.js': `// 1. Your name, in a variable called studentName

// 2. A score, in a variable called score

// 3. if score is at least 50, print "Pass". Otherwise print "Try again".

// 4. A function called double, that gives back a number times 2

`, 'index.html': page(`  <h1>Score checker</h1>
  <p>Look at the Console.</p>`, 'Score checker', '\n  <script src="script.js" defer></script>') },
  goals: [
    { text: 'Create studentName and put your name in it', hint: 'const studentName = "Isata";', check: (d, w, s, t) => { const v = t.read('studentName'); return typeof v === 'string' && v.trim().length > 1; } },
    { text: 'Create score and give it a number', hint: 'let score = 72; with no quotation marks', check: (d, w, s, t) => typeof t.read('score') === 'number' },
    { text: 'Use if and else to print Pass or Try again', hint: 'if (score >= 50) { console.log("Pass"); } else { console.log("Try again"); }', check: (d, w, s, t) => { const n = t.read('score'); if (typeof n !== 'number' || !/if\s*\(/.test(s['script.js']) || !/else/.test(s['script.js'])) return false; return t.logs().some(l => (n >= 50 ? /pass/i : /try again/i).test(l)) && !t.logs().some(l => (n >= 50 ? /try again/i : /pass/i).test(l)); } },
    { text: 'Write the function double, so double(6) gives 12', hint: 'function double(n) { return n * 2; }', check: (d, w, s, t) => { const f = t.read('double'); return typeof f === 'function' && f(6) === 12 && f(10) === 20; } },
  ],
},
'web-12': {
  title: 'Your interactive page',
  intro: 'Bring all three together: HTML for the parts, CSS for the look, JavaScript for the action.',
  files: { 'index.html': page(`  <h1>Hello, I am ...</h1>
  <p id="fact">Press the button to learn something about me.</p>
  <button id="show">Show a fact</button>
  <button id="mode">Night mode</button>`, 'All about me', linked + '\n  <script src="script.js" defer></script>'), 'styles.css': `body {
  font-family: Arial, sans-serif;
  padding: 24px;
}

.night {
  background: #0b1530;
  color: white;
}
`, 'script.js': `// Find the button and the paragraph
const show = document.querySelector("#show");
const fact = document.querySelector("#fact");

// When show is clicked, change the text of fact

` },
  goals: [
    { text: 'Clicking “Show a fact” changes the paragraph', hint: 'show.addEventListener("click", () => { fact.textContent = "I love football"; });', check: d => { const b = d.querySelector('#show'), f = d.querySelector('#fact'); if (!b || !f) return false; const a = f.textContent; b.click(); return f.textContent !== a && f.textContent.trim().length > 2; } },
    { text: 'Clicking “Night mode” makes the page dark', hint: 'Find #mode, listen for a click, then document.body.classList.toggle("night");', check: (d, w) => { const b = d.querySelector('#mode'); if (!b) return false; const a = w.getComputedStyle(d.body).backgroundColor; b.click(); const c = w.getComputedStyle(d.body).backgroundColor; b.click(); return a !== c; } },
    { text: 'Clicking it again makes the page light', hint: 'classList.toggle switches on and off. classList.add only switches on.', check: (d, w) => { const b = d.querySelector('#mode'); if (!b) return false; const a = w.getComputedStyle(d.body).backgroundColor; b.click(); const c = w.getComputedStyle(d.body).backgroundColor; b.click(); return a !== c && w.getComputedStyle(d.body).backgroundColor === a; } },
    { text: 'Style the buttons in styles.css', hint: 'button { background: navy; color: white; padding: 12px; }', check: (d, w, s) => /button|#show|#mode/.test(s['styles.css']) },
    { text: 'Add a list of your favourite subjects', hint: 'In index.html, add a <ul> with three <li> items.', check: d => d.querySelectorAll('ul li').length >= 3 },
  ],
},
};

export const playgroundFiles = {
  'index.html': page(`  <h1>My practice page</h1>
  <p id="message">Change anything you like. Nothing can break.</p>
  <button id="hello">Click me</button>`, 'My practice page', linked + '\n  <script src="script.js" defer></script>'),
  'styles.css': `body {
  font-family: Arial, sans-serif;
  padding: 24px;
  color: #10243f;
}

h1 {
  color: #0077cc;
}
`,
  'script.js': `const button = document.querySelector("#hello");
const message = document.querySelector("#message");

button.addEventListener("click", () => {
  message.textContent = "JavaScript made this change!";
});
`,
};

// Small ready-made pieces that students can add in the code studio.
export const snippets = [
  ['Card', 'index.html', '<div class="card">\n  <h2>Title</h2>\n  <p>Some text.</p>\n</div>\n'],
  ['Bullet list', 'index.html', '<ul>\n  <li>First</li>\n  <li>Second</li>\n  <li>Third</li>\n</ul>\n'],
  ['Table', 'index.html', '<table>\n  <tr><th>Day</th><th>Subject</th></tr>\n  <tr><td>Monday</td><td>Maths</td></tr>\n</table>\n'],
  ['Form', 'index.html', '<form>\n  <label for="name">Name</label>\n  <input id="name" name="name" required>\n  <button type="submit">Send</button>\n</form>\n'],
  ['Row of boxes', 'styles.css', '.row {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 16px;\n}\n'],
  ['Card style', 'styles.css', '.card {\n  padding: 16px;\n  border: 1px solid #c8d6e5;\n  border-radius: 12px;\n}\n'],
  ['Click counter', 'script.js', 'let count = 0;\ndocument.querySelector("#hello").addEventListener("click", () => {\n  count = count + 1;\n  console.log("Clicks: " + count);\n});\n'],
];

const svg = s => 'data:image/svg+xml,' + encodeURIComponent(s);
export const images = {
  'images/beach.svg': svg('<svg xmlns="http://www.w3.org/2000/svg" width="480" height="270" viewBox="0 0 480 270"><rect width="480" height="270" fill="#8fd8ff"/><circle cx="380" cy="62" r="30" fill="#ffd94a"/><path d="M0 120Q110 70 230 112T480 92V150H0z" fill="#3f9b6d"/><path d="M0 138h480v70H0z" fill="#1a8fd1"/><path d="M0 160q30-10 60 0t60 0 60 0 60 0 60 0 60 0 60 0 60 0" stroke="#fff" stroke-width="4" fill="none"/><path d="M0 196q120-22 240-4t240-6v84H0z" fill="#f6dba0"/><path d="M92 236Q104 160 132 112" stroke="#8a5a2b" stroke-width="10" fill="none"/><g fill="#1f7a4d"><path d="M132 112q-52-26-82 8 42-10 82-8z"/><path d="M132 112q50-34 86-2-46-8-86 2z"/><path d="M132 112q-18-48-60-46 34 14 60 46z"/><path d="M132 112q26-46 66-38-38 10-66 38z"/></g><path d="M300 178h90l-14 20h-62z" fill="#d8432f"/><path d="M344 178v-46l34 40z" fill="#fff"/></svg>'),
};
