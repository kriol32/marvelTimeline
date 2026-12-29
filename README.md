# marvelTimeline

Interaktiver Zeitstrahl mit 144 Marvel-Titeln in chronologischer Reihenfolge, MCU und Nicht-MCU. Reines HTML, CSS und JavaScript ohne Build-Schritt.

- `titles.js`: alle Titel, eine Zeile pro Eintrag. Danach `node check.mjs` laufen lassen.
- `app.js`: Zeitstrahl, Filter, Details, Speichern (nur im Browser).
- `draw.js`: zeichnet den leuchtenden Strom im Hintergrund (Worker), damit das Scrollen flüssig bleibt.
- `fetchPosters.mjs`: holt fehlende Cover, Filme von Wikipedia und Serien von TVmaze: `node fetchPosters.mjs`. Kein Schlüssel nötig. Neue Bilder danach auf 480 px Breite verkleinern, TVmaze liefert bis zu 2 MB pro Bild.

Lokal starten: `python -m http.server 8347 --bind 127.0.0.1`, dann http://localhost:8347 öffnen.

## Quellen

- Reihenfolge und Wertungen MCU: [Rotten Tomatoes](https://editorial.rottentomatoes.com/guide/marvel-movies-in-order/)
- Jahr der Handlung MCU: [Wikipedia, MCU timeline](https://en.wikipedia.org/wiki/Marvel_Cinematic_Universe_timeline)
- Wertungen Nicht-MCU: [Wikipedia, Filme nach Marvel-Comics](https://en.wikipedia.org/wiki/List_of_films_based_on_Marvel_Comics_publications), Serien direkt bei Rotten Tomatoes
- Agents of S.H.I.E.L.D., Inhumans, Runaways, Cloak & Dagger und die „ca.“-Jahre: eigene Einordnung nach Ausstrahlung und Handlung
- Spoiler-Warnungen (`SPOILERS` in `titles.js`): [Wikipedia, Abspannszenen im MCU](https://en.wikipedia.org/wiki/Mid-credits_and_post-credits_scenes_in_the_Marvel_Cinematic_Universe) und die Wikipedia-Artikel der einzelnen Filme und Staffeln
- Cover: Filme [Wikipedia](https://en.wikipedia.org/) (geschützte Filmplakate, keine freie Lizenz), Serien [TVmaze](https://www.tvmaze.com/) (CC BY-SA)
