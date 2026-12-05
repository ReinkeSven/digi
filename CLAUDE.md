# Hinweise für Claude

- Lerninhalte (Themen, Erklärungen, Merksätze, Übungen) gehören in `app/js/content.js` (reine Daten).
- Rechenlogik und Aufgabengeneratoren gehören in `app/js/model.js` (reine Funktionen, Zufall injizierbar) und werden in `tests/` getestet.
- `app/` wird unverändert ausgeliefert: kein Build-Schritt, keine Laufzeit-Abhängigkeiten.
- Vor jedem Commit `npm run check`.
- Bei Änderungen in `app/` die Version erhöhen, gleichlautend in `app/sw.js`, `app/js/app.js` und `package.json`.
- Konventionen wie im Unterricht (Probe-KA Variante B): 1 = schwarz; SW-Code mit 3 Bit Breite, 3 Bit Höhe; Lauflänge in 3-Bit-Blöcken, erster Block zählt Weiß; 1 KB = 1000 Byte.
- UI-Texte auf Deutsch, Zielgruppe 8. Klasse Gymnasium. Bewusst schlicht halten.
