// Werkzeuge zum Ausprobieren auf den Themenseiten: Binär-Schalter, Pixel-Raster, RGB-Regler.
import { toBin, swEncode, rleEncode, rowsText } from './model.js';
import { gridSvg } from './exercises.js';

const TITLES = { bits: 'Ausprobieren: Binär-Schalter', pixel: 'Ausprobieren: Pixel-Raster', rgb: 'Ausprobieren: RGB-Mischer' };

/** Startet das Werkzeug name in el, gibt eine Aufräumfunktion zurück. */
export function mountTool(el, name) {
  const T = { bits: bitsTool, pixel: pixelTool, rgb: rgbTool }[name];
  el.innerHTML = `<section class="card tool"><h3>${TITLES[name]}</h3><div class="tbody"></div></section>`;
  return T(el.querySelector('.tbody'));
}

function bitsTool(el) {
  const N = 10;
  let on = new Array(N).fill(0);
  const draw = () => {
    const val = on.reduce((s, v, k) => s + v * 2 ** (N - 1 - k), 0);
    const used = on.map((v, k) => (v ? 2 ** (N - 1 - k) : 0)).filter(Boolean);
    el.innerHTML = `<p class="small">Tippe auf die Lämpchen. Jede Stelle ist doppelt so viel wert wie die rechts daneben.</p>
      <div class="bits">${on.map((v, k) => `<button class="bit${v ? ' on' : ''}" data-bit="${k}"><b>${v}</b><small>${2 ** (N - 1 - k)}</small></button>`).join('')}</div>
      <p class="out">Binär <b class="mono">${toBin(val)}</b> = Dezimal <b>${val}</b></p>
      <p class="small">${used.length ? `${used.join(' + ')} = ${val}` : 'Alle aus: 0'}</p>
      <div class="btns"><button class="btn" data-clear>Alle aus</button></div>`;
  };
  const onClick = e => {
    const b = e.target.closest('[data-bit]');
    if (b) { on[Number(b.dataset.bit)] ^= 1; draw(); }
    if (e.target.closest('[data-clear]')) { on = new Array(N).fill(0); draw(); }
  };
  el.addEventListener('click', onClick);
  draw();
  return () => el.removeEventListener('click', onClick);
}

function pixelTool(el) {
  let w = 6, h = 5, px = new Array(w * h).fill(0);
  const sel = (n, v) => `<select data-dim="${n}">${[2, 3, 4, 5, 6, 7].map(k => `<option${k === v ? ' selected' : ''}>${k}</option>`).join('')}</select>`;
  const draw = () => {
    const code = swEncode(w, h, px);
    const rle = rleEncode(px);
    el.innerHTML = `<p class="small">Tippe Kästchen an (schwarz = 1). Darunter siehst du sofort beide Codierungen.</p>
      <p class="dims">Breite ${sel('w', w)} Höhe ${sel('h', h)}</p>
      <div class="fig">${gridSvg(w, h, px, { interactive: true })}</div>
      <p><b>1 Bit pro Pixel</b> (Breite, Höhe, dann Zeilen):<br><span class="code">${code.slice(0, 3)} ${code.slice(3, 6)} | ${rowsText(w, px)}</span></p>
      <p><b>Lauflänge</b> (3-Bit-Blöcke, Start mit Weiß):<br><span class="code">${rle.join(' ')}</span></p>
      <p class="small">Pixel: ${w * h} Bit, Lauflänge: ${rle.length} · 3 = ${rle.length * 3} Bit, also ${Math.round((rle.length * 3) / (w * h) * 100)} % der Größe.</p>
      <div class="btns"><button class="btn" data-clear>Leeren</button></div>`;
  };
  const onClick = e => {
    const c = e.target.closest('[data-cell]');
    if (c) { px[Number(c.dataset.cell)] ^= 1; draw(); }
    if (e.target.closest('[data-clear]')) { px = new Array(w * h).fill(0); draw(); }
  };
  const onChange = e => {
    const d = e.target.closest('[data-dim]');
    if (!d) return;
    if (d.dataset.dim === 'w') w = Number(d.value); else h = Number(d.value);
    px = new Array(w * h).fill(0);
    draw();
  };
  el.addEventListener('click', onClick);
  el.addEventListener('change', onChange);
  draw();
  return () => { el.removeEventListener('click', onClick); el.removeEventListener('change', onChange); };
}

function rgbTool(el) {
  const v = [255, 128, 0];
  const names = ['R', 'G', 'B'];
  el.innerHTML = `<p class="small">Schieb die Regler. So mischt ein Bildschirm Licht (additiv).</p>
    <div class="swatch"></div>
    ${names.map((n, k) => `<label class="slider s${n}"><b>${n}</b><input type="range" min="0" max="255" value="${v[k]}" data-ch="${k}"><span class="val"></span></label>`).join('')}
    <p class="out"></p>
    <div class="btns">${[['Weiß', 255, 255, 255], ['Schwarz', 0, 0, 0], ['Gelb', 255, 255, 0], ['Cyan', 0, 255, 255], ['Magenta', 255, 0, 255], ['Grau', 128, 128, 128]]
    .map(([n, r, g, b]) => `<button class="btn small" data-set="${r},${g},${b}">${n}</button>`).join('')}</div>`;
  const update = () => {
    el.querySelector('.swatch').style.background = `rgb(${v.join(',')})`;
    el.querySelectorAll('[data-ch]').forEach((s, k) => { s.value = v[k]; s.nextElementSibling.textContent = v[k]; });
    el.querySelector('.out').innerHTML = `(R, G, B) = <b>(${v.join(', ')})</b><br><span class="code">${v.map(x => toBin(x, 8)).join(' ')}</span>`;
  };
  const onInput = e => { const s = e.target.closest('[data-ch]'); if (s) { v[Number(s.dataset.ch)] = Number(s.value); update(); } };
  const onClick = e => { const b = e.target.closest('[data-set]'); if (b) { b.dataset.set.split(',').forEach((x, k) => { v[k] = Number(x); }); update(); } };
  el.addEventListener('input', onInput);
  el.addEventListener('click', onClick);
  update();
  return () => { el.removeEventListener('input', onInput); el.removeEventListener('click', onClick); };
}
