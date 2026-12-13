import { test } from "vitest";
import assert from "node:assert/strict";

import { twoFiveOne } from "./twoFiveOnes.js";
import { CHORDS } from "./chords.js";
import { NOTES } from "./notes.js";
import { QUALITIES } from "./qualities.js";

const majorCases = [
  {
    name: "C major",
    root: NOTES.C,
    quality: QUALITIES.major,
    expected: [CHORDS.D.minor7, CHORDS.G.dominant7, CHORDS.C.major7],
  },
  {
    name: "C# major",
    root: NOTES.C.sharp,
    quality: QUALITIES.major,
    expected: [
      CHORDS.D.sharp.minor7,
      CHORDS.G.sharp.dominant7,
      CHORDS.C.sharp.major7,
    ],
  },
  {
    name: "Db major",
    root: NOTES.D.flat,
    quality: QUALITIES.major,
    expected: [
      CHORDS.E.flat.minor7,
      CHORDS.A.flat.dominant7,
      CHORDS.D.flat.major7,
    ],
  },
  {
    name: "D major",
    root: NOTES.D,
    quality: QUALITIES.major,
    expected: [CHORDS.E.minor7, CHORDS.A.dominant7, CHORDS.D.major7],
  },
  {
    name: "D# major",
    root: NOTES.D.sharp,
    quality: QUALITIES.major,
    expected: [
      CHORDS.E.sharp.minor7,
      CHORDS.A.sharp.dominant7,
      CHORDS.D.sharp.major7,
    ],
  },
  {
    name: "Eb major",
    root: NOTES.E.flat,
    quality: QUALITIES.major,
    expected: [CHORDS.F.minor7, CHORDS.B.flat.dominant7, CHORDS.E.flat.major7],
  },
  {
    name: "E major",
    root: NOTES.E,
    quality: QUALITIES.major,
    expected: [CHORDS.F.sharp.minor7, CHORDS.B.dominant7, CHORDS.E.major7],
  },
  {
    name: "F major",
    root: NOTES.F,
    quality: QUALITIES.major,
    expected: [CHORDS.G.minor7, CHORDS.C.dominant7, CHORDS.F.major7],
  },
  {
    name: "F# major",
    root: NOTES.F.sharp,
    quality: QUALITIES.major,
    expected: [
      CHORDS.G.sharp.minor7,
      CHORDS.C.sharp.dominant7,
      CHORDS.F.sharp.major7,
    ],
  },
  {
    name: "Gb major",
    root: NOTES.G.flat,
    quality: QUALITIES.major,
    expected: [
      CHORDS.A.flat.minor7,
      CHORDS.D.flat.dominant7,
      CHORDS.G.flat.major7,
    ],
  },
  {
    name: "G major",
    root: NOTES.G,
    quality: QUALITIES.major,
    expected: [CHORDS.A.minor7, CHORDS.D.dominant7, CHORDS.G.major7],
  },
  {
    name: "G# major",
    root: NOTES.G.sharp,
    quality: QUALITIES.major,
    expected: [
      CHORDS.A.sharp.minor7,
      CHORDS.D.sharp.dominant7,
      CHORDS.G.sharp.major7,
    ],
  },
  {
    name: "Ab major",
    root: NOTES.A.flat,
    quality: QUALITIES.major,
    expected: [
      CHORDS.B.flat.minor7,
      CHORDS.E.flat.dominant7,
      CHORDS.A.flat.major7,
    ],
  },
  {
    name: "A major",
    root: NOTES.A,
    quality: QUALITIES.major,
    expected: [CHORDS.B.minor7, CHORDS.E.dominant7, CHORDS.A.major7],
  },
  {
    name: "A# major",
    root: NOTES.A.sharp,
    quality: QUALITIES.major,
    expected: [
      CHORDS.B.sharp.minor7,
      CHORDS.E.sharp.dominant7,
      CHORDS.A.sharp.major7,
    ],
  },
  {
    name: "Bb major",
    root: NOTES.B.flat,
    quality: QUALITIES.major,
    expected: [CHORDS.C.minor7, CHORDS.F.dominant7, CHORDS.B.flat.major7],
  },
  {
    name: "B major",
    root: NOTES.B,
    quality: QUALITIES.major,
    expected: [
      CHORDS.C.sharp.minor7,
      CHORDS.F.sharp.dominant7,
      CHORDS.B.major7,
    ],
  },
];

const minorCases = [
  {
    name: "C minor",
    root: NOTES.C,
    quality: QUALITIES.minor,
    expected: [CHORDS.D.halfDiminished7, CHORDS.G.dominant7, CHORDS.C.minor7],
  },
  {
    name: "C# minor",
    root: NOTES.C.sharp,
    quality: QUALITIES.minor,
    expected: [
      CHORDS.D.sharp.halfDiminished7,
      CHORDS.G.sharp.dominant7,
      CHORDS.C.sharp.minor7,
    ],
  },
  {
    name: "Db minor",
    root: NOTES.D.flat,
    quality: QUALITIES.minor,
    expected: [
      CHORDS.E.flat.halfDiminished7,
      CHORDS.A.flat.dominant7,
      CHORDS.D.flat.minor7,
    ],
  },
  {
    name: "D minor",
    root: NOTES.D,
    quality: QUALITIES.minor,
    expected: [CHORDS.E.halfDiminished7, CHORDS.A.dominant7, CHORDS.D.minor7],
  },
  {
    name: "D# minor",
    root: NOTES.D.sharp,
    quality: QUALITIES.minor,
    expected: [
      CHORDS.E.sharp.halfDiminished7,
      CHORDS.A.sharp.dominant7,
      CHORDS.D.sharp.minor7,
    ],
  },
  {
    name: "Eb minor",
    root: NOTES.E.flat,
    quality: QUALITIES.minor,
    expected: [
      CHORDS.F.halfDiminished7,
      CHORDS.B.flat.dominant7,
      CHORDS.E.flat.minor7,
    ],
  },
  {
    name: "E minor",
    root: NOTES.E,
    quality: QUALITIES.minor,
    expected: [
      CHORDS.F.sharp.halfDiminished7,
      CHORDS.B.dominant7,
      CHORDS.E.minor7,
    ],
  },
  {
    name: "F minor",
    root: NOTES.F,
    quality: QUALITIES.minor,
    expected: [CHORDS.G.halfDiminished7, CHORDS.C.dominant7, CHORDS.F.minor7],
  },
  {
    name: "F# minor",
    root: NOTES.F.sharp,
    quality: QUALITIES.minor,
    expected: [
      CHORDS.G.sharp.halfDiminished7,
      CHORDS.C.sharp.dominant7,
      CHORDS.F.sharp.minor7,
    ],
  },
  {
    name: "Gb minor",
    root: NOTES.G.flat,
    quality: QUALITIES.minor,
    expected: [
      CHORDS.A.flat.halfDiminished7,
      CHORDS.D.flat.dominant7,
      CHORDS.G.flat.minor7,
    ],
  },
  {
    name: "G minor",
    root: NOTES.G,
    quality: QUALITIES.minor,
    expected: [CHORDS.A.halfDiminished7, CHORDS.D.dominant7, CHORDS.G.minor7],
  },
  {
    name: "G# minor",
    root: NOTES.G.sharp,
    quality: QUALITIES.minor,
    expected: [
      CHORDS.A.sharp.halfDiminished7,
      CHORDS.D.sharp.dominant7,
      CHORDS.G.sharp.minor7,
    ],
  },
  {
    name: "Ab minor",
    root: NOTES.A.flat,
    quality: QUALITIES.minor,
    expected: [
      CHORDS.B.flat.halfDiminished7,
      CHORDS.E.flat.dominant7,
      CHORDS.A.flat.minor7,
    ],
  },
  {
    name: "A minor",
    root: NOTES.A,
    quality: QUALITIES.minor,
    expected: [CHORDS.B.halfDiminished7, CHORDS.E.dominant7, CHORDS.A.minor7],
  },
  {
    name: "A# minor",
    root: NOTES.A.sharp,
    quality: QUALITIES.minor,
    expected: [
      CHORDS.B.sharp.halfDiminished7,
      CHORDS.E.sharp.dominant7,
      CHORDS.A.sharp.minor7,
    ],
  },
  {
    name: "Bb minor",
    root: NOTES.B.flat,
    quality: QUALITIES.minor,
    expected: [
      CHORDS.C.halfDiminished7,
      CHORDS.F.dominant7,
      CHORDS.B.flat.minor7,
    ],
  },
  {
    name: "B minor",
    root: NOTES.B,
    quality: QUALITIES.minor,
    expected: [
      CHORDS.C.sharp.halfDiminished7,
      CHORDS.F.sharp.dominant7,
      CHORDS.B.minor7,
    ],
  },
];

for (const { name, root, quality, expected } of majorCases) {
  test(`${name} ii-V-I`, () => {
    assert.deepEqual(twoFiveOne(root, quality), expected);
  });
}

for (const { name, root, quality, expected } of minorCases) {
  test(`${name} ii-V-i`, () => {
    assert.deepEqual(twoFiveOne(root, quality), expected);
  });
}
