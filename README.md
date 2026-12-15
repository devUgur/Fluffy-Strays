# Fluffy Strays: Demo-Neuaufbau

Portfolio-Demo von [Ugur Özdamar](https://uguroezdamar.com). **Kein offizieller Auftritt, alle Tiere sind erfunden.**
Die Seite ist für Suchmaschinen gesperrt, sendet nichts, nimmt kein Geld an und ruft nicht zu Spenden auf.

2023 habe ich für Fluffy Strays, ein Projekt für Straßentiere, eine Website mit Vue und ein Backend mit Express und
MongoDB begonnen. Dieser Stand (Version 0.1) liegt unter [`legacy/`](legacy/). 2026 habe ich die öffentliche Seite auf
dem Branch `dev` neu aufgebaut. **Das Backend ist nicht neu gebaut**, siehe unten.

## Konzept

| Frage | Antwort |
| --- | --- |
| Wer kommt? | Menschen, die Tiere mögen und helfen würden, aber noch keines kennen |
| Mit welcher Frage? | Wem helfe ich da eigentlich? |
| Was soll in zehn Sekunden passieren? | Ein Tier finden, das zu einem passt |
| Und dann? | Pate werden oder Futter spenden, für genau dieses Tier |
| Ton | Freundlich, ohne Mitleid zu verkaufen, per Du |

Daraus folgt die Gestaltung: Sechs Streuner sitzen auf einer Mauer. Wer sagt, was er mag, weckt die passenden auf, und
sie sehen das gewählte Tier an. Dessen Geschichte steht auf der Mauer, das Formular gehört schon zu ihm. Rosa Putz,
violette Mauer, das Orange der Seite von 2023 nur für die Hauptaktion. Keine Pfoten, keine Herzen, keine traurigen
Fotos. Die Tokens stehen mit Begründung in [`app/globals.css`](app/globals.css).

## Was sich gegenüber 2023 geändert hat

| Bereich | 2023 (`legacy/`) | 2026 |
| --- | --- | --- |
| Framework | Vue 3 mit Vue CLI, Vuex, GSAP | Next.js 16 (App Router), React 19, statischer Export |
| Einstieg | Wechselnde Hintergrundbilder, Tiere weiter unten | Die Tiere sind der Einstieg, mit Suche nach Wesen |
| Tiere | Name und Bild, Text ein Platzhalter | Name, Wesen, Geschichte, was gebraucht wird; als Beispiele gekennzeichnet |
| Hauptaktion | „Pate werden“ ohne Funktion | Anfrage für das gewählte Tier, geprüft, in der Demo ohne Versand |
| Bilder | Fotos, Videos und Icons ohne Nachweis im Repository | Ein SVG-Baustein, der jedes Tier aus seinen Daten zeichnet |
| Erfolgszahlen | Platzhalter | Keine |
| Barrierefreiheit | Kaum Alt-Texte, `lang` leer | `lang="de"`, Sprunglink, sichtbarer Fokus, Bedienung per Tastatur, reduzierte Bewegung |
| Tests | Keine | Auswahl und Inhalte (`pnpm test`), Typprüfung |

## Was bewusst fehlt

- **Das Backend:** Konten, Verwaltung der Tiere mit Bildern, Anmeldung. 2023 gebaut, hier nicht übernommen.
- **Zahlung:** 2023 mit PayPal begonnen und nicht fertig geworden. Die Demo hat keine.
- **Blog, Förderer, Newsletter, Sprachwahl:** 2023 angelegt, aber ohne Inhalt.
- **Fotos und Medien:** Auch in `legacy/` fehlen hochgeladene Nutzerbilder, Fotos, Videos und Icons; die alte Oberfläche baut ohne sie nicht.
- Angaben zu einem Verein, Kontakt, Konto.

## Aufbau

```
app/                          Startseite, Impressum, Datenschutz, 404, robots
src/content/site.ts           Tiere, Arten der Hilfe, Ziele: die einzige Quelle
src/lib/match.ts              Wer bei welchem Wunsch aufwacht
src/components/Wall.tsx       Suche, Mauer, Geschichte und Anfrage
src/components/StrayFigure.tsx  Zeichnet ein Tier aus seinen Daten, wach oder schlafend
tests/match.test.ts           Jeder mögliche Wunsch weckt jemanden, Inhalte vollständig
legacy/                       Der Stand von 2023 (Vue-Frontend, Express-Backend)
```

## Befehle

```bash
pnpm install
pnpm dev        # http://localhost:3240
pnpm check      # Typprüfung und Tests
pnpm build      # statischer Export nach ./out
```

Ein Push auf `dev` liefert über [`deploy.yml`](.github/workflows/deploy.yml) auf den Dev-Worker aus. Den Zugang dafür
holt der Ablauf aus dem Tresor der Plattform.
