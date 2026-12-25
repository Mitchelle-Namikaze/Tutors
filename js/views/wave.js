// The wave map: twelve lessons ride one long wave. The ball from the WindWave mark shows where the learner is.
import { safe, icon } from '../core.js';
const y = x => 176 + Math.sin(x / 118 + .5) * 40 + Math.sin(x / 47) * 9;
const line = (f, a = 0, b = 1320) => { let d = `M${a} ${f(a)}`; for (let x = a + 12; x <= b; x += 12) d += `L${x} ${f(x).toFixed(1)}`; return d; };
export function waveMap(course, done, { current, link = 'lesson-' } = {}) {
  const X = i => 66 + i * 108, cur = current ?? course.lessons.findIndex(l => !done.has(l.id)), at = cur < 0 ? 11 : cur;
  const top = line(y);
  return `<div class="wavemap" data-at="${at}"><div class="wm-in"><svg viewBox="0 0 1320 330" preserveAspectRatio="none" aria-hidden="true"><path class="w3" d="${line(x => 142 + Math.sin(x / 150 + 2) * 26)}V330H0z"/><path class="w2" d="${line(x => 160 + Math.sin(x / 100 + 4) * 24)}V330H0z"/><path class="w1" d="${top}V330H0z"/><path class="foam" d="${top}"/></svg>
  ${course.lessons.map((l, i) => { const ok = done.has(l.id), me = i === at && cur >= 0; return `<a class="buoy ${ok ? 'ok' : ''} ${me ? 'me' : ''}" href="#${link}${l.id}" style="left:${X(i) / 13.2}%;top:${y(X(i)) / 3.3}%"><span class="dot">${ok ? icon('check', 20) : i + 1}</span><span class="lbl">${safe(l.title)}</span></a>`; }).join('')}
  <svg class="boatling" style="left:${at > 8 ? 9 : 85}%;top:${y(at > 8 ? 119 : 1122) / 3.3 - 21}%" viewBox="0 0 130 90" aria-hidden="true"><path d="M62 6v52" stroke="#6b3f22" stroke-width="4"/><path d="M66 8q38 14 40 46H66z" fill="#fff"/><path d="M58 16Q34 30 30 54h28z" fill="#ffd23f"/><path d="M6 58q58 12 118-4-8 32-34 32H36Q12 84 6 58z" fill="#d8362c"/><path d="M10 66q54 11 110-3" stroke="#ffd23f" stroke-width="5" fill="none"/></svg>
  ${cur >= 0 ? `<span class="ball" style="left:${X(at) / 13.2}%;top:${y(X(at)) / 3.3}%"></span>` : ''}</div></div>`;
}
export const sea = `<svg class="sea" viewBox="0 0 1200 220" preserveAspectRatio="none" aria-hidden="true"><path class="w3" d="M0 70Q150 10 300 70T600 70T900 70T1200 70V220H0z"/><path class="w2" d="M0 110Q100 60 240 104T520 112T840 100T1200 112V220H0z"/><path class="w1" d="M0 150Q170 100 340 148T700 150T1040 142T1200 150V220H0z"/></svg>`;
export const bigWave = `<svg class="bigwave" viewBox="0 0 800 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><circle cx="560" cy="300" r="66" class="orb"/>
<path class="b4" d="M0 470Q180 380 330 470T800 430V900H0z"/>
<path class="b3" d="M0 640C150 640 250 520 330 360C400 220 540 140 660 190C760 232 790 330 752 400C742 330 690 292 630 304C540 322 510 430 560 530C610 630 720 660 800 650V900H0z"/>
<path class="b2" d="M0 690C190 690 290 590 370 440C430 326 530 240 640 262C700 274 740 310 748 352C716 316 670 304 624 318C534 346 506 446 552 540C600 640 720 690 800 684V900H0z"/>
<path class="b1" d="M0 730C200 742 330 660 420 510C450 460 480 420 514 390C490 470 510 550 560 610C620 680 720 716 800 712V900H0z"/>
<g class="spray"><circle cx="742" cy="430" r="7"/><circle cx="720" cy="456" r="5"/><circle cx="764" cy="462" r="4"/><circle cx="700" cy="428" r="4"/><circle cx="738" cy="492" r="5"/><circle cx="694" cy="480" r="3"/></g>
<path class="b0" d="M0 800Q110 760 220 796T440 800T660 790T800 800V900H0z"/></svg>`;
