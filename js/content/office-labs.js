// Hands-on tasks for Computer Skills. kind picks the practice tool in js/labs/.
// check(s) receives the tool's current state and returns true when the goal is done.
const has = (s, a) => s.used.has(a);
const val = (s, c) => s.value(c);
const f = (s, c) => String(s.cells[c]?.v || '').toUpperCase().replace(/\s/g, '');
const cells = (s, col, a, b) => Array.from({ length: b - a + 1 }, (_, i) => s.value(col + (a + i)));
const para = (s, rx) => s.blocks.find(b => rx.test(b.text));

export const officeLabs = {
'pc-01': {
  kind: 'computer', title: 'Meet the parts, then train your mouse', intro: 'Find each part on the desk, practise the four mouse moves, then sort hardware from software.',
  goals: [
    { text: 'Find all six parts of the computer', hint: 'Read the name at the top, then click that part in the picture.', check: s => s.parts >= 6 },
    { text: 'Do all four mouse moves', hint: 'Click once, double-click, right-click and scroll. On a phone, hold your finger down for a right-click.', check: s => s.moves.size >= 4 },
    { text: 'Sort eight things into hardware and software', hint: 'If you can touch it, it is hardware.', check: s => s.sorted >= 8 },
  ],
},
'pc-02': {
  kind: 'typing', title: 'Train your fingers', intro: 'The picture shows which finger to use. Go slowly and get the letters right.',
  goals: [
    { text: 'Finish one home row round', hint: 'Choose Home row, then type what you see.', check: s => s.runs.some(r => r.l === 'home') },
    { text: 'Score 90% accuracy in any round', hint: 'Slow down. Look at the next key, move one finger, bring it back.', check: s => s.runs.some(r => r.a >= 90) },
    { text: 'Finish a round on the top row', hint: 'Choose Top row. Reach up, then come back to the home row.', check: s => s.runs.some(r => r.l === 'top') },
  ],
},
'pc-03': {
  kind: 'desktop', title: 'Make a folder and save your work in it', intro: 'This is a practice computer. Nothing here can damage your own files.',
  goals: [
    { text: 'Make a new folder on the desktop', hint: 'Right-click an empty place on the desktop and choose New folder.', check: s => s.items.some(i => i.type === 'folder' && !i.parent && !i.fixed) },
    { text: 'Name it My Computer Lessons', hint: 'Right-click the folder and choose Rename.', check: s => s.items.some(i => i.type === 'folder' && /^my computer lessons$/i.test(i.name.trim())) },
    { text: 'Open Writer and type at least ten words about yourself', hint: 'Double-click the Writer icon.', check: s => s.items.some(i => i.type === 'file' && !i.fixed && i.text.trim().split(/\s+/).length >= 10) || s.draftWords >= 10 },
    { text: 'Save it in your folder as My-Introduction', hint: 'Press Save as. Choose the folder, then type the name.', check: s => s.items.some(i => i.type === 'file' && /^my-introduction(\.docx)?$/i.test(i.name.trim()) && s.items.some(p => p.id === i.parent && /^my computer lessons$/i.test(p.name.trim()))) },
    { text: 'Close Writer, find the file and open it again', hint: 'Close the window with the X, open your folder, then double-click the file.', check: s => s.reopened },
  ],
},
'pc-04': {
  kind: 'doc', title: 'Repair this paragraph', intro: 'Someone typed this in a hurry. Fix it using select, cut, paste and undo.',
  start: '<p>Then I walk to school with my brother.</p><p>I wake up at six o’clock and wash my face.</p><p>My favourite subjict is science because we do experiments.</p><p>I like it very very much.</p>',
  goals: [
    { text: 'Correct the spelling of “subjict”', hint: 'Click after the wrong letter i, press Backspace, then type e.', check: s => /subject/.test(s.text) && !/subjict/.test(s.text) },
    { text: 'Remove the extra “very”', hint: 'Double-click one “very” to select it, then press Delete.', check: s => /like it\s+very\s+much/.test(s.text) },
    { text: 'Move “I wake up…” so that it comes first', hint: 'Select the whole line, press Ctrl + X, click before “Then”, press Ctrl + V.', check: s => { const a = s.text.indexOf('I wake up'), b = s.text.indexOf('Then I walk'); return a >= 0 && b > a; } },
    { text: 'Use Undo, then Redo', hint: 'Ctrl + Z, then Ctrl + Y. You can also use the two arrows.', check: s => has(s, 'undo') && has(s, 'redo') },
  ],
},
'pc-05': {
  kind: 'doc', title: 'Make it look like a school document', intro: 'The words are finished. Your job is the formatting.',
  start: '<p>My School</p><p>My school is in Freetown. It has a library, a football field and a computer room.</p><p>Things I do every day</p><p>Read my notes</p><p>Practise typing</p><p>Do my homework</p>',
  goals: [
    { text: 'Centre the title “My School”', hint: 'Click in the title, then press the centre button.', check: s => para(s, /^My School$/)?.align === 'center' },
    { text: 'Turn the title into Heading 1', hint: 'Click in the title, open the style list and choose Heading 1.', check: s => para(s, /^My School$/)?.tag === 'H1' },
    { text: 'Make the word Freetown bold', hint: 'Double-click the word, then press B.', check: s => s.bold.some(t => /Freetown/.test(t) && t.length < 14) },
    { text: 'Turn the three daily tasks into a bullet list', hint: 'Select the three lines together, then press the bullet button.', check: s => s.lists.some(l => l.tag === 'UL' && l.n >= 3) },
  ],
},
'pc-06': {
  kind: 'doc', title: 'Build a school timetable', intro: 'Set up the page, then add a table.',
  start: '<p>Timetable</p><p><br></p>',
  goals: [
    { text: 'Turn the page to landscape', hint: 'Open Page, then choose Landscape.', check: s => s.page.wide },
    { text: 'Insert a table with 3 columns and at least 4 rows', hint: 'Click on the empty line, press Table and choose the size.', check: s => s.tables.some(t => t.cols >= 3 && t.rows >= 4) },
    { text: 'Type the headings Day, Subject and Time in the first row', hint: 'Click the first cell. Press Tab to move to the next one.', check: s => s.tables.some(t => /day/i.test(t.head[0]) && /subject/i.test(t.head[1]) && /time/i.test(t.head[2])) },
    { text: 'Fill in at least two days', hint: 'For example Monday, Mathematics, 9:00.', check: s => s.tables.some(t => t.filled >= 2) },
    { text: 'Write a title in the header, and add a page number', hint: 'Click the top of the page to type. Then open Page and choose Page number.', check: s => s.page.header.trim().length > 2 && s.page.number },
  ],
},
'pc-07': {
  kind: 'sheet', title: 'Make a student record sheet', intro: 'Learn where the cells are, then fill them in. Use sample names only.',
  start: { A1: 'Name', B1: 'Subject' },
  goals: [
    { text: 'Go to cell B3', hint: 'Column B, row 3. The box in the corner shows where you are.', check: s => s.visited.has('B3') },
    { text: 'Type the heading Score in C1', hint: 'Click C1, type Score, press Enter.', check: s => /^score$/i.test(String(val(s, 'C1')).trim()) },
    { text: 'Fill in five records, from row 2 to row 6', hint: 'Type a name, press Tab, type a subject, press Tab, type a score, press Enter.', check: s => [2, 3, 4, 5, 6].every(r => val(s, 'A' + r) !== '' && val(s, 'B' + r) !== '' && typeof val(s, 'C' + r) === 'number') },
    { text: 'Go to the cell two below C6', hint: 'Going down adds to the number: C7, then C8.', check: s => s.visited.has('C8') },
  ],
},
'pc-08': {
  kind: 'sheet', title: 'Tidy up a messy sheet', intro: 'The data is here, but it is hard to read and one score is wrong.',
  start: { A1: 'Name', B1: 'Subject', C1: 'Score', D1: 'Paid', A2: 'Mariama', B2: 'Mathematics', C2: '72', D2: '1250000', A3: 'Abdul', B3: 'English', C3: '540', D3: '980000', A4: 'Zainab', B4: 'Science', C4: '88', D4: '1100000', A5: 'Foday', B5: 'Mathematics', C5: '61', D5: '750000' }, widths: { A: 90, B: 64, C: 70, D: 44 },
  goals: [
    { text: 'Make the headings in row 1 bold', hint: 'Drag from A1 to D1, then press B.', check: s => ['A1', 'B1', 'C1', 'D1'].every(c => s.cells[c]?.b) },
    { text: 'Fix column D so the numbers show', hint: 'Drag the line between D and E, or double-click it.', check: s => s.width('D') >= 74 },
    { text: 'Correct Abdul’s score to 54', hint: 'Find 540 in column C, click it and type 54.', check: s => { for (let r = 2; r < 12; r++) if (/abdul/i.test(val(s, 'A' + r))) return val(s, 'C' + r) === 54; return false; } },
    { text: 'Sort the names from A to Z', hint: 'Click any name in column A, then press Sort A to Z.', check: s => { const n = cells(s, 'A', 2, 5).map(String); return has(s, 'sort') && n.every(Boolean) && n.join() === [...n].sort().join(); } },
    { text: 'Put borders around the whole table', hint: 'Drag from A1 to D5, then press Borders.', check: s => ['A1', 'D1', 'A5', 'D5', 'B3'].every(c => s.cells[c]?.bd) },
  ],
},
'pc-09': {
  kind: 'sheet', title: 'Let the sheet do the maths', intro: 'Add formulas. When a score changes, the answers must change too.',
  start: { A1: 'Name', B1: 'Maths', C1: 'English', D1: 'Total', A2: 'Mariama', B2: '72', C2: '65', A3: 'Abdul', B3: '54', C3: '70', A4: 'Zainab', B4: '88', C4: '91', A5: 'Foday', B5: '61', C5: '58', A7: 'Average', A8: 'Highest' }, bold: ['A1', 'B1', 'C1', 'D1', 'A7', 'A8'],
  goals: [
    { text: 'In D2, add Mariama’s two scores with a formula', hint: 'Type =B2+C2 or =SUM(B2:C2), then press Enter.', check: s => f(s, 'D2').startsWith('=') && /B2/.test(f(s, 'D2')) && val(s, 'D2') === val(s, 'B2') + val(s, 'C2') },
    { text: 'Fill in the totals for the other three students', hint: 'Drag the small square on the corner of D2 down to D5. You can also type each formula.', check: s => [3, 4, 5].every(r => f(s, 'D' + r).startsWith('=') && val(s, 'D' + r) === val(s, 'B' + r) + val(s, 'C' + r)) },
    { text: 'In B7, find the average Maths score', hint: '=AVERAGE(B2:B5)', check: s => f(s, 'B7') === '=AVERAGE(B2:B5)' },
    { text: 'In B8, find the highest Maths score', hint: '=MAX(B2:B5)', check: s => f(s, 'B8') === '=MAX(B2:B5)' },
    { text: 'Change one Maths score and watch the average move', hint: 'Click a score in column B, type a new number, press Enter.', check: s => f(s, 'B7').startsWith('=') && [['B2', 72], ['B3', 54], ['B4', 88], ['B5', 61]].some(([c, v]) => typeof val(s, c) === 'number' && val(s, c) !== v) },
  ],
},
'pc-10': {
  kind: 'slides', title: 'Make a short presentation', intro: 'Choose a subject you enjoy and explain it in four slides.',
  goals: [
    { text: 'Write a title and your name on the first slide', hint: 'Click the words on the slide to change them.', check: s => s.slides[0]?.title.trim().length > 2 && s.slides[0]?.body.trim().length > 1 },
    { text: 'Add three more slides', hint: 'Press New slide three times.', check: s => s.slides.length >= 4 },
    { text: 'Give every slide a title and at least one point', hint: 'Press Enter after each point to start a new one.', check: s => s.slides.length >= 4 && s.slides.every(x => x.title.trim() && x.body.trim()) },
    { text: 'Choose a theme', hint: 'Press one of the colour buttons.', check: s => s.theme !== 'plain' },
    { text: 'Change the order of your slides', hint: 'Drag a slide in the list, or use the arrows on it.', check: s => has(s, 'move') },
  ],
},
'pc-11': {
  kind: 'slides', title: 'Add pictures and present', intro: 'These slides are about preventing malaria. Improve them, then present.',
  start: { theme: 'plain', slides: [{ title: 'Stop malaria at home', body: 'Your name' }, { title: 'How it spreads', body: 'A mosquito bites a person who has malaria\nThen the same mosquito bites you\nMosquitoes that carry malaria usually bite at night and mosquitoes also like to lay their eggs in still water so every bucket, tyre and gutter near the house can become a place for them to grow if nobody empties it' }, { title: 'What we can do', body: 'Sleep under a treated net\nEmpty still water near the house\nGo to the clinic early if you have a fever' }] },
  goals: [
    { text: 'Add a picture that supports “What we can do”', hint: 'Open that slide, press Picture and choose the one that fits.', check: s => s.slides.some(x => /what we can do/i.test(x.title) && x.pic === 'net') },
    { text: 'Shorten the long point on “How it spreads”', hint: 'Keep each point under about ten words.', check: s => { const x = s.slides.find(x => /spreads/i.test(x.title)); return !!x && x.body.trim() && x.body.trim().split('\n').every(l => l.trim().split(/\s+/).length <= 12); } },
    { text: 'Choose a transition', hint: 'Open the transition list and choose Fade or Push.', check: s => s.trans !== 'none' },
    { text: 'Present from the first slide to the last', hint: 'Press Present. Click, or use the right arrow key, until the end.', check: s => has(s, 'presented') },
  ],
},
'pc-12': {
  kind: 'project', title: 'Your portfolio', intro: 'Three pieces of work, with no help this time. Choose any topic you like.',
  parts: [
    { kind: 'doc', name: 'Document', start: '<p><br></p>', goals: [
      { text: 'Document: a centred Heading 1 title', hint: 'Heading 1 in the style list, then centre.', check: s => s.blocks.some(b => b.tag === 'H1' && b.align === 'center' && b.text.trim()) },
      { text: 'Document: at least 60 words, with a list', hint: 'Write two short paragraphs and one list.', check: s => s.text.trim().split(/\s+/).length >= 60 && s.lists.some(l => l.n >= 2) }] },
    { kind: 'sheet', name: 'Sheet', start: {}, goals: [
      { text: 'Sheet: bold headings and at least four rows of data', hint: 'Headings in row 1, then one record in each row.', check: s => s.cells.A1?.b && s.cells.B1?.b && [2, 3, 4, 5].every(r => val(s, 'A' + r) !== '' && val(s, 'B' + r) !== '') },
      { text: 'Sheet: a total that uses SUM', hint: 'For example =SUM(B2:B5)', check: s => Object.keys(s.cells).some(c => /^=SUM\([A-Z]\d+:[A-Z]\d+\)$/.test(f(s, c)) && typeof val(s, c) === 'number' && val(s, c) > 0) }] },
    { kind: 'slides', name: 'Slides', goals: [
      { text: 'Slides: five slides about you and your school', hint: 'One title slide and four more.', check: s => s.slides.length >= 5 && s.slides.every(x => x.title.trim() && x.body.trim()) },
      { text: 'Slides: at least one picture and a theme', hint: 'Press Picture, then choose a colour theme.', check: s => s.theme !== 'plain' && s.slides.some(x => x.pic) }] },
  ],
  get goals() { return this.parts.flatMap(p => p.goals); },
},
};
