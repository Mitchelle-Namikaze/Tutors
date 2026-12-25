// Starter projects and the code reference for the code studio.
const page = (t, body, script = true) => `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${t}</title>
  <link rel="stylesheet" href="styles.css">${script ? '\n  <script src="script.js" defer></script>' : ''}
</head>
<body>
${body}
</body>
</html>
`;
export const starters = [
  { name: 'Empty page', about: 'Start from nothing.', files: { 'index.html': page('My page', '  <h1>My page</h1>\n'), 'styles.css': 'body {\n  font-family: Arial, sans-serif;\n  padding: 24px;\n}\n', 'script.js': '// Your JavaScript goes here\n' } },
  { name: 'All about me', about: 'A profile page with your story and hobbies.', files: { 'index.html': page('All about me', `  <header>
    <h1>Isata Kamara</h1>
    <p>Student, footballer, future web designer</p>
  </header>
  <main>
    <section>
      <h2>My story</h2>
      <p>I live in Freetown and I am learning to build websites.</p>
    </section>
    <section>
      <h2>What I like</h2>
      <ul>
        <li>Football</li>
        <li>Jollof rice</li>
        <li>Drawing</li>
      </ul>
    </section>
  </main>
  <footer>Made by me</footer>`, false), 'styles.css': `body {
  margin: 0;
  font-family: Arial, sans-serif;
  color: #12304f;
}

header {
  background: #0062c4;
  color: white;
  padding: 48px 24px;
}

main {
  max-width: 700px;
  padding: 12px 24px;
}

footer {
  padding: 24px;
  color: gray;
}
`, 'script.js': '' } },
  { name: 'Shop page', about: 'Product cards with a basket that counts.', files: { 'index.html': page('Corner shop', `  <h1>Corner shop</h1>
  <p>Basket: <strong id="count">0</strong> items</p>
  <div class="shop">
    <div class="card"><h2>Rice</h2><p>One bag</p><button>Add</button></div>
    <div class="card"><h2>Palm oil</h2><p>One litre</p><button>Add</button></div>
    <div class="card"><h2>Soap</h2><p>Three bars</p><button>Add</button></div>
  </div>`), 'styles.css': `body {
  font-family: Arial, sans-serif;
  padding: 24px;
  background: #fff8e8;
}

.shop {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}

.card {
  background: white;
  border-radius: 14px;
  padding: 18px;
  width: 150px;
}

button {
  background: #0a7a43;
  color: white;
  border: none;
  border-radius: 8px;
  padding: 10px 18px;
}
`, 'script.js': `const count = document.querySelector("#count");
let items = 0;

document.querySelectorAll(".card button").forEach((button) => {
  button.addEventListener("click", () => {
    items = items + 1;
    count.textContent = items;
  });
});
` } },
  { name: 'Quiz game', about: 'Your own questions, with a score.', files: { 'index.html': page('Quiz', `  <h1>Capital cities</h1>
  <p id="question"></p>
  <div id="answers"></div>
  <p id="score">Score: 0</p>`), 'styles.css': `body {
  font-family: Arial, sans-serif;
  padding: 24px;
  text-align: center;
}

#question {
  font-size: 24px;
}

button {
  display: block;
  width: 240px;
  margin: 10px auto;
  padding: 14px;
  font-size: 18px;
}
`, 'script.js': `const questions = [
  { text: "What is the capital of Sierra Leone?", answers: ["Freetown", "Bo", "Accra"], right: 0 },
  { text: "What is the capital of Ghana?", answers: ["Lagos", "Accra", "Dakar"], right: 1 },
  { text: "What is the capital of Liberia?", answers: ["Conakry", "Banjul", "Monrovia"], right: 2 }
];
let number = 0;
let score = 0;

function show() {
  const box = document.querySelector("#answers");
  box.innerHTML = "";
  if (number === questions.length) {
    document.querySelector("#question").textContent = "Finished!";
    return;
  }
  document.querySelector("#question").textContent = questions[number].text;
  questions[number].answers.forEach((answer, i) => {
    const button = document.createElement("button");
    button.textContent = answer;
    button.addEventListener("click", () => {
      if (i === questions[number].right) {
        score = score + 1;
      }
      number = number + 1;
      document.querySelector("#score").textContent = "Score: " + score;
      show();
    });
    box.append(button);
  });
}

show();
` } },
  { name: 'Clock', about: 'A page that knows the time.', files: { 'index.html': page('Clock', '  <h1 id="time">00:00:00</h1>\n  <p id="greeting"></p>'), 'styles.css': `body {
  font-family: Arial, sans-serif;
  background: #071d49;
  color: white;
  text-align: center;
  padding-top: 80px;
}

#time {
  font-size: 72px;
  margin: 0;
}
`, 'script.js': `function tick() {
  const now = new Date();
  document.querySelector("#time").textContent = now.toLocaleTimeString("en-GB");

  let words = "Good evening";
  if (now.getHours() < 12) {
    words = "Good morning";
  } else if (now.getHours() < 17) {
    words = "Good afternoon";
  }
  document.querySelector("#greeting").textContent = words;
}

tick();
setInterval(tick, 1000);
` } },
  { name: 'Drawing board', about: 'Draw with your finger or the mouse.', files: { 'index.html': page('Drawing board', '  <h1>Drawing board</h1>\n  <input type="color" id="colour" value="#0062c4">\n  <button id="clear">Clear</button>\n  <canvas id="board" width="600" height="360"></canvas>'), 'styles.css': `body {
  font-family: Arial, sans-serif;
  padding: 20px;
}

canvas {
  display: block;
  margin-top: 14px;
  width: 100%;
  max-width: 600px;
  border: 2px solid #12304f;
  border-radius: 12px;
  touch-action: none;
}
`, 'script.js': `const board = document.querySelector("#board");
const pen = board.getContext("2d");
let drawing = false;

function place(event) {
  const box = board.getBoundingClientRect();
  const scale = board.width / box.width;
  return [(event.clientX - box.left) * scale, (event.clientY - box.top) * scale];
}

board.addEventListener("pointerdown", (event) => {
  drawing = true;
  pen.beginPath();
  pen.moveTo(...place(event));
});

board.addEventListener("pointermove", (event) => {
  if (!drawing) return;
  pen.lineWidth = 5;
  pen.lineCap = "round";
  pen.strokeStyle = document.querySelector("#colour").value;
  pen.lineTo(...place(event));
  pen.stroke();
});

window.addEventListener("pointerup", () => { drawing = false; });

document.querySelector("#clear").addEventListener("click", () => {
  pen.clearRect(0, 0, board.width, board.height);
});
` } },
];
// [name, what it does, code]
export const reference = {
  'index.html': [
    ['Heading', 'A title. h1 is the biggest idea, h2 a section.', '<h2>My section</h2>\n'], ['Paragraph', 'Normal text.', '<p>Some text.</p>\n'], ['Link', 'Goes to another page or website.', '<a href="https://example.com">Visit</a>\n'], ['Image', 'Shows a picture. alt describes it.', '<img src="images/beach.svg" alt="A beach with palm trees" width="300">\n'],
    ['Bullet list', 'Items in any order.', '<ul>\n  <li>First</li>\n  <li>Second</li>\n</ul>\n'], ['Numbered list', 'Steps in order.', '<ol>\n  <li>Boil the water</li>\n  <li>Add the rice</li>\n</ol>\n'], ['Table', 'Rows and columns.', '<table>\n  <tr><th>Day</th><th>Subject</th></tr>\n  <tr><td>Monday</td><td>Maths</td></tr>\n</table>\n'], ['Form', 'Asks for information.', '<form>\n  <label for="name">Name</label>\n  <input id="name" name="name" required>\n  <button type="submit">Send</button>\n</form>\n'],
    ['Button', 'Something to press.', '<button id="go">Press me</button>\n'], ['Box', 'Groups things, so CSS can style them.', '<div class="card">\n  <h2>Title</h2>\n  <p>Text</p>\n</div>\n'], ['Bold and stress', 'Important words, stressed words.', '<p>Come <strong>today</strong>, <em>please</em>.</p>\n'], ['Page parts', 'Top, links, main part, bottom.', '<header></header>\n<nav></nav>\n<main></main>\n<footer></footer>\n'],
  ],
  'styles.css': [
    ['Text colour', 'Colours the words.', 'p {\n  color: navy;\n}\n'], ['Background', 'Colours the space behind.', 'body {\n  background-color: ivory;\n}\n'], ['Text size', 'Bigger or smaller letters.', 'p {\n  font-size: 20px;\n}\n'], ['Centre text', 'Puts text in the middle.', 'h1 {\n  text-align: center;\n}\n'],
    ['Space inside', 'Between the content and the edge.', '.card {\n  padding: 16px;\n}\n'], ['Space outside', 'Between this box and the next.', '.card {\n  margin: 16px;\n}\n'], ['Border and corners', 'A line around, with round corners.', '.card {\n  border: 2px solid teal;\n  border-radius: 12px;\n}\n'], ['Row', 'Children side by side, wrapping on a phone.', '.row {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 16px;\n}\n'],
    ['When the mouse is over', 'Changes on hover.', 'button:hover {\n  background: gold;\n}\n'], ['Only on phones', 'Rules for narrow screens.', '@media (max-width: 600px) {\n  h1 {\n    font-size: 28px;\n  }\n}\n'],
  ],
  'script.js': [
    ['Print a message', 'Shows it in the Console.', 'console.log("Hello");\n'], ['Variable', 'Remembers a value that can change.', 'let score = 0;\n'], ['Constant', 'Remembers a value that stays the same.', 'const passMark = 50;\n'], ['Decision', 'Does one thing or the other.', 'if (score >= 50) {\n  console.log("Pass");\n} else {\n  console.log("Try again");\n}\n'],
    ['Repeat', 'Does something several times.', 'for (let i = 1; i <= 5; i++) {\n  console.log(i);\n}\n'], ['Function', 'A named job that you can call again.', 'function double(n) {\n  return n * 2;\n}\n'], ['Find an element', 'Gets something from the page.', 'const title = document.querySelector("h1");\n'], ['Change text', 'Writes new words on the page.', 'document.querySelector("h1").textContent = "New title";\n'],
    ['Click', 'Runs when a button is pressed.', 'document.querySelector("button").addEventListener("click", () => {\n  console.log("Clicked");\n});\n'], ['Random number', 'A number from 1 to 6, like a die.', 'const die = Math.floor(Math.random() * 6) + 1;\n'],
  ],
};
