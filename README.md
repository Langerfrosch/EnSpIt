# Wortleitung

Web-App zum Lernen von Spanisch, Englisch und Italienisch, von A1 bis C2. Dazu Fachwortschatz für Programmierung, Software-Pipelines und Rohrleitungsbau, Gespräche und Flirten. Läuft ohne Installation und ohne Build-Schritt auf GitHub Pages.

## Einrichten

**1. App veröffentlichen**

1. Neues Repository anlegen, zum Beispiel `wortleitung`, Sichtbarkeit **Public**.
2. Den Inhalt dieses Ordners hochladen („Add file“ → „Upload files“). `index.html` muss ganz oben im Repository liegen.
3. „Settings“ → „Pages“ → „Deploy from a branch“ → `main` und `/ (root)` → „Save“.
4. Nach etwa einer Minute läuft die App unter `https://DEIN-NAME.github.io/wortleitung/`.

**2. Lernstand auf GitHub speichern**

1. Zweites Repository `wortleitung-daten` anlegen, Sichtbarkeit **Private**.
2. Unter „Settings“ → „Developer settings“ → „Fine-grained tokens“ einen Schlüssel erstellen: „Only select repositories“, nur `wortleitung-daten`, Berechtigung **Contents: Read and write**.
3. In der App auf „Mit GitHub verbinden“ tippen und den Schlüssel eingeben. Auf jedem weiteren Gerät genauso.

Den Schlüssel niemals in eine Datei im Repository schreiben.

**3. Auf den Startbildschirm legen**

iPhone: in Safari „Teilen“ → „Zum Home-Bildschirm“. Android: im Chrome-Menü „App installieren“.

## Was wird wo gespeichert?

| Daten | Ort |
|---|---|
| Lernstand, eigene Wörter, Einstellungen | `lernstand.json` in deinem Daten-Repository |
| Antworten seit dem letzten Hochladen | kurz im Browser, wird nach dem Hochladen gelöscht |
| GitHub-Schlüssel, optionaler KI-Schlüssel | nur im Browser des Geräts |

Nach jeder Lektion entsteht ein Commit. Ältere Lernstände findest du deshalb im Verlauf der Datei.

## Was drin ist (pro Sprache)

- 1.880 Vokabeln in 138 Einheiten: Hauptkurs A1 bis C2, Alltag, Flirten, Programmierung, Software-Pipelines, Schaltschrank und SPS, Planung, Angebote und Recht, Rohrleitungsbau
- 30 Satzmuster mit über 30.000 möglichen Sätzen in Gegenwart, Vergangenheit, Zukunft und Konditional
- Grammatikthemen: 50 Spanisch, 52 Englisch, 57 Italienisch, 38 Gespräche, 14 Geschichten, 6 Boss-Runden
- Übungsarten: auswählen, schreiben, Lücken, Wörter ordnen, Sätze legen, Hören und bauen, Diktat, Bilder, Paare (auch nur nach Gehör), Antwort im Gespräch wählen, ankreuzen, sprechen; Spiele: Blitzrunde, Paare-Rennen, Wortregen, Memory
- Vor jeder Einheit: Wörter ansehen und anhören, Verben mit allen Formen

## Aufbau des Kurses

Der Hauptkurs hat 238 Einheiten von etwa 10 Minuten, die Fachkurse weitere 101. Jede Einheit läuft gleich ab:

1. **Aufwärmen** mit Wörtern aus den letzten Einheiten
2. **Neue Wörter:** 5 bis 7, Verben mit Formen
3. **Grammatik:** ein neuer Happen mit Erklärung oder eine kurze Auffrischung
4. **Sätze** aus neuen und schon gelernten Wörtern
5. **Festigen:** alles noch einmal selbst schreiben

Kommt in einem Satz ein Wort vor, das noch nicht dran war, zeigt die App es vorher und fragt es kurz ab. Außerdem ist jedes unterstrichene Wort antippbar. Diese Hilfswörter stehen in `js/data/hilfswoerter.js` und `js/data/hilfswoerter-it.js`.

Die Reihenfolge steht in `js/kurs.js`. Die Dauer lässt sich unter „Lernstand“ → „Einstellungen“ ändern.

## So passt sich die App an

- **Wiederholung:** Jedes Wort kommt nach 10 Minuten, 1, 3, 8, 20, 50 und 120 Tagen wieder. Fehler verkürzen den Abstand.
- **Nachbessern:** Was in einem Satz stimmt, bleibt stehen. Nur die Lücken füllst du neu aus.
- **Meine Fehler:** Jeder Fehler landet in einer Liste und verschwindet nach zwei richtigen Antworten in Folge.
- **Fähigkeiten und Zeiten:** Schwache Bereiche kommen öfter, zuerst in leichterer Form.
- **Eingabe:** Akzente, ¿, ¡, Apostrophe und Großschreibung sind beim Tippen egal.

## App aktualisieren

Alle Dateien im App-Repository durch die neuen ersetzen. Die App startet vom Gerät und lädt die neue Version im Hintergrund, beim nächsten Seitenwechsel ist sie aktiv. Änderst du selbst eine Datei, erhöhe in `sw.js` die Zahl hinter `VERSION`, dann kommt alles auf einmal frisch. Der Lernstand liegt im Daten-Repository und bleibt erhalten.

## Eigene Inhalte

In der App unter „Wörter“, oder direkt in `js/data/`. Eine Zeile ist ein Wort:

```
Deutsch|Englisch|Spanisch
Deutsch|Englisch|Spanisch|Satz Deutsch|Satz Englisch|Satz Spanisch
```

Das Italienische dazu steht in `js/data/vocab-it.js`, gleiche Einheit und gleiche Reihenfolge, als `italienisches Wort|Satz mit *Wort*`. Fehlt dort eine Zeile, meldet es der Test.

Mehrere Lösungen mit `/` trennen, das gesuchte Wort im Satz zwischen `*Sternchen*` setzen. Danach prüfen mit `node tests/test.js`.

Gespräche stehen in `js/data/dialoge.js` und `js/data/dialoge-alltag.js` (`P` oder `U|Deutsch|Englisch|Spanisch|Italienisch`).

Die App lädt zuerst nur, was die Startseite braucht. Gespräche, Geschichten, Worterklärungen und Spiele folgen einzeln. Die Reihenfolge steht unten in `index.html` (`data-rest`).
