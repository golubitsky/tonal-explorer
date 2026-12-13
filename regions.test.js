import { test } from "vitest";
import assert from "node:assert/strict";

import { regions } from "./regions.js";
import { NOTES } from "./notes.js";
import { MODES } from "./modes.js";

test("C major has six tonal regions", () => {
  assert.deepEqual(regions(NOTES.C, MODES.major), {
    tonic: { tonic: NOTES.C, mode: MODES.major },
    relativeMinor: { tonic: NOTES.A, mode: MODES.minor },
    dominant: { tonic: NOTES.G, mode: MODES.major },
    dominantRelativeMinor: { tonic: NOTES.E, mode: MODES.minor },
    subdominant: { tonic: NOTES.F, mode: MODES.major },
    subdominantRelativeMinor: { tonic: NOTES.D, mode: MODES.minor },
  });
});

test("Unknown keys return no tonal regions", () => {
  assert.deepEqual(regions("unknown", MODES.major), {});
});
