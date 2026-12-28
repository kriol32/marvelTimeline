# marvelTimeline

Interaktiver Zeitstrahl mit 144 Marvel-Titeln in chronologischer Reihenfolge, MCU und Nicht-MCU. Reines HTML, CSS und JavaScript ohne Build-Schritt.

- `titles.js`: alle Titel, eine Zeile pro Eintrag. Danach `node check.mjs` laufen lassen.
- `app.js`: Zeichnen, Filter, Details, Speichern (nur im Browser).
- `fetchPosters.mjs`: holt fehlende Cover von TMDB. `TMDB_KEY=...` in `.env` eintragen, dann `node --env-file=.env fetchPosters.mjs`.

Lokal starten: `python -m http.server 8347 --bind 127.0.0.1`, dann http://localhost:8347 öffnen.

## Quellen

- Reihenfolge und Wertungen MCU: [Rotten Tomatoes](https://editorial.rottentomatoes.com/guide/marvel-movies-in-order/)
- Jahr der Handlung MCU: [Wikipedia, MCU timeline](https://en.wikipedia.org/wiki/Marvel_Cinematic_Universe_timeline)
- Wertungen Nicht-MCU: [Wikipedia, Filme nach Marvel-Comics](https://en.wikipedia.org/wiki/List_of_films_based_on_Marvel_Comics_publications), Serien direkt bei Rotten Tomatoes
- Agents of S.H.I.E.L.D., Inhumans, Runaways, Cloak & Dagger und die „ca.“-Jahre: eigene Einordnung nach Ausstrahlung und Handlung
- Cover: [TMDB](https://www.themoviedb.org). This product uses the TMDB API but is not endorsed or certified by TMDB.
