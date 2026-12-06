// Übungsansicht: zeigt die Aufgaben einer Übung nacheinander, prüft und erklärt.
import { buildItems, checkInput, checkFields, checkTaps, toBin } from './model.js';
import { exerciseById } from './content.js';

export const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/**
 * Pixelraster als SVG. marks: Indizes falscher Kästchen.
 * rows: Code je Zeile, wird links neben die Zeilen geschrieben. big: fingergroße Kästchen zum Antippen.
 */
export function gridSvg(w, h, px, { interactive = false, marks = [], cls = '', rows = null, big = false } = {}) {
  const s = 10;
  const lw = rows ? w * 4.2 + 5 : 0;
  const cells = px.map((v, i) => {
    const x = lw + (i % w) * s, y = Math.floor(i / w) * s;
    return `<rect x="${x}" y="${y}" width="${s}" height="${s}" class="${v ? 'on' : 'off'}${marks.includes(i) ? ' bad' : ''}"${interactive ? ` data-cell="${i}"` : ''}/>`;
  }).join('');
  const labels = rows ? rows.map((r, y) => `<text x="${lw - 3}" y="${y * s + 7.2}" text-anchor="end" class="rowlabel">${r}</text>`).join('') : '';
  const width = lw + w * s;
  const max = big ? Math.min(width * 5.4, 380) : Math.min(w * 44, 300);
  return `<svg class="grid ${cls}${interactive ? ' edit' : ''}" viewBox="-1 -1 ${width + 2} ${h * s + 2}" style="max-width:${max}px">${labels}${cells}</svg>`;
}

/** Breite und Höhe aufgelöst */
const headHtml = ({ w, h }) => `<p class="headinfo"><span class="code">${toBin(w, 3)}</span> → Breite <b>${w}</b><span class="sep"></span><span class="code">${toBin(h, 3)}</span> → Höhe <b>${h}</b></p>`;

/** Lauflängen-Blöcke mit Zahl (und Farbe) darunter */
const runsHtml = (runs, colors) => `<div class="runs">${runs.map(r => `<span class="run${colors ? (r.black ? ' black' : ' white') : ''}"><span class="code">${r.b}</span><small>${r.n}${colors ? (r.black ? ' schwarz' : ' weiß') : ''}</small></span>`).join('')}</div>`;

export function figHtml(fig) {
  if (!fig) return '';
  let out = '';
  if (fig.grid) out += `<div class="fig">${gridSvg(fig.grid.w, fig.grid.h, fig.grid.px, { cls: fig.label ? 'orig' : '', rows: fig.grid.rows })}${fig.label ? `<p class="small">${esc(fig.label)}</p>` : ''}</div>`;
  if (fig.head) out += headHtml(fig.head);
  if (fig.runs) out += runsHtml(fig.runs, fig.colors);
  if (fig.code) out += `<p class="code">${esc(fig.code)}</p>`;
  return out;
}

/** 2^10 → 2<sup>10</sup> */
const sup = s => String(s).replace(/\^(\w+)/g, '<sup>$1</sup>');

const stepsHtml = (steps, open) => (steps && steps.length
  ? `<details class="steps"${open ? ' open' : ''}><summary>Lösungsweg</summary><ol>${steps.map(s => `<li>${sup(s)}</li>`).join('')}</ol></details>` : '');

const INPUTMODE = { bin: 'numeric', triple: 'text' };
const PLACEHOLDER = { bin: 'z. B. 101101', triple: 'z. B. 255, 0, 128' };

/**
 * Startet eine Übung in el. onDone(score, total) wird am Ende aufgerufen.
 * Gibt eine Aufräumfunktion zurück.
 */
export function mountExercise(el, ex, onDone, rand = Math.random) {
  let items, i, score, answered, cells, taps;

  function start() {
    items = buildItems(ex, rand, exerciseById);
    i = 0; score = 0;
    show();
  }

  function head() {
    return `<p class="step">Aufgabe ${i + 1} von ${items.length}</p><div class="bar"><span style="width:${(i / items.length) * 100}%"></span></div>`;
  }

  function show() {
    answered = false;
    const it = items[i];
    let body = '';
    if (it.kind === 'choice') {
      const figs = typeof it.opts[0] === 'object';
      body = `<div class="opts${figs ? ' figs' : ''}">${it.opts.map((o, k) => `<button class="opt" data-o="${k}">${figs ? figHtml(o.fig) : esc(o)}</button>`).join('')}</div>`;
    } else if (it.kind === 'input') {
      body = `<form class="answer" autocomplete="off"><input name="a" inputmode="${INPUTMODE[it.mode] || 'decimal'}" placeholder="${PLACEHOLDER[it.mode] || 'Zahl'}" aria-label="Antwort" autocapitalize="off" spellcheck="false">
        ${it.unit ? `<span class="unit">${esc(it.unit)}</span>` : ''}<button class="btn primary">Prüfen</button></form>`;
    } else if (it.kind === 'fields') {
      body = `<form class="fields${it.compact ? ' compact' : ''}" autocomplete="off">${it.fields.map((f, k) => `<label class="field${f.black ? ' black' : ''}"><span>${esc(f.label)}</span>
        <input data-f="${k}" inputmode="numeric" maxlength="${f.a.length + 8}" placeholder="${'0'.repeat(Math.min(f.a.length, 8)).replace(/0/g, '·')}" autocapitalize="off" spellcheck="false" style="max-width:${Math.max(4, f.a.length) * 0.75 + 2}em"></label>`).join('')}
        <div class="btns"><button class="btn primary">Prüfen</button></div></form>`;
    } else if (it.kind === 'tapbits') {
      taps = new Set();
      let i0 = 0;
      body = `<div class="tapcode">${it.groups.map(([label, len]) => {
        const html = `<div class="tapgroup">${label ? `<span class="tlabel">${esc(label)}</span>` : ''}<span class="tbits">${[...it.bits.slice(i0, i0 + len)].map((d, j) => `<button class="tbit" data-t="${i0 + j}">${d}</button>`).join('')}</span></div>`;
        i0 += len;
        return html;
      }).join('')}</div><p class="small" id="tapcount">0 von ${it.a.length} markiert</p>
        <div class="btns"><button class="btn primary" data-act="check-taps">Prüfen</button></div>`;
    } else if (it.kind === 'draw') {
      cells = new Array(it.w * it.h).fill(0);
      body = `<div class="fig" id="draw">${gridSvg(it.w, it.h, cells, { interactive: true, rows: it.rows, big: true })}</div><div class="btns"><button class="btn primary" data-act="check-draw">Prüfen</button></div>`;
    }
    el.innerHTML = `<section class="card quiz">${head()}<div class="q">${sup(it.q)}</div>${it.hint ? `<p class="hint">${sup(it.hint)}</p>` : ''}${figHtml(it.fig)}${body}<div id="fb"></div></section>`;
    const inp = el.querySelector('input[name=a], input[data-f]');
    if (inp) inp.focus({ preventScroll: true });
  }

  function feedback(ok, extra = '') {
    const it = items[i];
    answered = true;
    if (ok) score++;
    const last = i === items.length - 1;
    el.querySelector('#fb').innerHTML = `<div class="why ${ok ? 'ok' : 'err'}"><b>${ok ? 'Richtig!' : 'Leider falsch.'}</b>
      ${!ok && it.show ? ` Richtig ist: <b>${esc(it.show)}</b>` : ''}${it.why ? `<p>${sup(it.why)}</p>` : ''}${extra}</div>
      ${stepsHtml(it.steps, !ok)}<div class="btns"><button class="btn primary" data-act="next">${last ? 'Auswertung' : 'Weiter'}</button></div>`;
    el.querySelector('[data-act=next]').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }

  function result() {
    const pct = Math.round((score / items.length) * 100);
    onDone(score, items.length);
    const msg = pct === 100 ? 'Perfekt!' : pct >= 80 ? 'Sehr gut!' : pct >= 60 ? 'Gut, da geht noch was.' : 'Lies die Erklärung noch einmal und versuch es nochmal.';
    el.innerHTML = `<section class="card result"><p class="big">${score} von ${items.length} richtig (${pct} %)</p><p>${msg}</p>
      <div class="btns"><button class="btn primary" data-act="again">Nochmal mit neuen Aufgaben</button><button class="btn" data-act="back-topic">Zurück zum Thema</button></div></section>`;
  }

  function onClick(e) {
    const it = items[i];
    const opt = e.target.closest('[data-o]');
    if (opt && !answered && it.kind === 'choice') {
      const k = Number(opt.dataset.o);
      el.querySelectorAll('.opt').forEach((b, j) => {
        b.disabled = true;
        if (j === it.a) b.classList.add('right');
        else if (j === k) b.classList.add('wrong');
        else b.classList.add('faded');
      });
      feedback(k === it.a);
      return;
    }
    const tb = e.target.closest('[data-t]');
    if (tb && !answered) {
      const k = Number(tb.dataset.t);
      if (taps.has(k)) taps.delete(k); else taps.add(k);
      tb.classList.toggle('marked', taps.has(k));
      el.querySelector('#tapcount').textContent = `${taps.size} von ${it.a.length} markiert`;
      return;
    }
    const cell = e.target.closest('[data-cell]');
    if (cell && !answered) {
      const k = Number(cell.dataset.cell);
      cells[k] ^= 1;
      cell.setAttribute('class', cells[k] ? 'on' : 'off');
      if (navigator.vibrate) navigator.vibrate(8);
      return;
    }
    const act = e.target.closest('[data-act]');
    if (!act) return;
    if (act.dataset.act === 'check-draw' && !answered) {
      const bad = cells.map((v, k) => (v !== it.a[k] ? k : -1)).filter(k => k >= 0);
      el.querySelector('#draw').innerHTML = gridSvg(it.w, it.h, cells, { marks: bad, rows: it.rows, big: true });
      act.remove();
      feedback(bad.length === 0, bad.length ? `<p>Rot umrandet: ${bad.length} falsche${bad.length === 1 ? 's' : ''} Kästchen. So ist es richtig:</p>${gridSvg(it.w, it.h, it.a, { rows: it.rows })}` : '');
    } else if (act.dataset.act === 'check-taps' && !answered) {
      el.querySelectorAll('.tbit').forEach(b => {
        const k = Number(b.dataset.t);
        b.disabled = true;
        if (it.a.includes(k)) b.classList.add(taps.has(k) ? 'right' : 'missed');
        else if (taps.has(k)) b.classList.add('wrong');
      });
      act.remove();
      feedback(checkTaps(it, [...taps]), '<p class="small">Grün: richtig gefunden. Orange: übersehen. Rot: war gar kein Fehler.</p>');
    } else if (act.dataset.act === 'next') {
      if (++i < items.length) { show(); el.scrollIntoView({ block: 'start' }); } else result();
    } else if (act.dataset.act === 'again') start();
  }

  function onSubmit(e) {
    e.preventDefault();
    if (answered) return;
    if (items[i].kind === 'fields') {
      const inputs = [...el.querySelectorAll('input[data-f]')];
      const empty = inputs.find(x => !x.value.trim());
      if (empty) { empty.focus(); return; }
      const res = checkFields(items[i], inputs.map(x => x.value));
      inputs.forEach((x, k) => {
        x.disabled = true;
        x.classList.add(res[k] ? 'ok' : 'err');
        if (!res[k]) x.insertAdjacentHTML('afterend', `<span class="fix">${items[i].fields[k].a}</span>`);
      });
      el.querySelector('form.fields button').disabled = true;
      feedback(res.every(Boolean));
      return;
    }
    const inp = el.querySelector('input[name=a]');
    if (!inp.value.trim()) return;
    inp.disabled = true;
    el.querySelector('form.answer button').disabled = true;
    feedback(checkInput(items[i], inp.value));
  }

  function onInput(e) {
    const f = e.target.closest('input[data-f]');
    if (!f) return;
    const it = items[i];
    const k = Number(f.dataset.f);
    if (f.value.replace(/[^01]/g, '').length >= it.fields[k].a.length) {
      const next = el.querySelector(`input[data-f="${k + 1}"]`);
      if (next && !next.value) next.focus();
    }
  }

  el.addEventListener('click', onClick);
  el.addEventListener('submit', onSubmit);
  el.addEventListener('input', onInput);
  start();
  return () => { el.removeEventListener('click', onClick); el.removeEventListener('submit', onSubmit); el.removeEventListener('input', onInput); };
}
