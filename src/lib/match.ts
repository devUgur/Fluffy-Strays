import type { Species, Stray, Trait } from "../content/site.ts";

export interface Wish {
  species: Species | null;
  traits: readonly Trait[];
}

/**
 * Who wakes up for a wish. An animal fits when it is of the species and has every trait. If none does, the ones
 * sharing the most traits wake up instead, and `exact` says so: the wall never stays asleep without a reason.
 */
export function whoWakesUp(strays: readonly Stray[], wish: Wish): { exact: boolean; awake: string[] } {
  const scored = strays
    .filter((stray) => !wish.species || stray.species === wish.species)
    .map((stray) => ({ id: stray.id, shared: wish.traits.filter((trait) => stray.traits.includes(trait)).length }));
  const best = Math.max(0, ...scored.map((entry) => entry.shared));
  return { exact: best === wish.traits.length, awake: scored.filter((entry) => entry.shared === best && (best > 0 || !wish.traits.length)).map((entry) => entry.id) };
}

/** "Duman", "Duman und Pamuk", "Duman, Anne und Pamuk" */
export const listed = (names: readonly string[]): string => (names.length < 2 ? (names[0] ?? "") : `${names.slice(0, -1).join(", ")} und ${names.at(-1)}`);
