// Lerninhalte: Themen, Erklärungen, Merksätze, Übungen. Reine Daten, kein DOM.
// Texte dürfen einfaches HTML enthalten (<b>, <sup>). Merksätze sind ein Entwurf und mit dem Heft abzugleichen.
//
// Topic:    { id, title, short, learn: [{ h, p: [Absätze], ex?: Beispiel }], tool?, merk: [..], exercises: [..] }
// Übung:    { id, title, items?: [Aufgabe], gens?: [[Generator, Anzahl]], pick?: [[Übungs-ID, Anzahl]], mix?: true }
// Aufgabe:  { kind: 'choice', q, opts, a, why }  (weitere Arten erzeugen die Generatoren in model.js)

const ch = (q, opts, a, why) => ({ kind: 'choice', q, opts, a, why });
const rf = (q, right, why) => ch(q, ['richtig', 'falsch'], right ? 0 : 1, why);

export const TOPICS = [
  {
    id: 'eva',
    title: 'Bildbearbeitung und EVA',
    short: 'Eingabe, Verarbeitung, Ausgabe',
    learn: [
      { h: 'Was ist digitale Bildbearbeitung?', p: [
        'Digitale Bilder bestehen aus Zahlen. Ein Computer kann diese Zahlen verändern: aufhellen, zuschneiden, Farben ändern, Rote Augen entfernen, Gesichter erkennen.',
        'Man unterscheidet grob drei Bereiche: <b>Bilder erzeugen</b> (fotografieren, scannen, am Computer zeichnen), <b>Bilder bearbeiten</b> (verändern, verbessern, verfremden) und <b>Bilder auswerten</b> (der Computer erkennt etwas im Bild, z. B. ein Gesicht, ein Nummernschild, einen Tumor auf einem Röntgenbild).',
      ] },
      { h: 'Das EVA-Prinzip', p: [
        'Jeder Computer arbeitet nach dem gleichen Muster: <b>E</b>ingabe, <b>V</b>erarbeitung, <b>A</b>usgabe.',
        '<b>Eingabe:</b> Daten kommen in den Computer, z. B. über Kamera, Scanner, Maus, Tastatur, Touchscreen.',
        '<b>Verarbeitung:</b> Ein Programm rechnet mit den Daten, z. B. ein Filter macht das Bild heller.',
        '<b>Ausgabe:</b> Das Ergebnis kommt heraus, z. B. auf dem Bildschirm, über einen Drucker oder einen Beamer.',
        'Oft kommt noch <b>Speichern</b> dazu (EVA-S): Das Bild wird als Datei abgelegt, z. B. auf der Festplatte oder in der Cloud.',
      ], ex: 'Handyfoto mit Filter: Kamera nimmt auf (E), App legt den Filter drüber (V), Display zeigt das Ergebnis (A), Foto landet in der Galerie (S).' },
      { h: 'Wo wird Bildverarbeitung eingesetzt?', p: [
        'Medizin (Röntgen, MRT), Verkehr (Blitzer, Nummernschilderkennung, selbstfahrende Autos), Handy (Gesichtsentsperrung, Porträtmodus), Industrie (Qualitätskontrolle am Fließband), Wetter und Raumfahrt (Satellitenbilder), Social Media (Filter), Sicherheit (Videoüberwachung).',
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
    learn: [
      { h: 'Pixel und Subpixel', p: [
        'Ein digitales Bild besteht aus vielen kleinen Quadraten, den <b>Pixeln</b> (Bildpunkten). Jedes Pixel hat genau eine Farbe.',
        'Auf einem Bildschirm besteht jedes Pixel aus drei winzigen Lämpchen, den <b>Subpixeln</b>: Rot, Grün und Blau. Je nachdem, wie hell sie leuchten, sieht unser Auge eine andere Farbe.',
      ] },
      { h: 'Absolute Auflösung', p: [
        'Die <b>absolute Auflösung</b> gibt an, wie viele Pixel ein Bild breit und hoch ist, z. B. 1920 × 1080.',
        'Die <b>Pixelanzahl</b> ist Breite mal Höhe.',
      ], ex: '1920 × 1080 Pixel: 1920 · 1080 = 2 073 600 Pixel, also etwa 2 Megapixel.' },
      { h: 'Relative Auflösung (Bilddichte): dpi und ppi', p: [
        'Die <b>relative Auflösung</b> sagt, wie dicht die Pixel liegen: wie viele Pixel auf einen Zoll (inch) kommen. <b>1 Zoll = 2,54 cm.</b>',
        '<b>ppi</b> (pixels per inch) benutzt man für Bildschirme und Bilddateien, <b>dpi</b> (dots per inch) für Drucker und Scanner. Gemeint ist in beiden Fällen: Punkte pro Zoll.',
        'Je höher die Bilddichte, desto feiner und schärfer wirkt das Bild, aber desto kleiner wird der Ausdruck bei gleicher Pixelzahl.',
      ] },
      { h: 'Druckgröße berechnen', p: [
        '<b>Pixel : dpi = Größe in Zoll.</b> Danach mal 2,54, dann hast du cm.',
        'Achtung, typischer Fehler: Pixel : dpi ist noch nicht in cm!',
        'Umgekehrt: Zoll · dpi = nötige Pixel.',
      ], ex: '1920 Pixel bei 300 dpi: 1920 : 300 = 6,4 Zoll. 6,4 · 2,54 ≈ 16,3 cm.' },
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
    learn: [
      { h: 'Warum binär?', p: [
        'Ein Computer kennt nur zwei Zustände: Strom an oder aus. Das schreibt man als <b>1</b> und <b>0</b>.',
        'Eine einzelne 0 oder 1 heißt <b>Bit</b>. <b>8 Bit = 1 Byte.</b>',
        'Mit n Bit kann man 2<sup>n</sup> verschiedene Werte darstellen. Mit 1 Bit: 2, mit 2 Bit: 4 (00, 01, 10, 11), mit 8 Bit: 256.',
      ] },
      { h: 'Zweierpotenzen auswendig', p: [
        '2<sup>0</sup>=1, 2<sup>1</sup>=2, 2<sup>2</sup>=4, 2<sup>3</sup>=8, 2<sup>4</sup>=16, 2<sup>5</sup>=32, 2<sup>6</sup>=64, 2<sup>7</sup>=128, 2<sup>8</sup>=256, 2<sup>9</sup>=512, 2<sup>10</sup>=1024.',
        'Trick: immer verdoppeln.',
      ] },
      { h: 'Binär → Dezimal', p: [
        'Jede Stelle hat einen Wert. Von rechts: 1, 2, 4, 8, 16, 32, 64, 128 … Addiere die Werte der Stellen, an denen eine 1 steht.',
      ], ex: '101101: 32 + 0 + 8 + 4 + 0 + 1 = 45' },
      { h: 'Dezimal → Binär', p: [
        'Suche die größte Zweierpotenz, die in die Zahl passt. Zieh sie ab. Mach mit dem Rest weiter, bis 0 übrig ist. Dann schreibst du bei jeder benutzten Zweierpotenz eine 1, sonst eine 0.',
      ], ex: '45 = 32 + 8 + 4 + 1. Stellen 32 16 8 4 2 1 → 1 0 1 1 0 1, also 101101.' },
      { h: 'Größere Einheiten', p: [
        '1 Byte = 8 Bit. 1 KB (Kilobyte) = 1000 Byte, 1 MB (Megabyte) = 1000 KB = 1 000 000 Byte, 1 GB = 1000 MB.',
        'Hinweis: Manchmal rechnet man mit 1024 statt 1000 (dann heißt es eigentlich KiB, MiB). Nimm, was ihr im Unterricht benutzt habt.',
      ] },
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
    learn: [
      { h: 'Ein Bit pro Pixel', p: [
        'Bei einem Schwarz-Weiß-Bild gibt es nur zwei Farben. Dafür reicht ein Bit pro Pixel: <b>1 = schwarz, 0 = weiß</b> (so bei euch in der Probe-KA; achte darauf, was in der Aufgabe steht).',
        'Die Pixel werden <b>Zeile für Zeile</b> gelesen: oben links beginnen, nach rechts, dann die nächste Zeile darunter.',
      ] },
      { h: 'Breite und Höhe im Code', p: [
        'Damit man weiß, wo eine Zeile endet, stehen Breite und Höhe vorne im Code. Bei euch: <b>die ersten 3 Bit = Breite, die nächsten 3 Bit = Höhe</b>, danach die Pixel.',
        'Mit 3 Bit geht das nur bis 7 (111). Für größere Bilder bräuchte man mehr Bit.',
      ], ex: 'Ein Herz, 5 breit und 5 hoch: 101 101 | 01010 11111 11111 01110 00100' },
      { h: 'Fehler finden', p: [
        'Zeichne das Bild ins Raster und vergleiche Zeile für Zeile mit dem Code. Prüfe auch den Kopf: Stimmen Breite und Höhe? Zählt die Anzahl der Pixelbits (Breite · Höhe)?',
      ] },
    ],
    merk: [
      'Bei Schwarz-Weiß-Bildern reicht 1 Bit pro Pixel (z. B. 1 = schwarz, 0 = weiß).',
      'Die Pixel werden zeilenweise von links oben nach rechts unten gespeichert.',
      'Am Anfang des Codes stehen Breite und Höhe (z. B. je 3 Bit), damit man das Bild wiederherstellen kann.',
    ],
    exercises: [
      { id: 'sw-decode', title: 'Code → Bild', gens: [['swDecode', 3]] },
      { id: 'sw-encode', title: 'Bild → Code', gens: [['swEncode', 3]] },
      { id: 'sw-fix', title: 'Fehler im Code finden', gens: [['swFix', 3]] },
    ],
  },

  {
    id: 'farbe',
    title: 'Farbtiefe und Farbräume',
    short: 'Farbanzahl, RGB, CMY(K)',
    tool: 'rgb',
    learn: [
      { h: 'Farbtiefe', p: [
        'Die <b>Farbtiefe</b> gibt an, wie viele Bit für ein Pixel benutzt werden. Ein <b>Farbton</b> ist eine der Farben, die ein Pixel annehmen kann.',
        '<b>Anzahl der Farben = 2<sup>Farbtiefe</sup>.</b> Nicht 2 · Farbtiefe! Jedes zusätzliche Bit verdoppelt die Anzahl.',
        '1 Bit: 2 Farben (Schwarz-Weiß). 8 Bit: 256 Farben. 24 Bit: 2<sup>24</sup> = 16 777 216 Farben („True Color“, je 8 Bit für Rot, Grün und Blau).',
      ] },
      { h: 'Welche Farbtiefe brauche ich?', p: [
        'Suche die kleinste Zweierpotenz, die mindestens so groß ist wie die gewünschte Farbanzahl.',
      ], ex: 'Mindestens 1000 Farben: 2^9 = 512 reicht nicht, 2^10 = 1024 reicht. Also 10 Bit.' },
      { h: 'RGB: additive Farbmischung (Licht)', p: [
        'Bildschirme, Beamer und Handydisplays mischen <b>Licht</b> aus Rot, Grün und Blau. Licht wird addiert: Je mehr Licht, desto heller.',
        'Ausgangspunkt ist Schwarz (alles aus). Alle drei voll ergibt <b>Weiß</b>.',
        'Rot + Grün = Gelb, Grün + Blau = Cyan, Rot + Blau = Magenta.',
        'Jede Farbe hat einen Wert von 0 bis 255 (8 Bit). Schreibweise (R, G, B): Weiß (255, 255, 255), Schwarz (0, 0, 0), Gelb (255, 255, 0), mittleres Grau (128, 128, 128).',
      ] },
      { h: 'CMY(K): subtraktive Farbmischung (Farbe auf Papier)', p: [
        'Drucker benutzen <b>Farbe</b>: Cyan, Magenta und Gelb (Yellow). Farbe schluckt Licht, sie zieht also etwas vom weißen Licht ab (subtrahiert).',
        'Ausgangspunkt ist weißes Papier. <b>Je höher die Farbwerte, desto dunkler</b> die Mischfarbe.',
        'Cyan + Magenta = Blau, Magenta + Gelb = Rot, Cyan + Gelb = Grün. Alle drei sollten Schwarz ergeben, in der Praxis wird es aber nur ein schmutziges Dunkelbraun.',
        'Deshalb gibt es zusätzlich Schwarz: <b>K</b> wie Key (die Schwarz-Druckplatte). So entsteht <b>CMYK</b>. Das spart außerdem teure Farbe.',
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
    learn: [
      { h: 'Ein farbiges Pixel speichern', p: [
        'Bei 24 Bit Farbtiefe bekommt jedes Pixel 3 Byte: 1 Byte für Rot, 1 Byte für Grün, 1 Byte für Blau. Jeder Wert liegt zwischen 0 und 255.',
        'Jeder Wert wird als 8-Bit-Binärzahl gespeichert, mit führenden Nullen aufgefüllt.',
      ], ex: 'Orange (255, 128, 0) → 11111111 10000000 00000000' },
      { h: 'Dateigröße eines unkomprimierten Bildes', p: [
        '<b>1.</b> Pixelanzahl = Breite · Höhe',
        '<b>2.</b> Bit = Pixelanzahl · Farbtiefe',
        '<b>3.</b> Byte = Bit : 8',
        '<b>4.</b> Bei Bedarf weiter: : 1000 = KB, : 1 000 000 = MB',
        'Typischer Fehler: Pixel · Farbtiefe ergibt <b>Bit</b>, nicht Byte. Das Teilen durch 8 nicht vergessen!',
      ], ex: '1920 × 1080, 24 Bit: 2 073 600 · 24 = 49 766 400 Bit. : 8 = 6 220 800 Byte ≈ 6,2 MB.' },
      { h: 'Zusammenhang Farbtiefe, Farbanzahl, Speicher', p: [
        'Mehr Farbtiefe heißt: mehr Farben, aber auch mehr Speicher. Die Dateigröße wächst im gleichen Verhältnis wie die Farbtiefe: 24 Bit braucht dreimal so viel Platz wie 8 Bit.',
        'Die Farbanzahl wächst dagegen viel schneller: 8 Bit = 256 Farben, 24 Bit = über 16 Millionen.',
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
    learn: [
      { h: 'Warum komprimieren?', p: [
        'Unkomprimierte Bilder sind riesig (ein Handyfoto hat schnell 30 MB). Komprimierte Dateien brauchen weniger Speicher und lassen sich schneller verschicken und laden.',
      ] },
      { h: 'Verlustfrei und verlustbehaftet', p: [
        '<b>Verlustfrei:</b> Die Daten werden nur geschickter aufgeschrieben. Das Original kann <b>exakt</b> wiederhergestellt werden. Dafür bleiben die Dateien oft relativ groß. Beispiele: Lauflängencodierung, PNG, GIF.',
        '<b>Verlustbehaftet:</b> Informationen, die man kaum sieht, werden weggeworfen. Die Dateien werden meist <b>deutlich kleiner</b>, aber die Qualität kann sichtbar schlechter werden. Das Original kann <b>nicht</b> zurückgewonnen werden. Beispiel: JPEG.',
      ] },
      { h: 'Lauflängencodierung (RLE)', p: [
        'Statt jedes Pixel einzeln zu speichern, zählt man, wie viele gleiche Pixel <b>hintereinander</b> kommen. Das Bild wird dabei zeilenweise als eine lange Reihe gelesen.',
        'Bei euch: <b>3-Bit-Blöcke</b>, der <b>erste Block zählt weiße Pixel</b>, dann abwechselnd schwarz, weiß, schwarz …',
        'Beginnt das Bild mit Schwarz, ist der erste Block 000 (null weiße Pixel).',
        'Mit 3 Bit kann man höchstens 7 zählen. Ein Lauf von z. B. 9 weißen Pixeln wird geschrieben als 111 (7 weiß), 000 (0 schwarz), 010 (2 weiß).',
      ], ex: '111 100 010 100 010 100 111 heißt: 7 weiß, 4 schwarz, 2 weiß, 4 schwarz, 2 weiß, 4 schwarz, 7 weiß. Bei 6×5 Pixeln ergibt das einen schwarzen Block in der Mitte.' },
      { h: 'Kompressionsgrad', p: [
        'Vergleiche die Größe des komprimierten Codes mit der Größe ohne Kompression (1 Bit pro Pixel).',
        'Beispiel oben: 7 Blöcke · 3 Bit = 21 Bit statt 6 · 5 = 30 Bit. 21 : 30 = 0,7, also <b>70 %</b> der ursprünglichen Größe. Man spart 30 %.',
        'Lauflänge lohnt sich bei großen einfarbigen Flächen. Bei unruhigen Bildern kann der Code sogar länger werden als das Original.',
      ] },
      { h: 'Verlustbehaftet: Was geht verloren?', p: [
        'Beispiel einer einfachen Regel: Ein schwarzes Pixel bleibt nur schwarz, wenn sein oberer <b>und</b> unterer Nachbar schwarz sind. Dann verschwinden waagerechte Linien ganz, senkrechte werden oben und unten kürzer.',
        'Zurück geht es nicht: Aus dem Ergebnis kann man nicht wissen, wo vorher schwarze Pixel waren. Mehrere verschiedene Originale führen zum gleichen Ergebnis.',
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
      { id: 'komp-rle-lesen', title: 'Lauflänge → Bild', gens: [['rleDecode', 3]] },
      { id: 'komp-rle-schreiben', title: 'Bild → Lauflänge', gens: [['rleEncode', 3]] },
      { id: 'komp-grad', title: 'Kompressionsgrad', gens: [['rleRatio', 3]] },
      { id: 'komp-verlust', title: 'Verlustbehaftete Regel anwenden', gens: [['lossy', 3]] },
    ],
  },

  {
    id: 'formate',
    title: 'Bildformate',
    short: 'JPEG, PNG, GIF, BMP, TIFF',
    learn: [
      { h: 'Die fünf Formate', p: [
        '<b>JPEG / JPG</b> (Joint Photographic Experts Group): verlustbehaftet, 16,7 Mio. Farben, kleine Dateien. Ideal für <b>Fotos</b>. Keine Transparenz. Schlecht für Text und scharfe Kanten (Klötzchen).',
        '<b>PNG</b> (Portable Network Graphics): verlustfrei, viele Farben, <b>Transparenz</b> möglich. Gut für <b>Logos, Grafiken, Screenshots</b>. Bei Fotos größer als JPEG.',
        '<b>GIF</b> (Graphics Interchange Format): verlustfrei, aber <b>höchstens 256 Farben</b>. <b>Animationen</b> möglich, einfache Transparenz. Für kleine Animationen, Icons, einfache Grafiken.',
        '<b>BMP</b> (Bitmap): meist <b>unkomprimiert</b>, deshalb <b>sehr große Dateien</b>. Volle Qualität, heute kaum noch im Internet.',
        '<b>TIFF</b> (Tagged Image File Format): unkomprimiert oder verlustfrei, sehr hohe Qualität, große Dateien. Für <b>Druck</b>, Profi-Fotografie und Archiv.',
      ] },
      { h: 'Welches Format wofür?', p: [
        'Urlaubsfoto verschicken: JPEG. Logo mit durchsichtigem Hintergrund: PNG. Kleine Animation: GIF. Bild für die Druckerei: TIFF. Unkomprimiert ohne jeden Aufwand: BMP.',
        'Begründe immer mit den Eigenschaften: Farben, Kompression (verlustfrei oder nicht), Transparenz, Animation, Dateigröße.',
      ] },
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
    learn: [
      { h: 'So funktioniert die Probe-KA', p: [
        'Aufgaben aus allen Themen, gemischt und jedes Mal mit neuen Zahlen. Rechne auf einem Blatt mit, wie in der echten Arbeit, ohne Taschenrechner.',
        'Wenn du etwas falsch hast, lies den Lösungsweg und mach die passende Übung im Thema noch einmal.',
      ] },
      { h: 'Checkliste vor der Arbeit', p: [
        'Zweierpotenzen bis 2<sup>10</sup> auswendig? Farben = 2<sup>Bit</sup>, nicht 2 · Bit? Pixel · Farbtiefe ergibt Bit, dann durch 8? Pixel : dpi ergibt Zoll, dann · 2,54? Lauflänge beginnt mit Weiß? RGB additiv, CMY subtraktiv? Die fünf Bildformate mit vollem Namen?',
      ] },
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
