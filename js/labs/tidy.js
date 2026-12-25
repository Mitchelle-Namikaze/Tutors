// Fixes only the spaces at the start of each line, so the shape of the code shows what is inside what.
const VOID = /^(area|base|br|col|embed|hr|img|input|link|meta|source|track|wbr)$/i;
function braces(lines, depth = 0) {
  let tick = false, comment = false;
  return lines.map(raw => {
    if (tick) { if ((raw.match(/`/g) || []).length % 2) tick = false; return raw; } // never touch text inside backticks
    const t = raw.trim(); if (!t) return '';
    const bare = t.replace(/\/\*.*?\*\//g, '').replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`/g, '""').replace(/\/\/.*$/, '');
    if (comment) { if (t.includes('*/')) comment = false; return '  '.repeat(depth) + (t[0] === '*' ? ' ' : '') + t; } if (/\/\*/.test(bare)) comment = true;
    const lead = bare.match(/^[})\]]+/)?.[0].length || 0, up = (bare.match(/[{([]/g) || []).length, down = (bare.match(/[})\]]/g) || []).length, here = Math.max(0, depth - (lead ? 1 : 0));
    // Several brackets that open and close on one line count as one step.
    depth = Math.max(0, depth + Math.sign(up - down)); if ((bare.match(/`/g) || []).length % 2) tick = true; return '  '.repeat(here) + t;
  });
}
export function tidy(name, src) {
  const lines = src.replace(/\t/g, '  ').split('\n'); if (!name.endsWith('.html')) return braces(lines).join('\n').replace(/\n{3,}/g, '\n\n');
  const out = []; let depth = 0, block = null, buf = [], keep = false;
  for (const raw of lines) {
    if (keep) { out.push(raw); if (/<\/(pre|textarea)\s*>/i.test(raw)) keep = false; continue; }
    const t = raw.trim();
    if (block) { if (new RegExp(`^</${block}`, 'i').test(t)) { out.push(...braces(buf).map(l => l ? '  '.repeat(depth) + l : '')); buf = []; block = null; depth = Math.max(0, depth - 1); out.push('  '.repeat(depth) + t); } else buf.push(raw); continue; }
    if (!t) { out.push(''); continue; }
    let d = 0, low = 0; for (const m of t.replace(/<!--.*?-->/g, '').matchAll(/<(\/?)([a-z][\w-]*)(?:"[^"]*"|'[^']*'|[^'">])*?(\/?)>/gi)) { if (VOID.test(m[2]) || m[3] || /^html$/i.test(m[2])) continue; d += m[1] ? -1 : 1; low = Math.min(low, d); }
    out.push('  '.repeat(Math.max(0, depth + low)) + t); depth = Math.max(0, depth + d);
    const b = t.match(/<(script|style)\b[^>]*>(?!.*<\/\1)/i); if (b) block = b[1]; if (/<(pre|textarea)\b/i.test(t) && !/<\/(pre|textarea)/i.test(t)) keep = true;
  }
  if (buf.length) out.push(...buf); return out.join('\n').replace(/\n{3,}/g, '\n\n');
}
