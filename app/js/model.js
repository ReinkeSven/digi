// Rechenlogik, Aufgabengeneratoren und Lernstand.
// Reine Funktionen ohne DOM; Zufall (rand) ist injizierbar, damit testbar.

/* ---------- Zahlen ---------- */

/** Deutsche Schreibweise: 2 073 600 bzw. 15,2 */
export function fmt(x, digits = 0) {
  const fixed = Number(x).toFixed(digits);
  const [int, frac] = fixed.split('.');
  const sign = int.startsWith('-') ? '-' : '';
  const g = int.replace('-', '').replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return sign + g + (frac ? ',' + frac : '');
}

export const toBin = (n, width = 0) => n.toString(2).padStart(width, '0');
export const fromBin = s => parseInt(s, 2);
export const colorsFor = bits => 2 ** bits;

/** Kleinste Farbtiefe (Bit), mit der man mindestens n Farben darstellen kann */
export function bitsFor(n) {
  let k = 1;
  while (2 ** k < n) k++;
  return k;
}

/** Zerlegung in Zweierpotenzen, größte zuerst: 45 → [32, 8, 4, 1] */
export function powerParts(n) {
  const parts = [];
  for (let p = 1 << 30; p >= 1; p >>= 1) if (n & p) parts.push(p);
  return parts;
}

export const fileBits = (w, h, depth) => w * h * depth;
/** Druckgröße in cm: Pixel geteilt durch dpi ergibt Zoll, 1 Zoll = 2,54 cm */
export const printCm = (px, dpi) => (px / dpi) * 2.54;

/* ---------- Schwarz-Weiß-Code: 3 Bit Breite, 3 Bit Höhe, dann 1 Bit je Pixel (1 = schwarz) ---------- */

export function swEncode(w, h, px) {
  return toBin(w, 3) + toBin(h, 3) + px.join('');
}

export function swDecode(code) {
  const c = String(code).replace(/\s+/g, '');
  const w = fromBin(c.slice(0, 3));
  const h = fromBin(c.slice(3, 6));
  const px = c.slice(6).split('').map(Number);
  return { w, h, px };
}

/** Pixel zeilenweise als Gruppen: '01010 11111 …' */
export const rowsText = (w, px) => px.join('').match(new RegExp(`.{1,${w}}`, 'g')).join(' ');

/* ---------- Lauflängencodierung ---------- */

/**
 * Lauflängen, beginnend mit Weiß. Ist ein Lauf länger als der größte Wert (bei 3 Bit: 7),
 * wird er geteilt und dazwischen ein Lauf der Länge 0 der anderen Farbe eingefügt.
 */
export function rleRuns(px, bits = 3) {
  const max = 2 ** bits - 1;
  const runs = [];
  let color = 0;
  let i = 0;
  while (i < px.length) {
    let count = 0;
    while (i + count < px.length && px[i + count] === color) count++;
    i += count;
    while (count > max) { runs.push(max, 0); count -= max; }
    runs.push(count);
    color ^= 1;
  }
  return runs;
}

export const rleEncode = (px, bits = 3) => rleRuns(px, bits).map(r => toBin(r, bits));

export function rleDecode(blocks) {
  const px = [];
  let color = 0;
  for (const b of blocks) {
    const n = typeof b === 'number' ? b : fromBin(b);
    for (let k = 0; k < n; k++) px.push(color);
    color ^= 1;
  }
  return px;
}

/* ---------- Verlustbehaftete Regel (vgl. Probe-KA 4b) ---------- */

/**
 * Weiße Pixel bleiben. Schwarze Pixel bleiben nur schwarz, wenn die Nachbarn in Richtung mode schwarz sind.
 * mode: 'ud' oberer UND unterer, 'lr' linker UND rechter, 'udOr' oberer ODER unterer
 */
export function erode(w, h, px, mode = 'ud') {
  const at = (x, y) => (x >= 0 && y >= 0 && x < w && y < h ? px[y * w + x] : 0);
  return px.map((v, i) => {
    if (!v) return 0;
    const x = i % w, y = Math.floor(i / w);
    if (mode === 'lr') return at(x - 1, y) && at(x + 1, y) ? 1 : 0;
    if (mode === 'udOr') return at(x, y - 1) || at(x, y + 1) ? 1 : 0;
    return at(x, y - 1) && at(x, y + 1) ? 1 : 0;
  });
}

/* ---------- Eingaben prüfen ---------- */

/** Liest deutsche und englische Schreibweisen: '2 073 600', '2.073.600', '15,2', '15.2' */
export function parseNum(str) {
  let s = String(str).trim().replace(/[\s\u202f\u00a0]/g, '');
  if (!s) return NaN;
  if (s.includes(',')) s = s.replace(/\./g, '').replace(',', '.');
  else if ((s.match(/\./g) || []).length > 1 || /^\d{1,3}\.\d{3}$/.test(s)) s = s.replace(/\./g, '');
  return /^-?\d+(\.\d+)?$/.test(s) ? Number(s) : NaN;
}

const digitsOnly = s => String(s).replace(/[^01]/g, '');

/** Prüft eine Eingabe gegen eine Aufgabe vom Typ input. */
export function checkInput(item, str) {
  if (item.mode === 'bin') {
    const v = digitsOnly(str);
    if (!/^[01\s]+$/.test(String(str).trim()) || !v) return false;
    return item.keepZeros ? v === item.a : v.replace(/^0+(?=.)/, '') === String(item.a).replace(/^0+(?=.)/, '');
  }
  if (item.mode === 'triple') {
    const nums = String(str).match(/\d+/g);
    if (!nums || nums.length !== 3) return false;
    return nums.every((n, k) => Math.abs(Number(n) - item.a[k]) <= (item.tol || 0));
  }
  const x = parseNum(str);
  return Number.isFinite(x) && Math.abs(x - item.a) <= (item.tol || 0) + 1e-9;
}

/* ---------- Zufall ---------- */

export function seeded(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const ri = (rand, a, b) => a + Math.floor(rand() * (b - a + 1));
const pick = (rand, arr) => arr[Math.floor(rand() * arr.length)];
export function shuffle(arr, rand) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Zufälliges SW-Bild, links-rechts-symmetrisch, damit es nach etwas aussieht; nie ganz leer */
export function randomImage(rand, w, h, fill = 0.5) {
  for (;;) {
    const px = new Array(w * h).fill(0);
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < Math.ceil(w / 2); x++) {
        const v = rand() < fill ? 1 : 0;
        px[y * w + x] = v;
        px[y * w + (w - 1 - x)] = v;
      }
    }
    const black = px.filter(Boolean).length;
    if (black > 1 && black < w * h - 1) return px;
  }
}

/* ---------- Aufgabengeneratoren ----------
   Jede Aufgabe ist ein Datenobjekt:
   choice: { kind, q, fig?, opts: [Text | {fig}], a, why }
   input:  { kind, q, fig?, a, mode?: 'num'|'bin'|'triple', tol?, unit?, show, steps }
   draw:   { kind, q, fig?, w, h, a: Pixel, steps }
   fig ist ein Bildauftrag { grid: { w, h, px } } oder { code: Text }, gezeichnet wird in der Oberfläche. */

const RES = [[640, 480], [800, 600], [1024, 768], [1280, 720], [1920, 1080], [2560, 1440], [3000, 2000], [4000, 3000]];
const PHOTO = [[1920, 1080], [1280, 720], [2560, 1440], [3000, 2000], [4000, 3000], [1600, 1200]];

function binSteps(n) {
  const parts = powerParts(n);
  const top = parts[0];
  const places = [];
  for (let p = top; p >= 1; p >>= 1) places.push(p);
  return [
    `Größte Zweierpotenz, die in ${n} passt: ${top}.`,
    `${n} = ${parts.join(' + ')}`,
    `Stellenwerte: ${places.join(' | ')}`,
    `Ziffern:      ${places.map(p => (parts.includes(p) ? '1' : '0')).join(' | ')}`,
    `Also ${n} = ${toBin(n)} (binär)`,
  ];
}

export const GEN = {
  pixelcount(rand) {
    const [w, h] = pick(rand, RES);
    return {
      kind: 'input', q: `Ein Bild hat eine Auflösung von ${w} × ${h} Pixeln. Wie viele Pixel hat es insgesamt?`,
      a: w * h, unit: 'Pixel', show: `${fmt(w * h)} Pixel`,
      steps: ['Pixelanzahl = Breite · Höhe', `${fmt(w)} · ${fmt(h)} = ${fmt(w * h)} Pixel`, `Das sind rund ${fmt(w * h / 1e6, 1)} Megapixel.`],
    };
  },

  printsize(rand) {
    const dpi = pick(rand, [150, 200, 300, 600]);
    if (rand() < 0.5) {
      const inch = pick(rand, [2, 3, 4, 5, 6, 8, 10]);
      const px = inch * dpi;
      const cm = inch * 2.54;
      return {
        kind: 'input', q: `Ein Bild ist ${fmt(px)} Pixel breit und wird mit ${dpi} dpi gedruckt. Wie breit wird der Ausdruck in cm? (1 Zoll = 2,54 cm, auf eine Nachkommastelle)`,
        a: cm, tol: 0.06, unit: 'cm', show: `${fmt(cm, 1)} cm`,
        steps: ['dpi heißt Punkte pro Zoll. Pixel : dpi ergibt die Breite in Zoll.', `${fmt(px)} : ${dpi} = ${inch} Zoll`, `In cm umrechnen: ${inch} · 2,54 = ${fmt(cm, 2)} cm ≈ ${fmt(cm, 1)} cm`],
      };
    }
    const inch = pick(rand, [2, 3, 4, 5, 6]);
    const cm = inch * 2.54;
    return {
      kind: 'input', q: `Ein Ausdruck soll ${fmt(cm, 2)} cm breit werden, mit ${dpi} dpi. Wie viele Pixel breit muss das Bild mindestens sein? (1 Zoll = 2,54 cm)`,
      a: inch * dpi, unit: 'Pixel', show: `${fmt(inch * dpi)} Pixel`,
      steps: ['Zuerst cm in Zoll umrechnen: cm : 2,54', `${fmt(cm, 2)} : 2,54 = ${inch} Zoll`, `Pixel = Zoll · dpi = ${inch} · ${dpi} = ${fmt(inch * dpi)}`],
    };
  },

  pow2(rand) {
    const n = ri(rand, 1, 10);
    const steps = [];
    let v = 1;
    for (let k = 1; k <= n; k++) { v *= 2; steps.push(`2^${k} = ${fmt(v)}`); }
    return { kind: 'input', q: `Wie viel ist 2<sup>${n}</sup>?`, a: 2 ** n, show: fmt(2 ** n), steps: ['Immer wieder verdoppeln:', steps.join(', ')] };
  },

  dec2bin(rand) {
    const n = rand() < 0.8 ? ri(rand, 5, 255) : ri(rand, 256, 1023);
    return { kind: 'input', mode: 'bin', q: `Wandle die Dezimalzahl <b>${n}</b> in eine Binärzahl um.`, a: toBin(n), show: toBin(n), steps: binSteps(n) };
  },

  bin2dec(rand) {
    const n = ri(rand, 9, 255);
    const b = toBin(n);
    const places = b.split('').map((d, k) => [d, 2 ** (b.length - 1 - k)]);
    return {
      kind: 'input', q: `Wandle die Binärzahl <b class="mono">${b}</b> in eine Dezimalzahl um.`, a: n, show: String(n),
      steps: [
        `Stellenwerte von rechts: 1, 2, 4, 8, …`,
        places.map(([d, p]) => `${d}·${p}`).join(' + '),
        `= ${places.filter(([d]) => d === '1').map(([, p]) => p).join(' + ')} = ${n}`,
      ],
    };
  },

  bitbyte(rand) {
    const v = ri(rand, 0, 3);
    if (v === 0) {
      const B = ri(rand, 3, 120);
      return { kind: 'input', q: `Wie viele Byte sind ${fmt(B * 8)} Bit?`, a: B, unit: 'Byte', show: `${fmt(B)} Byte`, steps: ['1 Byte = 8 Bit, also durch 8 teilen.', `${fmt(B * 8)} : 8 = ${fmt(B)} Byte`] };
    }
    if (v === 1) {
      const B = ri(rand, 2, 500);
      return { kind: 'input', q: `Wie viele Bit sind ${fmt(B)} Byte?`, a: B * 8, unit: 'Bit', show: `${fmt(B * 8)} Bit`, steps: ['1 Byte = 8 Bit, also mal 8.', `${fmt(B)} · 8 = ${fmt(B * 8)} Bit`] };
    }
    if (v === 2) {
      const kb = ri(rand, 2, 900);
      return { kind: 'input', q: `Wie viele Byte sind ${fmt(kb)} KB? (1 KB = 1000 Byte)`, a: kb * 1000, unit: 'Byte', show: `${fmt(kb * 1000)} Byte`, steps: [`${fmt(kb)} · 1000 = ${fmt(kb * 1000)} Byte`] };
    }
    const bytes = ri(rand, 12, 950) * 10000;
    return {
      kind: 'input', q: `Wie viele MB sind ${fmt(bytes)} Byte? (1 MB = 1 000 000 Byte, auf zwei Nachkommastellen)`, a: bytes / 1e6, tol: 0.006, unit: 'MB', show: `${fmt(bytes / 1e6, 2)} MB`,
      steps: [`${fmt(bytes)} : 1 000 000 = ${fmt(bytes / 1e6, 2)} MB`],
    };
  },

  colors(rand) {
    const d = pick(rand, [1, 2, 3, 4, 5, 6, 8, 10, 16, 24]);
    return {
      kind: 'input', q: `Wie viele verschiedene Farben kann man mit einer Farbtiefe von ${d} Bit darstellen?`, a: 2 ** d, unit: 'Farben', show: `${fmt(2 ** d)} Farben`,
      steps: ['Jedes Bit verdoppelt die Möglichkeiten: Anzahl Farben = 2^Farbtiefe (nicht 2 · Farbtiefe!).', `2^${d} = ${fmt(2 ** d)}`],
    };
  },

  depth(rand) {
    let n;
    do n = ri(rand, 3, 3000); while ((n & (n - 1)) === 0 && rand() < 0.7);
    const k = bitsFor(n);
    return {
      kind: 'input', q: `Ein Bild soll mindestens ${fmt(n)} verschiedene Farben darstellen können. Welche Farbtiefe (in Bit) ist mindestens nötig?`, a: k, unit: 'Bit', show: `${k} Bit`,
      steps: ['Suche die kleinste Zweierpotenz, die mindestens so groß ist.', `2^${k - 1} = ${fmt(2 ** (k - 1))} reicht nicht, 2^${k} = ${fmt(2 ** k)} reicht.`, `Also ${k} Bit.`],
    };
  },

  rgb2bin(rand) {
    const ch = pick(rand, ['Rot', 'Grün', 'Blau']);
    const v = ri(rand, 1, 254);
    return {
      kind: 'input', mode: 'bin', q: `Ein Pixel hat den ${ch}wert ${v}. Wie wird dieser Wert als 8-Bit-Binärzahl gespeichert?`, a: toBin(v, 8), show: toBin(v, 8),
      steps: [...binSteps(v), `Mit führenden Nullen auf 8 Bit aufgefüllt: ${toBin(v, 8)}`],
    };
  },

  bin2rgb(rand) {
    const vals = [0, 0, 0].map(() => pick(rand, [0, 0, 255, 255, 128, ri(rand, 1, 254)]));
    const code = vals.map(v => toBin(v, 8)).join(' ');
    return {
      kind: 'input', mode: 'triple', q: `Ein Pixel ist mit 24 Bit gespeichert: <b class="mono">${code}</b>. Gib die Farbwerte als (R, G, B) an.`, a: vals, show: `(${vals.join(', ')})`,
      steps: ['Je 8 Bit gehören zu einer Farbe: erst Rot, dann Grün, dann Blau.', ...vals.map((v, k) => `${['R', 'G', 'B'][k]}: ${toBin(v, 8)} = ${v}`)],
    };
  },

  rgbname(rand) {
    const [name, a, tol, note] = pick(rand, [
      ['Weiß', [255, 255, 255], 0, 'Alle drei Farben voll ergibt Weiß (additive Mischung).'],
      ['Schwarz', [0, 0, 0], 0, 'Alles aus: kein Licht, also Schwarz.'],
      ['Rot', [255, 0, 0], 0, 'Nur Rot leuchtet.'],
      ['Grün', [0, 255, 0], 0, 'Nur Grün leuchtet.'],
      ['Blau', [0, 0, 255], 0, 'Nur Blau leuchtet.'],
      ['Gelb', [255, 255, 0], 0, 'Rotes und grünes Licht ergeben zusammen Gelb.'],
      ['Cyan', [0, 255, 255], 0, 'Grünes und blaues Licht ergeben Cyan.'],
      ['Magenta', [255, 0, 255], 0, 'Rotes und blaues Licht ergeben Magenta.'],
      ['ein mittleres Grau', [128, 128, 128], 2, 'Grau heißt: alle drei Werte gleich groß. Mittleres Grau liegt in der Mitte zwischen 0 und 255, also 127 oder 128.'],
    ]);
    return { kind: 'input', mode: 'triple', q: `Gib die Farbwerte für <b>${name}</b> im RGB-Farbmodell als (R, G, B) an. Jeder Wert liegt zwischen 0 und 255.`, a, tol, show: `(${a.join(', ')})`, steps: [note] };
  },

  filesizeByte(rand) {
    const depth = pick(rand, [1, 8, 24]);
    const w = depth === 1 ? ri(rand, 2, 25) * 8 : ri(rand, 4, 60) * 5;
    const h = ri(rand, 4, 50) * 2;
    const bits = fileBits(w, h, depth);
    return {
      kind: 'input', q: `Ein Bild hat ${w} × ${h} Pixel und eine Farbtiefe von ${depth} Bit. Wie groß ist die unkomprimierte Datei in <b>Byte</b>?`, a: bits / 8, unit: 'Byte', show: `${fmt(bits / 8)} Byte`,
      steps: [`Pixel: ${w} · ${h} = ${fmt(w * h)}`, `Bit: ${fmt(w * h)} · ${depth} = ${fmt(bits)} Bit`, `Byte: ${fmt(bits)} : 8 = ${fmt(bits / 8)} Byte`],
    };
  },

  filesizeMB(rand) {
    const [w, h] = pick(rand, PHOTO);
    const depth = rand() < 0.75 ? 24 : 8;
    const bits = fileBits(w, h, depth);
    const mb = bits / 8 / 1e6;
    return {
      kind: 'input', q: `Ein Foto hat ${fmt(w)} × ${fmt(h)} Pixel und ${depth} Bit Farbtiefe. Wie groß ist die unkomprimierte Datei in MB? (1 MB = 1 000 000 Byte, auf eine Nachkommastelle)`, a: mb, tol: 0.06, unit: 'MB', show: `${fmt(mb, 1)} MB`,
      steps: [`Pixel: ${fmt(w)} · ${fmt(h)} = ${fmt(w * h)}`, `Bit: ${fmt(w * h)} · ${depth} = ${fmt(bits)} Bit`, `Byte: ${fmt(bits)} : 8 = ${fmt(bits / 8)} Byte`, `MB: ${fmt(bits / 8)} : 1 000 000 ≈ ${fmt(mb, 1)} MB`],
    };
  },

  errcheck(rand) {
    const [w, h] = pick(rand, PHOTO);
    const d = pick(rand, [8, 16, 24]);
    const ok = rand() < 0.35;
    const type = ri(rand, 0, 3);
    let line, why;
    if (type === 0) {
      line = ok ? `Anzahl Farben bei ${d} Bit: 2^${d} = ${fmt(2 ** d)}` : `Anzahl Farben bei ${d} Bit: 2 · ${d} = ${2 * d}`;
      why = ok ? 'Richtig: Anzahl Farben = 2^Farbtiefe.' : `Falsch: Es muss 2^${d} heißen, nicht 2 · ${d}. Richtig: 2^${d} = ${fmt(2 ** d)} Farben.`;
    } else if (type === 1) {
      const bits = w * h * d;
      line = ok ? `Dateigröße: ${fmt(w * h)} · ${d} = ${fmt(bits)} Bit = ${fmt(bits / 8)} Byte` : `Dateigröße: ${fmt(w * h)} · ${d} = ${fmt(bits)} Byte`;
      why = ok ? 'Richtig: Pixel mal Farbtiefe ergibt Bit, durch 8 ergibt Byte.' : `Falsch: Pixel mal Farbtiefe ergibt Bit, nicht Byte. Man muss noch durch 8 teilen: ${fmt(bits)} : 8 = ${fmt(bits / 8)} Byte.`;
    } else if (type === 2) {
      const dpi = pick(rand, [150, 200, 300]);
      const inch = w / dpi;
      line = ok ? `Ausdruck mit ${dpi} dpi: ${fmt(w)} : ${dpi} = ${fmt(inch, 1)} Zoll = ${fmt(inch * 2.54, 1)} cm breit` : `Ausdruck mit ${dpi} dpi: ${fmt(w)} : ${dpi} = ${fmt(inch, 1)} cm breit`;
      why = ok ? 'Richtig: Pixel : dpi ergibt Zoll, mal 2,54 ergibt cm.' : `Falsch: Pixel : dpi ergibt Zoll, nicht cm. Richtig: ${fmt(inch, 1)} Zoll · 2,54 ≈ ${fmt(inch * 2.54, 1)} cm.`;
    } else {
      line = ok ? `Pixelanzahl: ${fmt(w)} · ${fmt(h)} = ${fmt(w * h)} Pixel` : `Pixelanzahl: ${fmt(w)} + ${fmt(h)} = ${fmt(w + h)} Pixel`;
      why = ok ? 'Richtig: Breite mal Höhe.' : `Falsch: Man muss Breite mal Höhe rechnen, nicht plus. Richtig: ${fmt(w * h)} Pixel.`;
    }
    return { kind: 'choice', q: `Lisa hat gerechnet. Stimmt diese Zeile?<br><b>${line}</b>`, opts: ['Richtig', 'Falsch'], a: ok ? 0 : 1, why, fixed: true };
  },

  swDecode(rand) {
    const w = ri(rand, 4, 6), h = ri(rand, 4, 5);
    const px = randomImage(rand, w, h);
    const code = swEncode(w, h, px);
    return {
      kind: 'draw', q: 'Zeichne das Bild zu diesem Code (1 = schwarz). Die ersten 3 Bit geben die Breite an, die nächsten 3 Bit die Höhe. Tippe die schwarzen Kästchen an.',
      fig: { code }, w, h, a: px,
      steps: [`Breite: ${code.slice(0, 3)} = ${w}, Höhe: ${code.slice(3, 6)} = ${h}`, `Danach zeilenweise je ${w} Bit: ${rowsText(w, px)}`],
    };
  },

  swEncode(rand) {
    const w = ri(rand, 4, 5), h = ri(rand, 4, 5);
    const px = randomImage(rand, w, h);
    const code = swEncode(w, h, px);
    return {
      kind: 'input', mode: 'bin', keepZeros: true, q: 'Schreibe den Binärcode zu diesem Bild (1 = schwarz). Erst 3 Bit für die Breite, dann 3 Bit für die Höhe, dann die Pixel Zeile für Zeile. Leerzeichen sind erlaubt.',
      fig: { grid: { w, h, px } }, a: code, show: `${code.slice(0, 3)} ${code.slice(3, 6)} ${rowsText(w, px)}`,
      steps: [`Breite ${w} = ${toBin(w, 3)}, Höhe ${h} = ${toBin(h, 3)}`, `Zeilen von oben nach unten, jeweils von links nach rechts: ${rowsText(w, px)}`],
    };
  },

  swFix(rand) {
    const w = 5, h = ri(rand, 4, 5);
    const px = randomImage(rand, w, h);
    const code = swEncode(w, h, px);
    const pos = shuffle([...Array(w * h).keys()], rand).slice(0, 2).sort((a, b) => a - b);
    const bad = px.map((v, i) => (pos.includes(i) ? v ^ 1 : v));
    const shown = swEncode(w, h, bad);
    return {
      kind: 'input', mode: 'bin', keepZeros: true, q: 'Der Code zu diesem Bild enthält <b>zwei Fehler</b>. Schreibe den richtigen Code auf.',
      fig: { grid: { w, h, px }, code: shown }, a: code, show: `${code.slice(0, 6)} ${rowsText(w, px)}`,
      steps: [
        `Kopf: ${toBin(w, 3)} ${toBin(h, 3)} (Breite ${w}, Höhe ${h}) stimmt.`,
        ...pos.map(i => `Fehler in Zeile ${Math.floor(i / w) + 1}, Spalte ${(i % w) + 1}: dort muss ${px[i]} stehen.`),
        `Richtig: ${code.slice(0, 6)} ${rowsText(w, px)}`,
      ],
    };
  },

  rleDecode(rand) {
    const w = 6, h = 5;
    const px = randomImage(rand, w, h, 0.4);
    const blocks = rleEncode(px);
    return {
      kind: 'draw', q: `Ein ${w}×${h}-Bild wurde mit Lauflängencodierung gespeichert (3-Bit-Blöcke, der erste Block zählt weiße Pixel). Zeichne es.`,
      fig: { code: blocks.join(' ') }, w, h, a: px,
      steps: [
        `Blöcke als Zahlen: ${blocks.map(b => `${b} = ${fromBin(b)}`).join(', ')}`,
        `Abwechselnd weiß und schwarz: ${rleRuns(px).map((r, k) => `${r} ${k % 2 ? 'schwarz' : 'weiß'}`).join(', ')}`,
        `Zeile für Zeile auffüllen, je ${w} Pixel pro Zeile.`,
      ],
    };
  },

  rleEncode(rand) {
    const w = 6, h = ri(rand, 4, 5);
    const px = randomImage(rand, w, h, 0.4);
    const blocks = rleEncode(px);
    const runs = rleRuns(px);
    return {
      kind: 'input', mode: 'bin', keepZeros: true, q: 'Codiere dieses Bild mit Lauflängencodierung: 3-Bit-Blöcke, der erste Block zählt weiße Pixel. Zeilen werden aneinandergehängt. Leerzeichen sind erlaubt.',
      fig: { grid: { w, h, px } }, a: blocks.join(''), show: blocks.join(' '),
      steps: [
        'Lies das Bild zeilenweise als eine lange Reihe und zähle, wie viele gleiche Pixel aufeinander folgen.',
        `Läufe: ${runs.map((r, k) => `${r} ${k % 2 ? 'schwarz' : 'weiß'}`).join(', ')}`,
        runs.some(r => r === 0) ? 'Ein Lauf von 0 bedeutet: Diese Farbe kommt hier nicht vor (z. B. wenn das Bild schwarz beginnt oder ein Lauf länger als 7 ist).' : 'Jede Zahl als 3-Bit-Binärzahl schreiben.',
        `Code: ${blocks.join(' ')}`,
      ],
    };
  },

  rleRatio(rand) {
    const w = 6, h = 5;
    let px, blocks;
    do { px = randomImage(rand, w, h, 0.35); blocks = rleEncode(px); } while (blocks.length * 3 >= w * h);
    const c = blocks.length * 3, o = w * h;
    const pct = Math.round((c / o) * 100);
    return {
      kind: 'input', q: `Dieses ${w}×${h}-Bild wurde mit Lauflängencodierung gespeichert: <b class="mono">${blocks.join(' ')}</b>. Wie groß ist der komprimierte Code im Vergleich zur Codierung mit 1 Bit pro Pixel? Gib den Anteil in Prozent an (ganze Zahl).`,
      fig: { grid: { w, h, px } }, a: (c / o) * 100, tol: 1, unit: '%', show: `${pct} %`,
      steps: [`Ohne Kompression: ${w} · ${h} = ${o} Bit`, `Mit Lauflänge: ${blocks.length} Blöcke · 3 Bit = ${c} Bit`, `Anteil: ${c} : ${o} = ${fmt(c / o, 2)} ≈ ${pct} %. Man spart also ${100 - pct} %.`],
    };
  },

  lossy(rand) {
    const shapes = {
      H: ['1000001', '1000001', '1000001', '1111111', '1000001', '1000001', '1000001'],
      T: ['1111111', '0001000', '0001000', '0001000', '0001000', '0001000', '0001000'],
      E: ['1111111', '1000000', '1000000', '1111110', '1000000', '1000000', '1111111'],
      L: ['1000000', '1000000', '1000000', '1000000', '1000000', '1000000', '1111111'],
      U: ['1000001', '1000001', '1000001', '1000001', '1000001', '1000001', '1111111'],
      F: ['1111111', '1000000', '1000000', '1111100', '1000000', '1000000', '1000000'],
    };
    const key = pick(rand, Object.keys(shapes));
    const w = 7, h = 7;
    const px = shapes[key].join('').split('').map(Number);
    const right = erode(w, h, px, 'ud');
    const cands = [erode(w, h, px, 'lr'), erode(w, h, px, 'udOr'), px.map((v, i) => (Math.floor(i / w) === 0 || Math.floor(i / w) === h - 1 ? 0 : v))]
      .filter((c, i, arr) => c.join('') !== right.join('') && arr.findIndex(d => d.join('') === c.join('')) === i);
    const opts = shuffle([right, ...cands.slice(0, 2)], rand);
    return {
      kind: 'choice',
      q: 'Regel: (1) Weiße Pixel bleiben weiß. (2) Ein schwarzes Pixel bleibt nur schwarz, wenn sein oberer <b>und</b> sein unterer Nachbar schwarz sind, sonst wird es weiß. Welches Bild entsteht aus dem Original?',
      fig: { grid: { w, h, px }, label: 'Original' },
      opts: opts.map(p => ({ fig: { grid: { w, h, px: p } } })), a: opts.indexOf(right), fixed: true,
      why: 'Waagerechte Linien verschwinden ganz, weil darüber und darunter Weiß ist. Senkrechte Linien werden oben und unten je ein Pixel kürzer. Zurückholen kann man das Original nicht: Verschiedene Bilder können nach der Regel gleich aussehen, die gelöschten Pixel sind einfach weg.',
    };
  },
};

/* ---------- Übungen zusammenstellen ---------- */

/**
 * Baut die Aufgabenliste einer Übung.
 * ex: { items?: Aufgaben, gens?: [[Generator, Anzahl]], pick?: [[Übungs-ID, Anzahl]], mix?: true }
 * lookup: Übungs-ID → Übung (für pick)
 */
export function buildItems(ex, rand, lookup = () => null) {
  let list = [...(ex.items || [])];
  for (const [id, n] of ex.pick || []) {
    const src = lookup(id);
    if (src) list.push(...shuffle(src.items || [], rand).slice(0, n));
  }
  for (const [g, n] of ex.gens || []) for (let k = 0; k < n; k++) list.push(GEN[g](rand));
  if (ex.mix) list = shuffle(list, rand);
  return list.map(it => shuffleOpts(it, rand));
}

/** Mischt die Antwortmöglichkeiten einer Auswahlaufgabe (außer bei festen Kategorien) */
export function shuffleOpts(it, rand) {
  if (it.kind !== 'choice' || it.fixed) return it;
  const order = shuffle(it.opts.map((_, i) => i), rand);
  return { ...it, opts: order.map(i => it.opts[i]), a: order.indexOf(it.a) };
}

/* ---------- Lernstand ---------- */

export const KEY = 'digi-v1';
export const freshState = () => ({ v: 1, ex: {} });

export function migrate(o) {
  const f = freshState();
  if (!o || typeof o !== 'object') return f;
  return { ...f, ...o, ex: { ...(o.ex || {}) } };
}

export function recordExercise(S, id, score, total) {
  const r = total ? score / total : 0;
  const old = S.ex[id] || { best: 0, runs: 0 };
  return { ...S, ex: { ...S.ex, [id]: { best: Math.max(old.best, r), last: r, runs: old.runs + 1 } } };
}

export function topicProgress(S, topic) {
  const done = topic.exercises.filter(e => S.ex[e.id]).length;
  return { done, total: topic.exercises.length };
}
