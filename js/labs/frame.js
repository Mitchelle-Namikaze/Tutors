// Goal list that sits beside a practice tool and checks goals as the learner works.
import { $, safe, rich, icon, toast, splash } from '../core.js';
export function goalPanel(el, goals, done, { onGoal, onAll }) {
  const open = new Set();
  const draw = () => {
    const next = goals.findIndex((g, i) => !done.has(i));
    el.innerHTML = `<div class="goals-top"><b>${done.size} of ${goals.length} done</b><span class="bar"><i style="width:${done.size / goals.length * 100}%"></i></span></div><ol>${goals.map((g, i) => `<li class="${done.has(i) ? 'ok' : i === next ? 'now' : ''}"><span class="tick">${done.has(i) ? icon('check', 16) : ''}</span><div><span>${rich(g.text)}</span>${done.has(i) ? '' : `<details data-i="${i}" ${open.has(i) ? 'open' : ''}><summary>Hint</summary><p class="hint">${safe(g.hint)}</p></details>`}</div></li>`).join('')}</ol>`;
  };
  el.addEventListener('toggle', e => { const i = +e.target.dataset.i; e.target.open ? open.add(i) : open.delete(i); }, true);
  draw();
  return (state, from = 0, list = goals) => {
    let any = false;
    list.forEach((g, k) => { const i = from + k; if (done.has(i)) return; let ok = false; try { ok = !!g.check(state); } catch { /* not ready yet */ } if (ok) { done.add(i); any = true; onGoal?.(i); } });
    if (any) { draw(); splash($('.bar', el), 18); if (done.size === goals.length) onAll?.(); else toast('Goal done. Keep going.', 'good'); }
  };
}
