// Reads a student's files and explains common mistakes in plain words, with the line number.
// It never blocks anything: the browser still runs the page exactly as written.
const VOID = new Set('area base br col embed hr img input link meta source track wbr'.split(' '));
const KNOWN = new Set('html head body title meta link style script h1 h2 h3 h4 h5 h6 p a img ul ol li dl dt dd table caption thead tbody tfoot tr th td form label input textarea select option optgroup button fieldset legend header nav main section article aside footer div span strong em b i u s small mark sub sup br hr blockquote q cite code pre kbd figure figcaption picture source video audio track iframe canvas svg time address abbr details summary dialog progress meter output datalist noscript template base col colgroup'.split(' '));
const NEAR = { center: 'Use CSS: text-align: center;', font: 'Use CSS to change the font.', image: 'The tag for a picture is <img>.', picutre: 'Did you mean <picture>?', paragraph: 'A paragraph is <p>.', bold: 'Use <strong>.', tittle: 'Did you mean <title>?', heading: 'Use <h1> to <h6>.', list: 'Use <ul> or <ol>.', buton: 'Did you mean <button>?', stlye: 'Did you mean <style>?', haed: 'Did you mean <head>?', bodi: 'Did you mean <body>?' };
const PROPS = { colour: 'color', 'background-colour': 'background-color', 'text-colour': 'color', 'font-colour': 'color', 'font-color': 'color', 'text-size': 'font-size', 'text-centre': 'text-align: center', bold: 'font-weight: bold', 'font-bold': 'font-weight: bold', 'border-colour': 'border-color', 'text-aline': 'text-align', 'font-familly': 'font-family', paddin: 'padding', margins: 'margin', align: 'text-align' };
const at = (s, i) => s.slice(0, i).split('\n').length;
const blank = (s, rx) => s.replace(rx, m => m.replace(/[^\n]/g, ' '));

function css(name, src, base = 0) {
  const out = [], add = (i, msg) => out.push({ file: name, line: base + at(src, i), msg });
  const s = blank(src, /\/\*[\s\S]*?(\*\/|$)/g), open = (s.match(/{/g) || []).length, close = (s.match(/}/g) || []).length;
  if (open > close) { let last = -1, depth = 0; for (let i = 0; i < s.length; i++) { if (s[i] === '{') { if (depth === 0 || last < 0) last = i; depth++; } if (s[i] === '}') { depth--; if (!depth) last = -1; } } add(Math.max(0, last), 'This { has no closing }. Add } after the last line of the rule.'); return out; }
  if (close > open) { let depth = 0; for (let i = 0; i < s.length; i++) { if (s[i] === '{') depth++; if (s[i] === '}' && --depth < 0) { add(i, 'There is one } too many here.'); return out; } } }
  for (const m of s.matchAll(/([^{};]*)\{([^{}]*)\}/g)) {
    const from = m.index + m[1].length + 1; let pos = from;
    for (const part of m[2].split(';')) {
      const lead = part.match(/^\s*/)[0].length, d = part.trim(), i = pos + lead; pos += part.length + 1; if (!d) continue;
      const c = d.indexOf(':'); if (c < 0) { add(i, /=/.test(d) ? `Use a colon, not =. Write ${d.replace(/\s*=\s*/, ': ')};` : `“${d.split('\n')[0].slice(0, 30)}” needs a colon and a value, such as color: blue;`); continue; }
      const p = d.slice(0, c).trim().toLowerCase(), v = d.slice(c + 1).trim();
      if (/\n/.test(v) && /^[^\n]*\n\s*[a-z-]+\s*:/i.test(v)) { add(i, `A semicolon is missing at the end of this line: ${p}: ${v.split('\n')[0].trim()};`); continue; }
      if (p.startsWith('--') || p.startsWith('-')) continue;
      if (PROPS[p]) add(i, `CSS does not know “${p}”. Use ${PROPS[p]}.`);
      else if (!(p.replace(/-([a-z])/g, (_, x) => x.toUpperCase()) in document.documentElement.style)) add(i, `CSS does not know the property “${p}”. Check the spelling.`);
      else if (!v) add(i, `“${p}” has no value.`);
      else if (!/var\(|env\(/.test(v) && !CSS.supports(p, v.replace(/\s*!important$/i, ''))) add(i, /^-?\d+(\.\d+)?$/.test(v) ? `“${v}” needs a unit. Write ${p}: ${v}px;` : /centre/.test(v) ? 'CSS uses American spelling: center.' : `“${v.slice(0, 30)}” does not work with ${p}. Check the spelling.`);
    }
  } return out;
}
export function check(files) {
  const out = [];
  for (const [name, raw] of Object.entries(files)) {
    if (name.endsWith('.css')) { out.push(...css(name, raw)); continue; }
    if (!name.endsWith('.html')) continue;
    const add = (i, msg) => out.push({ file: name, line: at(raw, i), msg });
    let s = blank(raw, /<!--[\s\S]*?(-->|$)/g);
    for (const m of s.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style\s*>/gi)) out.push(...css(name, m[1], at(s, m.index + m[0].indexOf('>') + 1) - 1));
    s = s.replace(/(<(style|script)\b[^>]*>)([\s\S]*?)(<\/\2\s*>)/gi, (t, a, n, c, z) => a + c.replace(/[^\n]/g, ' ') + z);
    s = s.replace(/<[a-zA-Z][^<>]*>/g, (t, i) => { if ((t.match(/"/g) || []).length % 2 === 0) return t; add(i, 'A quotation mark is missing in this tag. Every value needs one before it and one after it.'); return t.replace(/"/g, ' '); });
    const stack = [], ids = {}, labels = [], start = out.length; let m;
    const rx = /<(\\)?(\/?)([a-zA-Z][\w-]*)((?:"[^"]*"|'[^']*'|[^'"<>])*)(>|(?=<)|$)|<\\([a-zA-Z][\w-]*)>/g;
    while ((m = rx.exec(s))) {
      if (m[1] || m[6]) { add(m.index, `Use a forward slash in a closing tag: </${m[3] || m[6]}>.`); const n = (m[3] || m[6]).toLowerCase(), k = stack.map(x => x.n).lastIndexOf(n); if (k >= 0) stack.splice(k); continue; }
      const n = m[3].toLowerCase(), end = m[2] === '/', a = m[4];
      if (m[5] !== '>') { add(m.index, `The tag <${m[2]}${m[3]} is not finished. Check for a missing > or a missing quotation mark.`); if (/["']/.test(s.slice(m.index + m[0].length, m.index + m[0].length + 1)) || !m[5]) { const q = s.indexOf('>', m.index); if (q > 0) rx.lastIndex = q + 1; } if (!end && !VOID.has(n)) stack.push({ n, i: m.index, soft: true }); continue; }
      if (!KNOWN.has(n) && !n.includes('-') && !stack.some(x => x.n === 'svg')) { if (!end) add(m.index, `HTML does not know <${m[3]}>. ${NEAR[n] || 'Check the spelling.'}`); if (!end) stack.push({ n, i: m.index, soft: true }); else { const k = stack.map(x => x.n).lastIndexOf(n); if (k >= 0) stack.splice(k); } continue; }
      if (end) {
        if (VOID.has(n)) { add(m.index, `<${n}> never has a closing tag. Remove </${n}>.`); continue; }
        const k = stack.map(x => x.n).lastIndexOf(n);
        if (k < 0) { add(m.index, `</${n}> closes something that was never opened.`); continue; }
        const gone = stack.splice(k).slice(1).filter(x => !x.soft); gone.forEach((x, j) => { if (gone[j + 1]?.n === x.n) return; add(x.i, gone[j - 1]?.n === x.n || x.n === n ? `<${x.n}> is opened again here. Did you mean </${x.n}>?` : `<${x.n}> is not closed. Add </${x.n}> before </${n}>.`); });
        continue;
      }
      const attr = Object.fromEntries([...a.matchAll(/([^\s=/"']+)(?:\s*=\s*("[^"]*"|'[^']*'|[^\s"']+))?/g)].map(x => [x[1].toLowerCase(), x[2] === undefined ? '' : x[2].replace(/^["']|["']$/g, '')]));
      for (const [bad, good] of [['herf', 'href'], ['hfer', 'href'], ['scr', 'src'], ['scource', 'src'], ['clas', 'class'], ['calss', 'class'], ['atl', 'alt']]) if (bad in attr) add(m.index, `“${bad}” should be ${good}.`);
      if (n === 'img') { if (!attr.src && !('scr' in attr)) add(m.index, 'This image has no src, so the browser does not know which picture to show.'); if (!('alt' in attr)) add(m.index, 'This image has no alt text. Describe the picture in a few words.'); }
      if (n === 'a' && 'src' in attr) add(m.index, 'A link uses href, not src.');
      const f = (n === 'link' ? attr.href : n === 'script' ? attr.src : n === 'a' && /^[\w./-]+\.html$/.test(attr.href || '') ? attr.href : '')?.replace(/^\.\//, '');
      if (f && !/^https?:/.test(f) && files[f] === undefined) add(m.index, `There is no file called ${f}. The files are ${Object.keys(files).join(', ')}.`);
      if (attr.id) { if (ids[attr.id]) add(m.index, `The id “${attr.id}” is used twice. Each id may be used once. Use a class for a group.`); ids[attr.id] = 1; }
      if (n === 'label' && attr.for) labels.push([attr.for, m.index]);
      if (n === 'li' && !stack.some(x => x.n === 'ul' || x.n === 'ol')) add(m.index, '<li> belongs inside <ul> or <ol>.');
      if (!VOID.has(n) && !/\/\s*$/.test(a)) stack.push({ n, i: m.index });
    }
    for (const x of stack) if (!x.soft) add(x.i, `<${x.n}> is not closed. Add </${x.n}> after its content.`);
    for (const [f, i] of labels) if (!ids[f]) add(i, `This label is for “${f}”, but no input has id="${f}".`);
    out.splice(start, out.length, ...out.slice(start).sort((p, q) => p.line - q.line));
  }
  return out;
}
// Turns the browser's error messages into something a beginner can act on.
export function explain(msg) {
  const T = [[/^(?:Uncaught )?ReferenceError: (\S+) is not defined/, n => `JavaScript does not know “${n}”. Check the spelling and capital letters, or create it first.`], [/Cannot read properties of null \(reading '(\w+)'\)/, () => 'querySelector found nothing. Check the id or class, and the # or dot in front of it.'], [/Cannot set properties of null/, () => 'querySelector found nothing. Check the id or class, and the # or dot in front of it.'], [/Assignment to constant variable/, () => 'A const cannot change. Use let if the value must change.'], [/Invalid or unexpected token/, () => 'Often this is a missing quotation mark on this line.'], [/missing \) after argument list/, () => 'A bracket or a quotation mark is missing. Check that every ( has a ).'], [/Unexpected end of input/, () => 'Something was opened but never closed. Count your { and }.'], [/Unexpected token '(.+?)'/, t => `JavaScript did not expect ${t} here. Look at the line above it too.`], [/Identifier '(\w+)' has already been declared/, n => `“${n}” was already created. Use let or const only the first time.`], [/(\S+) is not a function/, n => `“${n}” is not a function. Check the spelling and capital letters.`]];
  for (const [rx, f] of T) { const m = msg.match(rx); if (m) return f(m[1]); } return '';
}
