# Fit in … Deutsch-Abitur in Leistungs- und Basisfach

Begleitrepository zum Lehrgang (Handbuch als PDF) für Lehrkräfte und Schülerinnen und Schüler
des allgemein bildenden Gymnasiums in Baden-Württemberg.

**Autor:** Ulrich Schmalz, StD · Stand: Dezember 2026

## Veröffentlichung über GitHub Pages
1. Repository `fit-in-abitur-deutsch-lf-bf` im Konto `ulrichschmalz-cloud` anlegen (öffentlich).
2. Alle Dateien dieses Ordners markieren und hochladen („Add file“ → „Upload files“ → Dateien hineinziehen → „Commit changes“). Gleichnamige Dateien werden dabei ersetzt.
3. „Settings“ → „Pages“ → Source: „Deploy from a branch“, Branch `main`, Ordner `/ (root)` → „Save“.
4. Nach ca. 1–2 Minuten ist die Seite erreichbar unter: https://ulrichschmalz-cloud.github.io/fit-in-abitur-deutsch-lf-bf/
   Die QR-Codes im Handbuch zeigen bereits auf diese Adressen.

## Struktur (bewusst flach: alle Dateien liegen direkt im Hauptordner)
- `index.html` – Startseite
- `u01-…` bis `u11-…` – interaktive Übungen (Multiple Choice mit Rückmeldung, Reihenfolge-Aufgaben)
- `t01-…` bis `t03-…` – gemeinfreie Übungstexte mit bibliographischen Angaben
- `videos.html` – kuratierte Video-Zugänge (durch die Lehrkraft prüfen/ersetzen)
- `operatoren.html`, `formulierungsbausteine.html`, `checklisten.html`, `zeitplaner.html`, `bewertung.html` – Werkzeuge
- `style.css`, `quiz.js` – Stil und Quiz-Logik

## Pflege
Neue Fragen: in der jeweiligen HTML-Datei im Block `window.QUIZ=…` ergänzen.
Es werden keine Daten gespeichert oder übertragen.
