// Oberfläche: Startseite, Themenseite, Übung. Navigation über den URL-Hash, damit die Zurück-Taste funktioniert.
import { TOPICS, topicById } from './content.js';
import { KEY, migrate, freshState, recordExercise, topicProgress } from './model.js';
import { mountExercise, esc } from './exercises.js';
import { mountTool } from './tools.js';

export const APP_VERSION = '1.3.0';   // muss VERSION in sw.js entsprechen (Test prüft das)
const $ = s => document.querySelector(s);

let S = load();
let cleanups = [];

function load() {
  try { const r = localStorage.getItem(KEY); return migrate(r ? JSON.parse(r) : null); } catch { return freshState(); }
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* ohne Speicher läuft die App trotzdem */ }
}

function route() {
  const [, kind, id] = location.hash.match(/^#\/(t|e)\/([\w-]+)/) || [];
  return { kind, id };
}

function homeView() {
  const total = TOPICS.reduce((n, t) => n + t.exercises.length, 0);
  const done = TOPICS.reduce((n, t) => n + topicProgress(S, t).done, 0);
  const items = TOPICS.map((t, i) => {
    const p = topicProgress(S, t);
    const fin = p.done === p.total;
    return `<li><a class="topic${fin ? ' done' : ''}" href="#/t/${t.id}">
      <span class="num">${fin ? '✓' : t.id === 'ka' ? '★' : i + 1}</span>
      <span class="txt"><b>${esc(t.title)}</b><small>${esc(t.short)}</small></span>
      <span class="exn">${p.done}/${p.total}</span></a></li>`;
  }).join('');
  return `<div class="hero"><h1>Digi</h1><p>Digitale Bilder · Informatik 8. Klasse</p><p class="small">${done} von ${total} Übungen gemacht</p></div>
    <ol class="topics">${items}</ol>
    <p class="small center">Dein Fortschritt bleibt nur auf diesem Gerät. <button class="link" data-act="reset">Zurücksetzen</button> · Version ${APP_VERSION}</p>`;
}

/** Ein Erklärabschnitt: Kernsatz, Stichpunkte, Schritte, Warnung, Beispiel, Aufklappbares */
function sectionHtml(s) {
  return `<section class="card learn"><h3>${s.h}</h3>
    ${s.key ? `<p class="key">${s.key}</p>` : ''}
    ${s.list ? `<ul>${s.list.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}
    ${s.steps ? `<ol class="nsteps">${s.steps.map(x => `<li>${x}</li>`).join('')}</ol>` : ''}
    ${s.warn ? `<p class="warn"><b>Achtung:</b> ${s.warn}</p>` : ''}
    ${s.ex ? `<p class="example"><b>Beispiel:</b><br>${s.ex}</p>` : ''}
    ${s.more ? `<details class="more"><summary>Mehr dazu</summary>${s.more.map(x => `<p>${x}</p>`).join('')}</details>` : ''}
  </section>`;
}

function topicView(t) {
  const exs = t.exercises.map(e => {
    const r = S.ex[e.id];
    return `<li><a class="exbtn${r ? ' done' : ''}" href="#/e/${e.id}"><span>${esc(e.title)}</span><span class="score">${r ? Math.round(r.best * 100) + ' %' : ''}</span></a></li>`;
  }).join('');
  return `<a class="back" href="#/">‹ Alle Themen</a>
    <div class="hero"><h1>${esc(t.title)}</h1></div>
    <section class="card tldr"><h3>Das Wichtigste</h3><ul>${t.tldr.map(x => `<li>${x}</li>`).join('')}</ul>
      <p><a class="jump" href="#uebungen" data-jump>Direkt zu den Übungen ↓</a></p></section>
    ${t.learn.map(sectionHtml).join('')}
    ${t.tool ? '<div id="tool"></div>' : ''}
    <section class="card merk"><h3>Merksätze fürs Heft</h3><ul>${t.merk.map(m => `<li>${m.replace(/\^(\w+)/g, '<sup>$1</sup>')}</li>`).join('')}</ul></section>
    <section class="card" id="uebungen"><h3>Übungen</h3><ul class="exlist">${exs}</ul></section>`;
}

function render() {
  cleanups.forEach(f => f());
  cleanups = [];
  const main = $('#view');
  const { kind, id } = route();
  if (kind === 'e') {
    const t = TOPICS.find(x => x.exercises.some(e => e.id === id));
    const ex = t && t.exercises.find(e => e.id === id);
    if (ex) {
      main.innerHTML = `<a class="back" href="#/t/${t.id}">‹ ${esc(t.title)}</a><div class="hero"><h1>${esc(ex.title)}</h1></div><div id="ex"></div>`;
      cleanups.push(mountExercise($('#ex'), ex, (score, total) => { S = recordExercise(S, ex.id, score, total); save(); }));
      window.scrollTo(0, 0);
      return;
    }
  }
  const t = kind === 't' && topicById(id);
  if (t) {
    main.innerHTML = topicView(t);
    if (t.tool) cleanups.push(mountTool($('#tool'), t.tool));
  } else main.innerHTML = homeView();
  window.scrollTo(0, 0);
}

document.addEventListener('click', e => {
  const jump = e.target.closest('[data-jump]');
  if (jump) { e.preventDefault(); $('#uebungen').scrollIntoView({ behavior: 'smooth' }); return; }
  const act = e.target.closest('[data-act]');
  if (!act) return;
  if (act.dataset.act === 'back-topic') {
    const t = TOPICS.find(x => x.exercises.some(ex => ex.id === route().id));
    location.hash = t ? `#/t/${t.id}` : '#/';
  } else if (act.dataset.act === 'reset' && confirm('Fortschritt wirklich löschen?')) {
    S = freshState(); save(); render();
  }
});

window.addEventListener('hashchange', render);
render();

if ('serviceWorker' in navigator) {
  const hadController = !!navigator.serviceWorker.controller;
  let reloaded = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadController || reloaded || route().kind === 'e') return;
    reloaded = true;
    location.reload();
  });
  navigator.serviceWorker.register('sw.js').then(r => r.update()).catch(() => {});
}
