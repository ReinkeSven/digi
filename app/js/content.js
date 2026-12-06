// Lerninhalte: Themen, Erklärungen, Merksätze, Übungen. Reine Daten, kein DOM.
// Texte dürfen einfaches HTML enthalten (<b>, <sup>). Merksätze sind ein Entwurf und mit dem Heft abzugleichen.
//
// Topic:    { id, title, short, tldr: [das Wichtigste], learn: [Abschnitt], tool?, merk: [..], exercises: [..] }
// Abschnitt: { h, key?: Kernsatz, list?: [Stichpunkte], steps?: [Schritte], warn?: typischer Fehler, ex?: Beispiel, more?: [aufklappbar] }
// Übung:    { id, title, items?: [Aufgabe], gens?: [[Generator, Anzahl]], pick?: [[Übungs-ID, Anzahl]], mix?: true, scaffold?: true }
//           scaffold: Aufgaben werden schwerer (1. mit viel Hilfe, 3. wie in der KA)
// Aufgabe:  { kind: 'choice', q, opts, a, why }  (weitere Arten erzeugen die Generatoren in model.js)

const ch = (q, opts, a, why) => ({ kind: 'choice', q, opts, a, why });
const rf = (q, right, why) => ch(q, ['richtig', 'falsch'], right ? 0 : 1, why);

export const TOPICS = [
  {
    id: 'eva',
    title: 'Bildbearbeitung und EVA',
    short: 'Eingabe, Verarbeitung, Ausgabe',
    tldr: ['Digitale Bilder sind Zahlen. Ein Computer kann sie verändern.', 'EVA = <b>E</b>ingabe → <b>V</b>erarbeitung → <b>A</b>usgabe, oft auch noch Speichern.'],
    learn: [
      { h: 'Drei Bereiche', key: 'Bilder erzeugen, bearbeiten, auswerten.', list: [
        '<b>Erzeugen:</b> fotografieren, scannen, zeichnen',
        '<b>Bearbeiten:</b> heller machen, zuschneiden, Filter drauf',
        '<b>Auswerten:</b> Der Computer erkennt etwas im Bild, z. B. ein Gesicht oder ein Nummernschild.',
      ] },
      { h: 'Das EVA-Prinzip', key: 'Jeder Computer arbeitet so: Eingabe → Verarbeitung → Ausgabe.', list: [
        '<b>E</b>ingabe: Kamera, Scanner, Maus, Tastatur, Touchscreen',
        '<b>V</b>erarbeitung: Ein Programm rechnet, z. B. ein Filter.',
        '<b>A</b>usgabe: Bildschirm, Drucker, Beamer',
        'Oft dazu: <b>S</b>peichern auf Festplatte oder in der Cloud (EVA-S)',
      ], ex: 'Handyfoto mit Filter: Kamera (E) → App legt Filter drüber (V) → Display zeigt es (A) → Foto in der Galerie (S)' },
      { h: 'Wo kommt das vor?', list: [
        'Medizin: Röntgen, MRT',
        'Verkehr: Blitzer, selbstfahrende Autos',
        'Handy: Gesichtsentsperrung, Porträtmodus',
        'Industrie: Kontrolle am Fließband',
        'Wetter: Satellitenbilder',
        'Social Media: Filter',
      ] },
    ],
    merk: [
      'Digitale Bilder bestehen aus Zahlen, die ein Computer verändern und auswerten kann.',
      'EVA-Prinzip: Eingabe (z. B. Kamera, Scanner), Verarbeitung (Programm verändert das Bild), Ausgabe (z. B. Bildschirm, Drucker). Oft kommt Speichern dazu.',
      'Bereiche der digitalen Bildverarbeitung: Bilder erzeugen, bearbeiten und auswerten.',
    ],
    exercises: [
      { id: 'eva-zuordnen', title: 'EVA zuordnen', mix: true, items: [
        ch('Ein Scanner liest ein Foto ein. Welcher Schritt ist das?', ['Eingabe', 'Verarbeitung', 'Ausgabe'], 0, 'Der Scanner bringt das Bild in den Computer: Eingabe.'),
        ch('Ein Programm macht das Foto heller.', ['Eingabe', 'Verarbeitung', 'Ausgabe'], 1, 'Das Programm rechnet mit den Bilddaten: Verarbeitung.'),
        ch('Das Bild wird auf dem Drucker ausgedruckt.', ['Eingabe', 'Verarbeitung', 'Ausgabe'], 2, 'Das Ergebnis verlässt den Computer: Ausgabe.'),
        ch('Die Handykamera macht ein Foto.', ['Eingabe', 'Verarbeitung', 'Ausgabe'], 0, 'Die Kamera erfasst das Bild: Eingabe.'),
        ch('Eine App erkennt Gesichter im Foto und setzt Hasenohren darauf.', ['Eingabe', 'Verarbeitung', 'Ausgabe'], 1, 'Erkennen und Verändern passiert im Programm: Verarbeitung.'),
        ch('Der Beamer zeigt das Bild an der Wand.', ['Eingabe', 'Verarbeitung', 'Ausgabe'], 2, 'Anzeigen ist Ausgabe.'),
        ch('Wofür steht EVA?', ['Eingabe, Verarbeitung, Ausgabe', 'Erfassen, Verändern, Abspeichern', 'Eingabe, Vergrößern, Anzeigen'], 0, 'EVA = Eingabe, Verarbeitung, Ausgabe.'),
      ] },
      { id: 'eva-bereiche', title: 'Bereiche und Anwendungen', mix: true, items: [
        ch('Ein Blitzer liest automatisch das Nummernschild. Welcher Bereich?', ['Bilder erzeugen', 'Bilder bearbeiten', 'Bilder auswerten'], 2, 'Der Computer erkennt etwas im Bild: auswerten.'),
        ch('Du entfernst rote Augen auf einem Foto.', ['Bilder erzeugen', 'Bilder bearbeiten', 'Bilder auswerten'], 1, 'Das Bild wird verbessert: bearbeiten.'),
        ch('Du zeichnest ein Bild in einem Malprogramm.', ['Bilder erzeugen', 'Bilder bearbeiten', 'Bilder auswerten'], 0, 'Ein neues Bild entsteht: erzeugen.'),
        ch('Ein Handy entsperrt sich, wenn es dein Gesicht sieht.', ['Bilder erzeugen', 'Bilder bearbeiten', 'Bilder auswerten'], 2, 'Das Handy erkennt dein Gesicht: auswerten.'),
        ch('Eine Kamera am Fließband sortiert kaputte Flaschen aus. Das ist ein Beispiel aus …', ['der Industrie', 'der Medizin', 'der Raumfahrt'], 0, 'Qualitätskontrolle am Fließband: Industrie.'),
        ch('Ein Arzt lässt sich auf einem Röntgenbild Auffälligkeiten markieren. Das ist ein Beispiel aus …', ['der Industrie', 'der Medizin', 'dem Verkehr'], 1, 'Röntgenbilder auswerten: Medizin.'),
      ] },
    ],
  },

  {
    id: 'pixel',
    title: 'Pixel und Auflösung',
    short: 'Pixel, Subpixel, dpi, Druckgröße',
    tldr: ['Ein Bild besteht aus Pixeln. <b>Pixelanzahl = Breite · Höhe</b>.', 'Druckgröße: <b>Pixel : dpi = Zoll</b>, dann <b>· 2,54 = cm</b>.'],
    learn: [
      { h: 'Pixel und Subpixel', key: 'Ein Pixel ist ein winziges Quadrat mit genau einer Farbe.', list: [
        'Auf dem Bildschirm hat jedes Pixel 3 <b>Subpixel</b>: Rot, Grün, Blau.',
        'Je nachdem, wie hell sie leuchten, sehen wir eine andere Farbe.',
      ] },
      { h: 'Absolute Auflösung', key: 'Wie viele Pixel breit × hoch? Zum Beispiel 1920 × 1080.', list: [
        '<b>Pixelanzahl = Breite · Höhe</b>',
      ], ex: '1920 · 1080 = 2 073 600 Pixel, also etwa 2 Megapixel' },
      { h: 'Relative Auflösung (Bilddichte)', key: 'Wie viele Pixel kommen auf 1 Zoll?', list: [
        '<b>1 Zoll = 2,54 cm</b>',
        '<b>ppi</b> = pixels per inch: Bildschirm, Bilddatei',
        '<b>dpi</b> = dots per inch: Drucker, Scanner',
        'Mehr dpi = schärfer, aber kleinerer Ausdruck',
      ] },
      { h: 'Druckgröße berechnen', steps: [
        'Pixel : dpi = Größe in <b>Zoll</b>',
        'Zoll · 2,54 = Größe in <b>cm</b>',
      ], warn: 'Pixel : dpi ist noch <b>nicht</b> cm!', ex: '1920 : 300 = 6,4 Zoll → 6,4 · 2,54 ≈ 16,3 cm',
      more: ['Umgekehrt: Zoll · dpi = nötige Pixel. Beispiel: 4 Zoll bei 300 dpi brauchen 1200 Pixel.'] },
    ],
    merk: [
      'Ein Pixel ist der kleinste Bildpunkt eines digitalen Bildes. Auf dem Bildschirm besteht es aus drei Subpixeln: Rot, Grün und Blau.',
      'Absolute Auflösung: Breite × Höhe in Pixeln. Pixelanzahl = Breite · Höhe.',
      'Relative Auflösung (Bilddichte): Pixel pro Zoll, angegeben in ppi (Bildschirm) oder dpi (Drucker). 1 Zoll = 2,54 cm.',
      'Druckgröße: Pixel : dpi = Zoll, Zoll · 2,54 = cm.',
    ],
    exercises: [
      { id: 'pixel-begriffe', title: 'Begriffe', mix: true, items: [
        ch('Was ist ein Pixel?', ['Der kleinste Bildpunkt eines digitalen Bildes', 'Ein Byte mit Farbinformation', 'Ein Zoll auf dem Bildschirm'], 0, 'Pixel = picture element, ein einzelner Bildpunkt mit genau einer Farbe.'),
        ch('Aus welchen Subpixeln besteht ein Bildschirmpixel?', ['Rot, Grün, Blau', 'Cyan, Magenta, Gelb', 'Schwarz und Weiß'], 0, 'Bildschirme mischen Licht aus Rot, Grün und Blau.'),
        ch('„1920 × 1080“ ist eine Angabe der …', ['absoluten Auflösung', 'relativen Auflösung', 'Farbtiefe'], 0, 'Breite × Höhe in Pixeln ist die absolute Auflösung.'),
        ch('„300 dpi“ ist eine Angabe der …', ['absoluten Auflösung', 'relativen Auflösung (Bilddichte)', 'Dateigröße'], 1, 'dpi = Punkte pro Zoll, also wie dicht die Punkte liegen.'),
        ch('Wofür steht dpi?', ['dots per inch', 'digital picture information', 'data per image'], 0, 'dots per inch: Punkte pro Zoll.'),
        ch('Wie viel cm ist 1 Zoll?', ['2,54 cm', '1 cm', '10 cm'], 0, '1 Zoll (inch) = 2,54 cm.'),
        ch('Dasselbe Bild wird einmal mit 150 dpi und einmal mit 300 dpi gedruckt. Welcher Ausdruck ist größer?', ['150 dpi', '300 dpi', 'Beide gleich groß'], 0, 'Bei 150 dpi kommen weniger Pixel auf einen Zoll, das Bild wird also größer (aber unschärfer).'),
        ch('ppi benutzt man vor allem für …', ['Bildschirme und Bilddateien', 'Drucker', 'Lautsprecher'], 0, 'ppi = pixels per inch, bei Bildschirmen. dpi bei Druckern und Scannern.'),
      ] },
      { id: 'pixel-rechnen', title: 'Pixelanzahl und Druckgröße', gens: [['pixelcount', 2], ['printsize', 4]] },
    ],
  },

  {
    id: 'binaer',
    title: 'Das Binärsystem',
    short: 'Bit, Byte, Umrechnen',
    tool: 'bits',
    tldr: ['Computer kennen nur 0 und 1. Eine Stelle = 1 Bit. <b>8 Bit = 1 Byte</b>.', 'Stellenwerte von rechts: <b>1, 2, 4, 8, 16, 32, 64, 128</b> …'],
    learn: [
      { h: 'Bit und Byte', key: 'Strom an = 1, Strom aus = 0.', list: [
        'Eine 0 oder 1 heißt <b>Bit</b>.',
        '<b>8 Bit = 1 Byte</b>',
        'Mit n Bit gibt es <b>2<sup>n</sup></b> Möglichkeiten. Beispiel 2 Bit: 00, 01, 10, 11, also 4.',
      ] },
      { h: 'Zweierpotenzen', key: 'Immer verdoppeln!', list: [
        '<span class="mono">1 · 2 · 4 · 8 · 16 · 32 · 64 · 128 · 256 · 512 · 1024</span>',
        'Das sind 2<sup>0</sup> bis 2<sup>10</sup>. Auswendig lernen!',
      ] },
      { h: 'Binär → Dezimal', steps: [
        'Stellenwerte über die Ziffern schreiben: von rechts 1, 2, 4, 8 …',
        'Nur die Stellen mit einer <b>1</b> zusammenzählen.',
      ], ex: '101101 → 32 + 8 + 4 + 1 = 45' },
      { h: 'Dezimal → Binär', steps: [
        'Größte Zweierpotenz suchen, die reinpasst.',
        'Abziehen.',
        'Mit dem Rest weitermachen, bis 0 übrig ist.',
        'Benutzte Stellen = 1, alle anderen = 0.',
      ], ex: '45 = 32 + 8 + 4 + 1 → Stellen 32 16 8 4 2 1 → 1 0 1 1 0 1' },
      { h: 'Größere Einheiten', list: [
        '1 KB = 1000 Byte',
        '1 MB = 1000 KB = 1 000 000 Byte',
        '1 GB = 1000 MB',
      ], more: ['Manchmal wird mit 1024 statt 1000 gerechnet (KiB, MiB). Nimm, was ihr im Unterricht benutzt habt.'] },
    ],
    merk: [
      'Computer speichern alle Informationen mit nur zwei Zuständen: 0 und 1. Eine Stelle heißt Bit.',
      '8 Bit = 1 Byte. 1 KB = 1000 Byte, 1 MB = 1000 KB.',
      'Mit n Bit kann man 2^n verschiedene Werte darstellen.',
      'Die Stellenwerte im Binärsystem sind Zweierpotenzen: von rechts 1, 2, 4, 8, 16, 32, 64, 128, …',
    ],
    exercises: [
      { id: 'bin-pow', title: 'Zweierpotenzen', gens: [['pow2', 6]] },
      { id: 'bin-d2b', title: 'Dezimal → Binär', gens: [['dec2bin', 6]] },
      { id: 'bin-b2d', title: 'Binär → Dezimal', gens: [['bin2dec', 6]] },
      { id: 'bin-bitbyte', title: 'Bit, Byte, KB, MB', gens: [['bitbyte', 6]] },
      { id: 'bin-begriffe', title: 'Begriffe', mix: true, items: [
        ch('Wie viele Bit hat ein Byte?', ['8', '2', '10'], 0, '1 Byte = 8 Bit.'),
        ch('Warum benutzen Computer das Binärsystem?', ['Weil sie nur zwei Zustände unterscheiden: an und aus', 'Weil es weniger Speicher braucht als jedes andere System', 'Weil man damit schneller rechnen kann als im Kopf'], 0, 'Elektronische Schalter kennen nur an (1) und aus (0).'),
        ch('Wie viele verschiedene Werte kann man mit 3 Bit darstellen?', ['8', '6', '3'], 0, '2^3 = 8: 000, 001, 010, 011, 100, 101, 110, 111.'),
        ch('Welcher Wert ist der größte, der in ein Byte passt?', ['255', '256', '128'], 0, '11111111 = 128+64+32+16+8+4+2+1 = 255. Es gibt 256 Werte, weil auch 0 dabei ist.'),
        ch('Welche Binärzahl ist 8?', ['1000', '111', '0110'], 0, '8 ist 2^3, also eine 1 an der vierten Stelle von rechts: 1000.'),
        ch('Was passiert mit dem Wert einer Binärzahl, wenn man rechts eine 0 anhängt?', ['Er verdoppelt sich', 'Er bleibt gleich', 'Er wird um 1 größer'], 0, 'Alle Stellen rücken eine Position nach links und sind doppelt so viel wert. Wie im Dezimalsystem ×10, hier ×2.'),
      ] },
    ],
  },

  {
    id: 'sw',
    title: 'Schwarz-Weiß-Bilder codieren',
    short: '1 Bit pro Pixel, Breite und Höhe',
    tool: 'pixel',
    tldr: ['Schwarz-Weiß: <b>1 Bit pro Pixel</b>. 1 = schwarz, 0 = weiß.', 'Code = <b>3 Bit Breite + 3 Bit Höhe + Pixel</b> Zeile für Zeile.'],
    learn: [
      { h: '1 Bit pro Pixel', key: 'Nur zwei Farben, also reicht ein Bit.', list: [
        '<b>1 = schwarz, 0 = weiß</b> (wie in eurer Probe-KA; lies trotzdem immer die Aufgabe)',
        'Reihenfolge wie beim Lesen: oben links anfangen, nach rechts, dann die nächste Zeile.',
      ] },
      { h: 'Aufbau des Codes', steps: [
        '3 Bit: <b>Breite</b>',
        '3 Bit: <b>Höhe</b>',
        'Danach die Pixel, Zeile für Zeile',
      ], ex: '101 101 | 01010 11111 11111 01110 00100<br>Breite 5, Höhe 5: ein Herz',
      more: ['Mit 3 Bit kommt man nur bis 7 (111). Größere Bilder bräuchten mehr Bit.'] },
      { h: 'Fehler finden', steps: [
        'Kopf prüfen: Stimmen Breite und Höhe?',
        'Den Rest in Zeilen zerlegen, jede Zeile so lang wie die Breite.',
        'Zeile für Zeile mit dem Bild vergleichen.',
      ] },
    ],
    merk: [
      'Bei Schwarz-Weiß-Bildern reicht 1 Bit pro Pixel (z. B. 1 = schwarz, 0 = weiß).',
      'Die Pixel werden zeilenweise von links oben nach rechts unten gespeichert.',
      'Am Anfang des Codes stehen Breite und Höhe (z. B. je 3 Bit), damit man das Bild wiederherstellen kann.',
    ],
    exercises: [
      { id: 'sw-decode', title: 'Code → Bild', scaffold: true, gens: [['swDecode', 3]] },
      { id: 'sw-encode', title: 'Bild → Code', scaffold: true, gens: [['swEncode', 3]] },
      { id: 'sw-fix', title: 'Fehler im Code finden', scaffold: true, gens: [['swFix', 3]] },
    ],
  },

  {
    id: 'farbe',
    title: 'Farbtiefe und Farbräume',
    short: 'Farbanzahl, RGB, CMY(K)',
    tool: 'rgb',
    tldr: ['<b>Farben = 2<sup>Farbtiefe</sup></b>, nicht 2 · Farbtiefe!', 'RGB = Licht, alles an = Weiß. CMY = Farbe, mehr Farbe = dunkler.'],
    learn: [
      { h: 'Farbtiefe', key: 'Farbtiefe = Anzahl Bit pro Pixel.', list: [
        '<b>Anzahl Farben = 2<sup>Farbtiefe</sup></b>',
        'Jedes Bit mehr: doppelt so viele Farben',
        '1 Bit → 2 Farben (Schwarz-Weiß)',
        '8 Bit → 256 Farben',
        '24 Bit → 16 777 216 Farben („True Color“)',
      ], warn: '2 · 8 = 16 ist falsch! Richtig: 2<sup>8</sup> = 256.',
      more: ['Ein <b>Farbton</b> ist eine der Farben, die ein Pixel annehmen kann.'] },
      { h: 'Welche Farbtiefe brauche ich?', key: 'Kleinste Zweierpotenz suchen, die groß genug ist.',
        ex: 'Mindestens 1000 Farben: 2<sup>9</sup> = 512 ist zu wenig, 2<sup>10</sup> = 1024 reicht → 10 Bit' },
      { h: 'RGB: Licht mischen (additiv)', key: 'Bildschirm, Beamer, Handy', list: [
        'Start: Schwarz (alles aus)',
        'Alle drei voll an: <b>Weiß</b>',
        'Rot + Grün = Gelb',
        'Grün + Blau = Cyan',
        'Rot + Blau = Magenta',
        'Jeder Wert von 0 bis 255, Schreibweise (R, G, B)',
      ], ex: 'Weiß (255, 255, 255) · Schwarz (0, 0, 0) · Gelb (255, 255, 0) · Grau (128, 128, 128)' },
      { h: 'CMY(K): Farbe mischen (subtraktiv)', key: 'Drucker. Farbe schluckt Licht.', list: [
        'Start: weißes Papier',
        '<b>Mehr Farbe = dunkler</b>',
        'Cyan + Magenta = Blau',
        'Magenta + Gelb = Rot',
        'Cyan + Gelb = Grün',
        'Alle drei: sollte Schwarz sein, ist in echt aber nur Dunkelbraun.',
        'Darum gibt es <b>K = Key = Schwarz</b> extra. Zusammen: <b>CMYK</b>.',
      ] },
    ],
    merk: [
      'Farbtiefe: Anzahl der Bit pro Pixel. Anzahl der Farben = 2^Farbtiefe.',
      '24 Bit Farbtiefe (je 8 Bit für R, G, B) ergeben 16 777 216 Farben.',
      'RGB ist additive Farbmischung (Licht, z. B. Bildschirm): Alle Farben voll ergeben Weiß.',
      'CMY ist subtraktive Farbmischung (Farbe, z. B. Drucker): Je höher die Werte, desto dunkler. Weil C+M+Y nur Dunkelbraun ergibt, nimmt man Schwarz (K, Key) dazu: CMYK.',
    ],
    exercises: [
      { id: 'farbe-rechnen', title: 'Farbanzahl und Farbtiefe', mix: true, gens: [['colors', 3], ['depth', 3]] },
      { id: 'farbe-rgbcmy', title: 'RGB und CMY: richtig oder falsch?', mix: true, items: [
        rf('Beim RGB-Farbmodell ergeben alle drei Farben mit maximalem Wert zusammen Weiß.', true, 'Richtig: Viel Licht von allen Farben ergibt Weiß.'),
        rf('Das RGB-Farbmodell beruht auf subtraktiver Farbmischung.', false, 'Falsch: RGB ist additiv (Licht wird addiert). CMY ist subtraktiv.'),
        rf('Beim CMY-Farbmodell gilt: Je höher die Farbwerte, desto heller die Mischfarbe.', false, 'Falsch: Mehr Farbe schluckt mehr Licht, die Mischfarbe wird dunkler.'),
        rf('Mischt man Cyan, Magenta und Gelb, entsteht in der Praxis ein sattes Schwarz.', false, 'Falsch: In der Praxis entsteht ein dunkles Braun. Deshalb gibt es K (Schwarz).'),
        rf('Monitore und Beamer erzeugen Farben durch additive Farbmischung.', true, 'Richtig: Sie mischen rotes, grünes und blaues Licht.'),
        rf('Drucker verwenden das CMYK-Farbmodell; K steht für Schwarz (Key).', true, 'Richtig: K = Key, die Druckplatte für Schwarz.'),
        rf('Rotes und grünes Licht ergeben zusammen Gelb.', true, 'Richtig: Additive Mischung von Rot und Grün ergibt Gelb.'),
        rf('Beim RGB-Modell ist (0, 0, 0) Weiß.', false, 'Falsch: (0, 0, 0) heißt alles aus, also Schwarz.'),
        rf('Mit 8 Bit Farbtiefe kann man 16 Farben darstellen.', false, 'Falsch: 2^8 = 256 Farben. 2 · 8 = 16 ist der typische Fehler.'),
        rf('Grau entsteht im RGB-Modell, wenn alle drei Werte gleich groß sind.', true, 'Richtig: Gleiche Werte ergeben Grau, von Schwarz (0) bis Weiß (255).'),
      ] },
      { id: 'farbe-rgbwerte', title: 'RGB-Werte angeben', gens: [['rgbname', 6]] },
    ],
  },

  {
    id: 'codieren',
    title: 'Farbige Bilder und Dateigröße',
    short: 'RGB binär, Dateigröße berechnen',
    tldr: ['Bei 24 Bit: jedes Pixel = <b>3 Byte</b> (Rot, Grün, Blau).', 'Dateigröße: <b>Breite · Höhe · Farbtiefe = Bit</b>, dann <b>: 8 = Byte</b>.'],
    learn: [
      { h: 'Ein farbiges Pixel speichern', key: '24 Bit = 3 × 8 Bit: Rot, Grün, Blau.', list: [
        'Jeder Wert liegt zwischen 0 und 255.',
        'Jeder Wert wird als 8-Bit-Binärzahl gespeichert, vorne mit Nullen aufgefüllt.',
      ], ex: 'Orange (255, 128, 0) → 11111111 10000000 00000000' },
      { h: 'Dateigröße berechnen', steps: [
        'Pixel = Breite · Höhe',
        'Bit = Pixel · Farbtiefe',
        'Byte = Bit : 8',
        'MB = Byte : 1 000 000',
      ], warn: 'Pixel · Farbtiefe ergibt <b>Bit</b>, nicht Byte. Durch 8 teilen nicht vergessen!',
      ex: '1920 · 1080 = 2 073 600 Pixel<br>· 24 = 49 766 400 Bit<br>: 8 = 6 220 800 Byte ≈ 6,2 MB' },
      { h: 'Was hängt wie zusammen?', list: [
        'Doppelte Farbtiefe → <b>doppelte</b> Dateigröße',
        'Die Farbanzahl wächst viel schneller: 8 Bit = 256, 24 Bit = 16,7 Mio.',
        'Doppelte Breite und doppelte Höhe → <b>vierfache</b> Pixelzahl',
      ] },
    ],
    merk: [
      'Bei 24 Bit Farbtiefe wird jedes Pixel mit 3 Byte gespeichert: je ein Byte (0 bis 255) für Rot, Grün und Blau.',
      'Dateigröße (unkomprimiert) in Bit = Breite · Höhe · Farbtiefe. Durch 8 ergibt sich die Größe in Byte.',
      'Doppelte Farbtiefe heißt doppelte Dateigröße.',
    ],
    exercises: [
      { id: 'cod-rgbbin', title: 'RGB-Werte binär', mix: true, gens: [['rgb2bin', 3], ['bin2rgb', 3]] },
      { id: 'cod-groesse', title: 'Dateigröße berechnen', gens: [['filesizeByte', 3], ['filesizeMB', 3]] },
      { id: 'cod-fehler', title: 'Fehler finden', gens: [['errcheck', 6]] },
      { id: 'cod-verstehen', title: 'Zusammenhänge', mix: true, items: [
        ch('Ein Bild wird von 8 Bit auf 24 Bit Farbtiefe umgestellt. Wie ändert sich die Dateigröße (unkomprimiert)?', ['Sie wird dreimal so groß', 'Sie wird 16-mal so groß', 'Sie bleibt gleich'], 0, '24 : 8 = 3. Pro Pixel werden dreimal so viele Bit gespeichert.'),
        ch('Wie viele Byte braucht ein Pixel bei 24 Bit Farbtiefe?', ['3', '24', '8'], 0, '24 Bit : 8 = 3 Byte.'),
        ch('Die Breite und die Höhe eines Bildes werden verdoppelt. Wie ändert sich die Pixelanzahl?', ['Sie wird viermal so groß', 'Sie wird doppelt so groß', 'Sie bleibt gleich'], 0, '2 · 2 = 4: doppelt so viele Spalten und doppelt so viele Zeilen.'),
        ch('Was ergibt Breite · Höhe · Farbtiefe?', ['Die Dateigröße in Bit', 'Die Dateigröße in Byte', 'Die Anzahl der Farben'], 0, 'Das Ergebnis ist in Bit. Für Byte noch durch 8 teilen.'),
        ch('Welcher Wert ist 11111111 00000000 00000000?', ['Rot (255, 0, 0)', 'Weiß (255, 255, 255)', 'Blau (0, 0, 255)'], 0, 'Das erste Byte ist Rot und voll, Grün und Blau sind 0.'),
      ] },
    ],
  },

  {
    id: 'kompression',
    title: 'Bildkompression',
    short: 'verlustfrei, verlustbehaftet, Lauflänge',
    tool: 'pixel',
    tldr: ['<b>Verlustfrei:</b> Original kommt exakt zurück. <b>Verlustbehaftet:</b> viel kleiner, aber Infos sind weg.', '<b>Lauflänge:</b> zählen, wie viele gleiche Pixel hintereinander kommen. Start mit Weiß.'],
    learn: [
      { h: 'Warum komprimieren?', list: [
        'Unkomprimierte Bilder sind riesig.',
        'Komprimiert: weniger Speicher, schneller verschicken und laden.',
      ] },
      { h: 'Zwei Arten', list: [
        '<b>Verlustfrei:</b> Original exakt wiederherstellbar. Dateien bleiben oft relativ groß. Beispiele: Lauflänge, PNG, GIF.',
        '<b>Verlustbehaftet:</b> Unwichtige Details werden weggeworfen. Datei deutlich kleiner, Qualität kann schlechter werden. Original <b>nicht</b> zurückholbar. Beispiel: JPEG.',
      ] },
      { h: 'Lauflängencodierung', key: 'Statt jedes Pixel einzeln: zählen, wie viele gleiche hintereinander kommen.', steps: [
        'Bild zeilenweise als eine lange Reihe lesen.',
        'Erster Block = Anzahl <b>weiße</b> Pixel.',
        'Dann abwechselnd schwarz, weiß, schwarz …',
        'Jede Anzahl als 3-Bit-Zahl schreiben.',
      ], ex: '111 100 010 100 010 100 111<br>= 7 weiß, 4 schwarz, 2 weiß, 4 schwarz, 2 weiß, 4 schwarz, 7 weiß',
      more: ['Beginnt das Bild schwarz? Dann ist der erste Block 000 (null weiße).', 'Mehr als 7 gleiche hintereinander? 3 Bit reichen nur bis 7. Dann so: 111 (7 weiß), 000 (0 schwarz), danach der Rest weiß.'] },
      { h: 'Kompressionsgrad', steps: [
        'Ohne Kompression: Breite · Höhe Bit',
        'Mit Lauflänge: Anzahl Blöcke · 3 Bit',
        'Mit geteilt durch ohne, in Prozent',
      ], ex: '7 Blöcke · 3 = 21 Bit statt 6 · 5 = 30 Bit<br>21 : 30 = 70 %. Ersparnis: 30 %.',
      more: ['Lohnt sich bei großen einfarbigen Flächen. Bei unruhigen Bildern kann der Code sogar länger werden als das Original.'] },
      { h: 'Was geht verloren?', key: 'Gelöschte Pixel sind weg. Für immer.', list: [
        'Beispielregel: Schwarz bleibt nur, wenn oben <b>und</b> unten auch schwarz ist.',
        'Waagerechte Linien verschwinden.',
        'Senkrechte Linien werden oben und unten kürzer.',
        'Zurück geht nicht: Verschiedene Originale ergeben dasselbe Ergebnis.',
      ] },
    ],
    merk: [
      'Bilder werden komprimiert, damit sie weniger Speicher brauchen und schneller übertragen werden.',
      'Verlustfreie Kompression: Das Original kann exakt wiederhergestellt werden (z. B. Lauflängencodierung, PNG).',
      'Verlustbehaftete Kompression: Es werden Informationen weggelassen; die Datei wird deutlich kleiner, die Qualität kann schlechter werden, das Original ist nicht wiederherstellbar (z. B. JPEG).',
      'Lauflängencodierung: Man speichert, wie viele gleiche Pixel hintereinander folgen, beginnend mit Weiß.',
    ],
    exercises: [
      { id: 'komp-arten', title: 'Verlustfrei oder verlustbehaftet?', mix: true, items: [
        ch('Das Originalbild kann exakt wiederhergestellt werden.', ['verlustfrei', 'verlustbehaftet'], 0, 'Nur bei verlustfreier Kompression geht keine Information verloren.'),
        ch('Es entstehen meist deutlich kleinere Dateien.', ['verlustfrei', 'verlustbehaftet'], 1, 'Weil Informationen weggeworfen werden, wird die Datei viel kleiner.'),
        ch('Die Bildqualität kann sichtbar schlechter werden.', ['verlustfrei', 'verlustbehaftet'], 1, 'Weggelassene Details fehlen, z. B. Klötzchen bei JPEG.'),
        ch('Die Dateien bleiben oft relativ groß.', ['verlustfrei', 'verlustbehaftet'], 0, 'Ohne Informationsverlust lässt sich nur begrenzt sparen.'),
        ch('Die Lauflängencodierung ist …', ['verlustfrei', 'verlustbehaftet'], 0, 'Aus den Lauflängen kann man jedes Pixel genau zurückrechnen.'),
        ch('JPEG komprimiert …', ['verlustfrei', 'verlustbehaftet'], 1, 'JPEG wirft feine Details weg, die das Auge kaum sieht.'),
        ch('Wann lohnt sich die Lauflängencodierung besonders?', ['Bei großen einfarbigen Flächen', 'Bei Fotos mit vielen Details', 'Bei Bildern mit Schachbrettmuster'], 0, 'Lange Läufe gleicher Pixel lassen sich mit wenigen Blöcken beschreiben.'),
        ch('Warum kann man ein verlustbehaftet komprimiertes Bild nicht zurückverwandeln?', ['Weil die weggelassene Information nicht mehr gespeichert ist', 'Weil der Computer dafür zu langsam ist', 'Weil die Datei dafür verschlüsselt werden müsste'], 0, 'Was gelöscht ist, ist weg. Verschiedene Originale können zum gleichen Ergebnis führen.'),
      ] },
      { id: 'komp-rle-lesen', title: 'Lauflänge → Bild', scaffold: true, gens: [['rleDecode', 3]] },
      { id: 'komp-rle-schreiben', title: 'Bild → Lauflänge', scaffold: true, gens: [['rleEncode', 3]] },
      { id: 'komp-grad', title: 'Kompressionsgrad', gens: [['rleRatio', 3]] },
      { id: 'komp-verlust', title: 'Verlustbehaftete Regel anwenden', gens: [['lossy', 3]] },
    ],
  },

  {
    id: 'formate',
    title: 'Bildformate',
    short: 'JPEG, PNG, GIF, BMP, TIFF',
    tldr: ['<b>JPEG</b> = Fotos, <b>PNG</b> = Logos mit Transparenz, <b>GIF</b> = Animation (256 Farben).', '<b>BMP</b> = unkomprimiert und riesig, <b>TIFF</b> = Druck in bester Qualität.'],
    learn: [
      { h: 'JPEG / JPG', key: 'Joint Photographic Experts Group', list: [
        'verlustbehaftet → kleine Dateien',
        '16,7 Mio. Farben',
        'ideal für <b>Fotos</b>',
        'keine Transparenz, schlecht bei Text (Klötzchen)',
      ] },
      { h: 'PNG', key: 'Portable Network Graphics', list: [
        'verlustfrei',
        'viele Farben, <b>Transparenz</b> möglich',
        'ideal für <b>Logos, Grafiken, Screenshots</b>',
      ] },
      { h: 'GIF', key: 'Graphics Interchange Format', list: [
        'verlustfrei, aber <b>höchstens 256 Farben</b>',
        '<b>Animationen</b> möglich',
        'für kleine Animationen und Icons',
      ] },
      { h: 'BMP', key: 'Bitmap', list: [
        'meist <b>unkomprimiert</b>',
        '<b>sehr große Dateien</b>',
        'volle Qualität, im Internet kaum benutzt',
      ] },
      { h: 'TIFF', key: 'Tagged Image File Format', list: [
        'verlustfrei oder unkomprimiert',
        'sehr hohe Qualität, große Dateien',
        'für <b>Druck</b> und Archiv',
      ] },
      { h: 'Welches Format wofür?', list: [
        'Urlaubsfoto verschicken → JPEG',
        'Logo mit durchsichtigem Hintergrund → PNG',
        'Kleine Animation → GIF',
        'Plakat für die Druckerei → TIFF',
      ], key: 'Begründen mit: Farben, verlustfrei oder nicht, Transparenz, Animation, Dateigröße.' },
    ],
    merk: [
      'JPEG: verlustbehaftet, ideal für Fotos, kleine Dateien.',
      'PNG: verlustfrei, Transparenz, gut für Logos und Grafiken.',
      'GIF: höchstens 256 Farben, Animationen möglich.',
      'BMP: meist unkomprimiert, sehr große Dateien.',
      'TIFF: verlustfrei oder unkomprimiert, hohe Qualität, für Druck und Archiv.',
    ],
    exercises: [
      { id: 'form-namen', title: 'Namen und Merkmale', mix: true, items: [
        ch('Wofür steht JPEG?', ['Joint Photographic Experts Group', 'Joint Picture Exchange Graphic', 'Just Photo Encoding Group'], 0, 'JPEG ist nach der Expertengruppe benannt, die das Format entwickelt hat.'),
        ch('Wofür steht PNG?', ['Portable Network Graphics', 'Picture Network Group', 'Pixel Number Graphic'], 0, 'Portable Network Graphics.'),
        ch('Wofür steht GIF?', ['Graphics Interchange Format', 'Graphic Image File', 'General Image Format'], 0, 'Graphics Interchange Format.'),
        ch('Wofür steht BMP?', ['Bitmap', 'Best Media Picture', 'Binary Map Pixel'], 0, 'Bitmap: eine Karte aus Bits, Pixel für Pixel.'),
        ch('Wofür steht TIFF?', ['Tagged Image File Format', 'True Image Format File', 'Total Image File Format'], 0, 'Tagged Image File Format.'),
        ch('Welches Format ist verlustbehaftet und ideal für Fotos?', ['JPEG', 'PNG', 'BMP'], 0, 'JPEG wirft unsichtbare Details weg und wird so klein.'),
        ch('Welches Format ist meist unkomprimiert und erzeugt sehr große Dateien?', ['BMP', 'GIF', 'JPEG'], 0, 'BMP speichert jedes Pixel einzeln ohne Kompression.'),
        ch('Welches Format ist verlustfrei, kann Transparenz und ist gut für Logos?', ['PNG', 'JPEG', 'BMP'], 0, 'PNG: verlustfrei mit Transparenz.'),
        ch('Welches Format kann höchstens 256 Farben und Animationen?', ['GIF', 'PNG', 'TIFF'], 0, 'GIF: 8 Bit Farbtiefe, also 256 Farben, und Animationen.'),
        ch('Welches Format nimmt man oft für den professionellen Druck?', ['TIFF', 'GIF', 'JPEG'], 0, 'TIFF: hohe Qualität, verlustfrei.'),
        ch('Warum kann GIF höchstens 256 Farben?', ['Weil es 8 Bit pro Pixel benutzt', 'Weil es verlustbehaftet ist', 'Weil es für Animationen gedacht ist'], 0, '2^8 = 256.'),
      ] },
      { id: 'form-wahl', title: 'Das passende Format wählen', mix: true, items: [
        ch('Du willst ein Urlaubsfoto per Messenger verschicken. Die Datei soll klein sein.', ['JPEG', 'BMP', 'GIF'], 0, 'Foto und kleine Datei: JPEG. BMP wäre riesig, GIF hätte zu wenige Farben.'),
        ch('Das Schullogo soll mit durchsichtigem Hintergrund auf die Website.', ['PNG', 'JPEG', 'BMP'], 0, 'Transparenz und scharfe Kanten: PNG. JPEG kann keine Transparenz.'),
        ch('Ein kleines lustiges Bild soll sich bewegen.', ['GIF', 'JPEG', 'TIFF'], 0, 'Animation: GIF.'),
        ch('Eine Druckerei braucht ein Bild in bester Qualität für ein Plakat.', ['TIFF', 'GIF', 'JPEG'], 0, 'Verlustfrei, hohe Qualität, für den Druck: TIFF.'),
        ch('Ein Screenshot mit viel Text soll gestochen scharf bleiben.', ['PNG', 'JPEG', 'GIF'], 0, 'Verlustfrei und viele Farben: PNG. JPEG würde um die Buchstaben Klötzchen erzeugen.'),
        ch('Warum ist JPEG schlecht für eine Grafik mit Schrift?', ['Die verlustbehaftete Kompression erzeugt unscharfe Ränder und Klötzchen', 'JPEG kann keine Schrift speichern', 'JPEG hat nur 256 Farben'], 0, 'JPEG wirft feine Details weg, scharfe Kanten leiden zuerst.'),
        ch('Ein Foto als GIF sieht fleckig aus. Warum?', ['GIF kann nur 256 Farben', 'GIF ist verlustbehaftet', 'GIF hat zu wenige Pixel'], 0, 'Ein Foto hat viel mehr als 256 Farbtöne. Die fehlenden werden durch ähnliche ersetzt.'),
      ] },
    ],
  },

  {
    id: 'ka',
    title: 'Probe-KA',
    short: 'Alles gemischt, wie in der Arbeit',
    tldr: ['Alles gemischt, jedes Mal neue Zahlen.', 'Auf Papier mitrechnen, ohne Taschenrechner, wie in der Arbeit.'],
    learn: [
      { h: 'Checkliste vor der Arbeit', list: [
        'Zweierpotenzen bis 2<sup>10</sup> auswendig?',
        'Farben = 2<sup>Bit</sup>, nicht 2 · Bit?',
        'Pixel · Farbtiefe = Bit, dann : 8 = Byte?',
        'Pixel : dpi = Zoll, dann · 2,54 = cm?',
        'Lauflänge beginnt mit Weiß?',
        'RGB additiv (Licht), CMY subtraktiv (Farbe)?',
        'Die fünf Bildformate mit vollem Namen?',
      ], key: 'Etwas falsch? Lösungsweg lesen, dann die passende Übung im Thema nochmal machen.' },
    ],
    merk: [
      'Farben = 2^Farbtiefe.',
      'Dateigröße: Breite · Höhe · Farbtiefe = Bit, : 8 = Byte.',
      'Druckgröße: Pixel : dpi = Zoll, · 2,54 = cm.',
    ],
    exercises: [
      { id: 'ka-a', title: 'Probe-KA (20 Aufgaben)', mix: true,
        gens: [['errcheck', 2], ['printsize', 1], ['depth', 1], ['colors', 1], ['dec2bin', 1], ['bin2dec', 1], ['swFix', 1], ['rleDecode', 1], ['rleRatio', 1], ['lossy', 1], ['rgbname', 2], ['filesizeMB', 1]],
        pick: [['farbe-rgbcmy', 2], ['komp-arten', 2], ['form-namen', 2]] },
      { id: 'ka-b', title: 'Kurztest Rechnen (10 Aufgaben)', mix: true,
        gens: [['pixelcount', 1], ['printsize', 2], ['colors', 1], ['depth', 1], ['filesizeByte', 2], ['filesizeMB', 1], ['bitbyte', 1], ['dec2bin', 1]] },
      { id: 'ka-c', title: 'Kurztest Wissen (12 Aufgaben)', mix: true,
        pick: [['eva-zuordnen', 2], ['pixel-begriffe', 2], ['farbe-rgbcmy', 2], ['cod-verstehen', 1], ['komp-arten', 2], ['form-namen', 1], ['form-wahl', 2]] },
    ],
  },
];

// Antwortreihenfolge wird beim Üben gemischt, außer bei festen Kategorien (z. B. Eingabe/Verarbeitung/Ausgabe)
const FIXED = ['richtig|falsch', 'Eingabe|Verarbeitung|Ausgabe', 'Bilder erzeugen|Bilder bearbeiten|Bilder auswerten', 'verlustfrei|verlustbehaftet'];
for (const t of TOPICS) for (const e of t.exercises) for (const it of e.items || []) if (FIXED.includes(it.opts.join('|'))) it.fixed = true;

export const topicById = id => TOPICS.find(t => t.id === id);
export const exerciseById = id => TOPICS.flatMap(t => t.exercises).find(e => e.id === id);
