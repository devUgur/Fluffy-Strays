# Arbeitsregeln für Fluffy Strays

- Dies ist eine Portfolio-Demo mit erfundenen Tieren, kein Auftritt eines Vereins: kein Spendenaufruf, keine Zahlung, kein Versand, kein Tracking, `noindex` bleibt.
- `legacy/` ist der Stand von 2023 und wird nicht verändert.
- Texte und Tiere stehen nur in `src/content/site.ts`; keine Erfolgszahlen, keine Vereinsangaben, keine Stimmen erfinden.
- Wer für einen Wunsch aufwacht, entscheidet nur `src/lib/match.ts`; jede Änderung dort bekommt einen Test.
- Nur die Tokens aus `app/globals.css`. Bewegung nur als Antwort auf eine Handlung. Keine Fotos, die Tiere sind SVG.
- Gearbeitet wird auf `dev`; vor jedem Push `pnpm check` und `pnpm build`.
- Keine Zugangsdaten im Repository.
- Von Hand ausliefern nur mit Profil: `pnpm exec wrangler deploy --env dev --profile uguroezdamar`. Ohne Profil landet die Seite im Standardkonto des Rechners.
- Einbetten dürfen die Demo nur das Portfolio und seine Vorschauen (`frame-ancestors` in `public/_headers`).
