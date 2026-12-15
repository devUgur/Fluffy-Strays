import assert from "node:assert/strict";
import { test } from "node:test";

import { strays, TRAITS } from "../src/content/site.ts";
import { listed, whoWakesUp } from "../src/lib/match.ts";

test("the content is complete: unique ids, known traits, a story and a need", () => {
  assert.equal(new Set(strays.map((stray) => stray.id)).size, strays.length);
  for (const stray of strays) {
    assert.ok(stray.story && stray.need, stray.id);
    assert.ok(stray.traits.length && stray.traits.every((trait) => TRAITS.includes(trait)), stray.id);
  }
});

test("without a wish everyone is awake", () => {
  assert.deepEqual(whoWakesUp(strays, { species: null, traits: [] }), { exact: true, awake: strays.map((stray) => stray.id) });
});

test("species and traits narrow down, all traits count", () => {
  assert.deepEqual(whoWakesUp(strays, { species: "hund", traits: [] }).awake, ["tosun", "lula", "anne"]);
  assert.deepEqual(whoWakesUp(strays, { species: "katze", traits: ["ruhig", "verschmust"] }), { exact: true, awake: ["pamuk"] });
});

test("a wish nobody meets wakes the closest ones and says so", () => {
  const { exact, awake } = whoWakesUp(strays, { species: "hund", traits: ["ruhig", "verspielt"] });
  assert.equal(exact, false);
  assert.deepEqual(awake, ["tosun", "lula", "anne"]);
});

test("every possible wish wakes someone", () => {
  for (const species of [null, "katze", "hund"] as const) {
    for (let mask = 0; mask < 2 ** TRAITS.length; mask += 1) {
      const traits = TRAITS.filter((_, index) => mask & (1 << index));
      assert.ok(whoWakesUp(strays, { species, traits }).awake.length, `${species} ${traits.join()}`);
    }
  }
});

test("names read as a sentence", () => {
  assert.equal(listed(["Duman"]), "Duman");
  assert.equal(listed(["Duman", "Anne", "Pamuk"]), "Duman, Anne und Pamuk");
});
