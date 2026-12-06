import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  fmt, toBin, bitsFor, powerParts, printCm, swEncode, swDecode, rleRuns, rleEncode, rleDecode, erode,
  parseNum, checkInput, checkFields, checkTaps, seeded, GEN, buildItems, randomImage, recordExercise, migrate, fromBin,
} from '../app/js/model.js';
import { TOPICS } from '../app/js/content.js';

test('Zahlen formatieren und einlesen', () => {
  assert.equal(fmt(2073600), '2 073 600');
  assert.equal(fmt(16.256, 1), '16,3');
  assert.equal(parseNum('2 073 600'), 2073600);
  assert.equal(parseNum('2.073.600'), 2073600);
  assert.equal(parseNum('16,3'), 16.3);
  assert.equal(parseNum('16.3'), 16.3);
  assert.equal(parseNum('1.024'), 1024);
  assert.ok(Number.isNaN(parseNum('abc')));
});

test('Binär und Zweierpotenzen', () => {
  assert.equal(toBin(45), '101101');
  assert.equal(toBin(5, 8), '00000101');
  assert.deepEqual(powerParts(45), [32, 8, 4, 1]);
  assert.equal(bitsFor(1000), 10);
  assert.equal(bitsFor(1024), 10);
  assert.equal(bitsFor(1025), 11);
  assert.equal(bitsFor(2), 1);
});

test('Probe-KA Variante B wird richtig gelöst', () => {
  // 1d: 1920 px bei 300 dpi
  assert.ok(Math.abs(printCm(1920, 300) - 16.256) < 1e-9);
  // 2a
  assert.equal(fromBin('1100011'), 99);
  assert.equal(fromBin('10111'), 23);
  // 2b: Herz 5×5
  const heart = '01010111111111101110' + '00100';
  assert.equal(swEncode(5, 5, heart.split('').map(Number)), '101101' + heart);
  // 2c: 111 100 010 100 010 100 111
  const px = rleDecode(['111', '100', '010', '100', '010', '100', '111']);
  assert.equal(px.length, 30);
  assert.equal(px.join(''), '000000' + '011110' + '011110' + '011110' + '000000');
  assert.deepEqual(rleEncode(px), ['111', '100', '010', '100', '010', '100', '111']);
});

test('Lauflänge: lange Läufe und schwarzer Anfang', () => {
  const px = [...Array(9).fill(0), 1, 1];
  assert.deepEqual(rleRuns(px), [7, 0, 2, 2]);
  assert.deepEqual(rleDecode(rleEncode(px)), px);
  assert.deepEqual(rleRuns([1, 1, 0]), [0, 2, 1]);
  const rand = seeded(7);
  for (let k = 0; k < 200; k++) {
    const img = randomImage(rand, 6, 5);
    assert.deepEqual(rleDecode(rleEncode(img)), img);
  }
});

test('SW-Code hin und zurück', () => {
  const px = [1, 0, 1, 0, 1, 0, 1, 0, 1, 1, 1, 1];
  const d = swDecode(swEncode(4, 3, px));
  assert.deepEqual(d, { w: 4, h: 3, px });
});

test('Verlustregel wie in 4b: Querbalken verschwindet, Balken werden kürzer', () => {
  const H = ['1000001', '1000001', '1000001', '1111111', '1000001', '1000001', '1000001'].join('').split('').map(Number);
  const r = erode(7, 7, H).join('').match(/.{7}/g);
  assert.deepEqual(r, ['0000000', '1000001', '1000001', '1000001', '1000001', '1000001', '0000000']);
});

test('Eingaben prüfen', () => {
  assert.ok(checkInput({ mode: 'bin', a: '101101' }, '0010 1101'));
  assert.ok(!checkInput({ mode: 'bin', a: '101101' }, '10110'));
  assert.ok(!checkInput({ mode: 'bin', keepZeros: true, a: '0101' }, '101'));
  assert.ok(checkInput({ mode: 'triple', a: [255, 255, 0] }, '(255, 255, 0)'));
  assert.ok(checkInput({ mode: 'triple', a: [128, 128, 128], tol: 2 }, '127,127,127'));
  assert.ok(checkInput({ a: 16.256, tol: 0.06 }, '16,3'));
  assert.ok(!checkInput({ a: 16.256, tol: 0.06 }, '6,4'));
});

test('Alle Generatoren liefern lösbare Aufgaben', () => {
  const rand = seeded(42);
  for (const [name, gen] of Object.entries(GEN)) {
    for (let k = 0; k < 300; k++) {
      const it = gen(rand);
      assert.ok(['input', 'choice', 'draw', 'fields', 'tapbits'].includes(it.kind), name);
      assert.ok(it.q, name);
      if (it.kind === 'input') {
        const ans = it.mode === 'triple' ? it.a.join(',') : String(it.mode === 'bin' ? it.a : it.a);
        assert.ok(checkInput(it, ans), `${name}: eigene Lösung ${ans}`);
        assert.ok(checkInput(it, it.mode === 'triple' ? it.show : it.show.replace(/[^\d,. ]/g, '')), `${name}: Anzeige ${it.show}`);
      }
      if (it.kind === 'choice') {
        assert.ok(it.a >= 0 && it.a < it.opts.length, name);
        assert.ok(it.opts.length >= 2, name);
      }
      if (it.kind === 'draw') assert.equal(it.a.length, it.w * it.h, name);
      if (name === 'swDecode') assert.deepEqual(swDecode(it.fig.code).px, it.a);
      if (name === 'rleDecode') assert.deepEqual(rleDecode(it.fig.code.split(' ')), it.a);
    }
  }
});

test('Inhalte: Übungen gültig und eindeutig', () => {
  const ids = new Set();
  const all = TOPICS.flatMap(t => t.exercises);
  const lookup = id => all.find(e => e.id === id);
  for (const t of TOPICS) {
    assert.ok(t.learn.length > 0 && t.merk.length > 0, t.id);
    for (const e of t.exercises) {
      assert.ok(!ids.has(e.id), e.id);
      ids.add(e.id);
      for (const [g] of e.gens || []) assert.ok(GEN[g], `${e.id}: Generator ${g}`);
      for (const [id] of e.pick || []) assert.ok(lookup(id), `${e.id}: pick ${id}`);
      const items = buildItems(e, seeded(1), lookup);
      assert.ok(items.length > 0, e.id);
      for (const it of items) if (it.kind === 'choice') assert.ok(it.a >= 0 && it.a < it.opts.length && it.why, `${e.id}: ${it.q}`);
    }
  }
});

test('Lernstand', () => {
  let S = migrate(null);
  S = recordExercise(S, 'x', 3, 4);
  S = recordExercise(S, 'x', 1, 4);
  assert.equal(S.ex.x.best, 0.75);
  assert.equal(S.ex.x.runs, 2);
});

test('Hilfestufen beim Zeichnen: Code passt in jeder Stufe zum Bild', () => {
  const rand = seeded(5);
  for (let k = 0; k < 100; k++) {
    const a = GEN.swDecode(rand, 0);
    assert.equal(a.rows.length, a.h);
    assert.equal(a.rows.join(''), a.a.join(''));
    const b = GEN.swDecode(rand, 1);
    assert.equal(b.fig.code, b.a.join(''));
    const c = GEN.rleDecode(rand, 0);
    assert.deepEqual(rleDecode(c.fig.runs.map(r => r.n)), c.a);
    assert.ok(c.fig.runs.every((r, i) => r.black === (i % 2 === 1)));
  }
  const ex = { gens: [['swDecode', 3]], scaffold: true };
  assert.deepEqual(buildItems(ex, seeded(1)).map(it => it.level), [0, 1, 2]);
  assert.deepEqual(buildItems({ gens: [['swDecode', 2]] }, seeded(1)).map(it => it.level), [2, 2]);
});

test('Hilfestufen bei Bild → Code, Fehlersuche und Lauflänge', () => {
  const rand = seeded(9);
  for (let lv = 0; lv <= 2; lv++) {
    for (let k = 0; k < 100; k++) {
      const e = GEN.swEncode(rand, lv);
      const full = e.kind === 'fields' ? e.fields.map(f => f.a).join('') : e.a;
      assert.equal(full, swEncode(...[swDecode(full)].map(d => [d.w, d.h, d.px])[0]));
      if (e.kind === 'fields') assert.ok(checkFields(e, e.fields.map(f => f.a)).every(Boolean));
      else assert.ok(checkInput(e, e.show));
      const f = GEN.swFix(rand, lv);
      assert.equal(f.groups.reduce((n, [, len]) => n + len, 0), f.bits.length);
      assert.ok(checkTaps(f, f.a));
      assert.ok(!checkTaps(f, [f.a[0]]));
      const fixed = f.bits.split('').map((d, i) => (f.a.includes(i) ? String(1 - d) : d)).join('');
      assert.equal(fixed, f.show.replace(/ /g, ''));
      const r = GEN.rleEncode(rand, lv);
      const code = r.kind === 'fields' ? r.fields.map(x => x.a) : r.a.match(/.{3}/g);
      assert.deepEqual(rleDecode(code), r.fig.grid.px);
    }
  }
  const it = GEN.rleEncode(seeded(2), 0);
  const vals = it.fields.map(x => x.a);
  vals[0] = '1 1 1'.slice(0, 0) + (vals[0] === '111' ? '000' : '111');
  assert.equal(checkFields(it, vals)[0], false);
});
