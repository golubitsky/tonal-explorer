import { test } from "vitest";
import assert from "node:assert/strict";

import { regions, outgoingEdges } from "./regions.js";

// test("C major is defined", () => {
//   assert.deepEqual(regions["c-major"], {
//     tonic: "C",
//     mode: "major",
//   });
// });

test("C major has five outgoing relationships", () => {
  const actual = outgoingEdges("c-major").map((edge) => [edge.to, edge.type]);

  assert.deepEqual(actual, [
    ["a-minor", "relative-minor"],
    ["g-major", "dominant"],
    ["e-minor", "dominant-relative-minor"],
    ["f-major", "subdominant"],
    ["d-minor", "subdominant-relative-minor"],
  ]);
});

test("A minor has five outgoing relationships", () => {
  assert.equal(outgoingEdges("a-minor").length, 5);
});

test("Unknown regions have no outgoing edges", () => {
  assert.deepEqual(outgoingEdges("unknown"), []);
});
