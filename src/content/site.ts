/**
 * The single source for names and texts. The six animals carry the names of the placeholder data of 2023
 * (legacy/frontend/src/objects/Fluffys.json). Their traits and stories are written for this demo: no such animal is
 * looking for help here. Contact data, donation accounts and success figures are left out on purpose.
 */
export const site = {
  name: "Fluffy Strays",
  kind: "Patenschaften für Straßentiere",
  demo: {
    notice: "Demo mit erfundenen Tieren, kein offizieller Auftritt",
    author: "Ugur Özdamar",
    authorUrl: "https://uguroezdamar.com",
    imprintUrl: "https://uguroezdamar.com/de/imprint",
    privacyUrl: "https://uguroezdamar.com/de/privacy",
  },
} as const;

export type Species = "katze" | "hund";

export const TRAITS = ["ruhig", "verspielt", "verschmust", "neugierig"] as const;
export type Trait = (typeof TRAITS)[number];

export interface Stray {
  id: string;
  name: string;
  species: Species;
  traits: readonly Trait[];
  story: string;
  /** What a sponsor would help with. */
  need: string;
  look: { coat: string; shade: string; belly: string; ears: "spitz" | "kippohr" | "schlappohr"; marking: "keine" | "streifen" | "fleck" | "maske" };
}

/** In the order in which they sit on the wall. */
export const strays: readonly Stray[] = [
  {
    id: "duman",
    name: "Duman",
    species: "katze",
    traits: ["ruhig", "neugierig"],
    story: "Duman sitzt am liebsten ganz oben und sieht allen zu. Wer lange genug stillhält, bekommt Besuch.",
    need: "Regelmäßiges Futter",
    look: { coat: "#7d829c", shade: "#5c607a", belly: "#c9ccdc", ears: "spitz", marking: "streifen" },
  },
  {
    id: "tosun",
    name: "Tosun",
    species: "hund",
    traits: ["ruhig", "verschmust"],
    story: "Tosun ist groß, langsam und lehnt sich an jedes Bein, das stehen bleibt. Seine Vorderpfote ist verletzt.",
    need: "Behandlung der Pfote",
    look: { coat: "#b06f3c", shade: "#7f4a22", belly: "#f0d3ae", ears: "schlappohr", marking: "maske" },
  },
  {
    id: "lula",
    name: "Lula",
    species: "hund",
    traits: ["verspielt", "neugierig"],
    story: "Lula findet jeden Stock, jeden Ball und jede offene Tasche. Müde wird sie erst, wenn alle anderen schlafen.",
    need: "Ein Zuhause mit Auslauf",
    look: { coat: "#f2ead9", shade: "#4a3a52", belly: "#ffffff", ears: "kippohr", marking: "fleck" },
  },
  {
    id: "balou",
    name: "Balou",
    species: "katze",
    traits: ["verspielt", "verschmust"],
    story: "Balou jagt Schatten, fällt dabei von der Mauer und will danach getröstet werden.",
    need: "Regelmäßiges Futter",
    look: { coat: "#f08c3a", shade: "#c2601a", belly: "#ffe1bd", ears: "spitz", marking: "streifen" },
  },
  {
    id: "anne",
    name: "Anne",
    species: "hund",
    traits: ["ruhig", "neugierig"],
    story: "Anne kennt jede Straße im Viertel und geht an keiner Haustür vorbei, ohne kurz nachzusehen.",
    need: "Eine Operation am Ohr",
    look: { coat: "#3f3a55", shade: "#28233c", belly: "#c98d5b", ears: "spitz", marking: "maske" },
  },
  {
    id: "pamuk",
    name: "Pamuk",
    species: "katze",
    traits: ["ruhig", "verschmust"],
    story: "Pamuk heißt Baumwolle, und so fühlt sie sich auch an. Sie sucht die wärmste Stelle und bleibt dort.",
    need: "Ein Zuhause",
    look: { coat: "#ffffff", shade: "#d9d2e6", belly: "#ffffff", ears: "spitz", marking: "keine" },
  },
];

/** The two ways to help the 2023 site had buttons for. */
export const helps = [
  { id: "pate", name: "Pate werden", description: "dauerhaft helfen" },
  { id: "futter", name: "Futter spenden", description: "einmal helfen" },
] as const;

/** The goals of the project, after the text of the 2023 home page. */
export const goals = [
  { title: "Hunger nehmen", text: "Futter an festen Stellen, damit kein Tier suchen muss." },
  { title: "Schmerzen lindern", text: "Wunden, Operationen und Kastrationen bezahlen." },
  { title: "Ein neues Leben schenken", text: "Ein Zuhause suchen, für alle, die eines wollen." },
] as const;
