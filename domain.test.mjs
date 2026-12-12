import test from "node:test";
import assert from "node:assert/strict";
import { normalize, target, record, toggleFavorite } from "./src/domain.ts";
test("Romanian search with and without diacritics", () => {
  assert.equal(normalize("  SOȚIA de conveniență "), "sotia de convenienta");
  assert.equal(normalize("Moştenitoarea"), normalize("Moștenitoarea"));
});
test("selection, autoplay and deep links respect episode boundaries", () => {
  const episodes = [{ premium: false }, { premium: true }];
  assert.equal(target(episodes, 0), episodes[0]);
  assert.equal(target(episodes, 1), "locked");
  assert.equal(target(episodes, 2), "missing");
  assert.equal(target(episodes, -1), "missing");
});
test("resume time stays inside the demo", () => {
  assert.equal(record(undefined, "a", 12, 8).time, 8);
  assert.equal(record(undefined, "a", -3, 8).time, 0);
});
test("completion survives storage round trip and replay", () => {
  const done = record(undefined, "a", 8, 8, true);
  assert.equal(done.time, 0);
  const again = record(JSON.parse(JSON.stringify(done)), "a", 8, 8, true);
  assert.deepEqual(record(again, "b", 2, 8).completed, ["a"]);
});
test("saved titles toggle after serialization", () => {
  const saved = toggleFavorite([], "a");
  assert.deepEqual(saved, ["a"]);
  assert.deepEqual(toggleFavorite(JSON.parse(JSON.stringify(saved)), "a"), []);
});
