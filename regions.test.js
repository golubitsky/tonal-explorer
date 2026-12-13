import { test } from "vitest";
import assert from "node:assert/strict";

import { regions, twoFiveOnes } from "./regions.js";
import { twoFiveOne } from "./twoFiveOnes.js";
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

test("C# major has six tonal regions", () => {
  assert.deepEqual(regions(NOTES.C.sharp, MODES.major), {
    tonic: { tonic: NOTES.C.sharp, mode: MODES.major },
    relativeMinor: { tonic: NOTES.A.sharp, mode: MODES.minor },
    dominant: { tonic: NOTES.G.sharp, mode: MODES.major },
    dominantRelativeMinor: { tonic: NOTES.E.sharp, mode: MODES.minor },
    subdominant: { tonic: NOTES.F.sharp, mode: MODES.major },
    subdominantRelativeMinor: { tonic: NOTES.D.sharp, mode: MODES.minor },
  });
});

test("G major has six tonal regions", () => {
  assert.deepEqual(regions(NOTES.G, MODES.major), {
    tonic: { tonic: NOTES.G, mode: MODES.major },
    relativeMinor: { tonic: NOTES.E, mode: MODES.minor },
    dominant: { tonic: NOTES.D, mode: MODES.major },
    dominantRelativeMinor: { tonic: NOTES.B, mode: MODES.minor },
    subdominant: { tonic: NOTES.C, mode: MODES.major },
    subdominantRelativeMinor: { tonic: NOTES.A, mode: MODES.minor },
  });
});

test("C♭ major has six tonal regions", () => {
  assert.deepEqual(regions(NOTES.C.flat, MODES.major), {
    tonic: { tonic: NOTES.C.flat, mode: MODES.major },
    relativeMinor: { tonic: NOTES.A.flat, mode: MODES.minor },
    dominant: { tonic: NOTES.G.flat, mode: MODES.major },
    dominantRelativeMinor: { tonic: NOTES.E.flat, mode: MODES.minor },
    subdominant: { tonic: NOTES.F.flat, mode: MODES.major },
    subdominantRelativeMinor: { tonic: NOTES.D.flat, mode: MODES.minor },
  });
});

test("B flat major has six tonal regions", () => {
  assert.deepEqual(regions(NOTES.B.flat, MODES.major), {
    tonic: { tonic: NOTES.B.flat, mode: MODES.major },
    relativeMinor: { tonic: NOTES.G, mode: MODES.minor },
    dominant: { tonic: NOTES.F, mode: MODES.major },
    dominantRelativeMinor: { tonic: NOTES.D, mode: MODES.minor },
    subdominant: { tonic: NOTES.E.flat, mode: MODES.major },
    subdominantRelativeMinor: { tonic: NOTES.C, mode: MODES.minor },
  });
});

test("Unknown keys return no tonal regions", () => {
  assert.deepEqual(regions("unknown", MODES.major), {});
});

test("C major has a ii-V-I for each of its six tonal regions", () => {
  const actual = twoFiveOnes(regions(NOTES.C, MODES.major));

  assert.deepEqual(actual, {
    tonic: twoFiveOne(NOTES.C, MODES.major),
    relativeMinor: twoFiveOne(NOTES.A, MODES.minor),
    dominant: twoFiveOne(NOTES.G, MODES.major),
    dominantRelativeMinor: twoFiveOne(NOTES.E, MODES.minor),
    subdominant: twoFiveOne(NOTES.F, MODES.major),
    subdominantRelativeMinor: twoFiveOne(NOTES.D, MODES.minor),
  });
});

test("C# major has a ii-V-I for each of its six tonal regions", () => {
  const actual = twoFiveOnes(regions(NOTES.C.sharp, MODES.major));

  assert.deepEqual(actual, {
    tonic: twoFiveOne(NOTES.C.sharp, MODES.major),
    relativeMinor: twoFiveOne(NOTES.A.sharp, MODES.minor),
    dominant: twoFiveOne(NOTES.G.sharp, MODES.major),
    dominantRelativeMinor: twoFiveOne(NOTES.E.sharp, MODES.minor),
    subdominant: twoFiveOne(NOTES.F.sharp, MODES.major),
    subdominantRelativeMinor: twoFiveOne(NOTES.D.sharp, MODES.minor),
  });
});

test("C♭ major has a ii-V-I for each of its six tonal regions", () => {
  const actual = twoFiveOnes(regions(NOTES.C.flat, MODES.major));

  assert.deepEqual(actual, {
    tonic: twoFiveOne(NOTES.C.flat, MODES.major),
    relativeMinor: twoFiveOne(NOTES.A.flat, MODES.minor),
    dominant: twoFiveOne(NOTES.G.flat, MODES.major),
    dominantRelativeMinor: twoFiveOne(NOTES.E.flat, MODES.minor),
    subdominant: twoFiveOne(NOTES.F.flat, MODES.major),
    subdominantRelativeMinor: twoFiveOne(NOTES.D.flat, MODES.minor),
  });
});
