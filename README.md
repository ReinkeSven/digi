# Digi

[![CI & Deploy](https://github.com/ReinkeSven/digi/actions/workflows/ci.yml/badge.svg)](https://github.com/ReinkeSven/digi/actions/workflows/ci.yml)

Lern-App Informatik 8. Klasse zum Thema digitale Bilder, als installierbare Web-App fürs Handy.

**App:** https://reinkesven.github.io/digi/

## Themen

1. Bildbearbeitung und EVA-Prinzip
2. Pixel und Auflösung (dpi, ppi, Druckgröße)
3. Binärsystem (Bit, Byte, Umrechnen)
4. Schwarz-Weiß-Bilder codieren
5. Farbtiefe und Farbräume (RGB, CMY(K))
6. Farbige Bilder und Dateigröße
7. Bildkompression (verlustfrei, verlustbehaftet, Lauflängencodierung)
8. Bildformate (JPEG, PNG, GIF, BMP, TIFF)
9. Probe-KA

Jedes Thema hat Erklärungen mit Beispielen, Merksätze und Übungen. Rechenaufgaben werden bei jedem Durchgang neu erzeugt und haben einen Lösungsweg. Drei Werkzeuge zum Ausprobieren: Binär-Schalter, Pixel-Raster (SW-Code und Lauflänge), RGB-Mischer.

Die Merksätze sind ein Entwurf und mit dem Heft abzugleichen.

## Daten

Der Fortschritt liegt nur im Browser (`localStorage`). Kein Server, kein Tracking.

## Entwicklung

```bash
npm install
npm run check   # ESLint und Unit-Tests
npm start       # http://localhost:8080
```

## Lizenz

[MIT](LICENSE)
