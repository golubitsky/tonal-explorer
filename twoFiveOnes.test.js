import { test } from "vitest";
import assert from "node:assert/strict";

import { twoFiveOne } from "./twoFiveOnes.js";
import { CHORDS } from "./chords.js";
import { NOTES } from "./notes.js";
import { MODES } from "./modes.js";

const majorCases = [
  {
    name: "C major",
    root: NOTES.C,
    mode: MODES.major,
    expected: [CHORDS.D.minor7, CHORDS.G.dominant7, CHORDS.C.major7],
  },
  {
    name: "C# major",
    root: NOTES.C.sharp,
    mode: MODES.major,
    expected: [
      CHORDS.D.sharp.minor7,
      CHORDS.G.sharp.dominant7,
      CHORDS.C.sharp.major7,
    ],
  },
  {
    name: "Db major",
    root: NOTES.D.flat,
    mode: MODES.major,
    expected: [
      CHORDS.E.flat.minor7,
      CHORDS.A.flat.dominant7,
      CHORDS.D.flat.major7,
    ],
  },
  {
    name: "D major",
    root: NOTES.D,
    mode: MODES.major,
    expected: [CHORDS.E.minor7, CHORDS.A.dominant7, CHORDS.D.major7],
  },
  {
    name: "D# major",
    root: NOTES.D.sharp,
    mode: MODES.major,
    expected: [
      CHORDS.E.sharp.minor7,
      CHORDS.A.sharp.dominant7,
      CHORDS.D.sharp.major7,
    ],
  },
  {
    name: "Eb major",
    root: NOTES.E.flat,
    mode: MODES.major,
    expected: [CHORDS.F.minor7, CHORDS.B.flat.dominant7, CHORDS.E.flat.major7],
  },
  {
    name: "E major",
    root: NOTES.E,
    mode: MODES.major,
    expected: [CHORDS.F.sharp.minor7, CHORDS.B.dominant7, CHORDS.E.major7],
  },
  {
    name: "E# major",
    root: NOTES.E.sharp,
    mode: MODES.major,
    expected: [
      CHORDS.F.doubleSharp.minor7,
      CHORDS.B.sharp.dominant7,
      CHORDS.E.sharp.major7,
    ],
  },
  {
    name: "F major",
    root: NOTES.F,
    mode: MODES.major,
    expected: [CHORDS.G.minor7, CHORDS.C.dominant7, CHORDS.F.major7],
  },
  {
    name: "F# major",
    root: NOTES.F.sharp,
    mode: MODES.major,
    expected: [
      CHORDS.G.sharp.minor7,
      CHORDS.C.sharp.dominant7,
      CHORDS.F.sharp.major7,
    ],
  },
  {
    name: "Gb major",
    root: NOTES.G.flat,
    mode: MODES.major,
    expected: [
      CHORDS.A.flat.minor7,
      CHORDS.D.flat.dominant7,
      CHORDS.G.flat.major7,
    ],
  },
  {
    name: "G major",
    root: NOTES.G,
    mode: MODES.major,
    expected: [CHORDS.A.minor7, CHORDS.D.dominant7, CHORDS.G.major7],
  },
  {
    name: "G# major",
    root: NOTES.G.sharp,
    mode: MODES.major,
    expected: [
      CHORDS.A.sharp.minor7,
      CHORDS.D.sharp.dominant7,
      CHORDS.G.sharp.major7,
    ],
  },
  {
    name: "Ab major",
    root: NOTES.A.flat,
    mode: MODES.major,
    expected: [
      CHORDS.B.flat.minor7,
      CHORDS.E.flat.dominant7,
      CHORDS.A.flat.major7,
    ],
  },
  {
    name: "A major",
    root: NOTES.A,
    mode: MODES.major,
    expected: [CHORDS.B.minor7, CHORDS.E.dominant7, CHORDS.A.major7],
  },
  {
    name: "A# major",
    root: NOTES.A.sharp,
    mode: MODES.major,
    expected: [
      CHORDS.B.sharp.minor7,
      CHORDS.E.sharp.dominant7,
      CHORDS.A.sharp.major7,
    ],
  },
  {
    name: "Bb major",
    root: NOTES.B.flat,
    mode: MODES.major,
    expected: [CHORDS.C.minor7, CHORDS.F.dominant7, CHORDS.B.flat.major7],
  },
  {
    name: "B major",
    root: NOTES.B,
    mode: MODES.major,
    expected: [
      CHORDS.C.sharp.minor7,
      CHORDS.F.sharp.dominant7,
      CHORDS.B.major7,
    ],
  },
  {
    name: "Cb major",
    root: NOTES.C.flat,
    mode: MODES.major,
    expected: [
      CHORDS.D.flat.minor7,
      CHORDS.G.flat.dominant7,
      CHORDS.C.flat.major7,
    ],
  },
  {
    name: "Fb major",
    root: NOTES.F.flat,
    mode: MODES.major,
    expected: [
      CHORDS.G.flat.minor7,
      CHORDS.C.flat.dominant7,
      CHORDS.F.flat.major7,
    ],
  },
];

const minorCases = [
  {
    name: "C minor",
    root: NOTES.C,
    mode: MODES.minor,
    expected: [CHORDS.D.halfDiminished7, CHORDS.G.dominant7, CHORDS.C.minor7],
  },
  {
    name: "C# minor",
    root: NOTES.C.sharp,
    mode: MODES.minor,
    expected: [
      CHORDS.D.sharp.halfDiminished7,
      CHORDS.G.sharp.dominant7,
      CHORDS.C.sharp.minor7,
    ],
  },
  {
    name: "Db minor",
    root: NOTES.D.flat,
    mode: MODES.minor,
    expected: [
      CHORDS.E.flat.halfDiminished7,
      CHORDS.A.flat.dominant7,
      CHORDS.D.flat.minor7,
    ],
  },
  {
    name: "D minor",
    root: NOTES.D,
    mode: MODES.minor,
    expected: [CHORDS.E.halfDiminished7, CHORDS.A.dominant7, CHORDS.D.minor7],
  },
  {
    name: "D# minor",
    root: NOTES.D.sharp,
    mode: MODES.minor,
    expected: [
      CHORDS.E.sharp.halfDiminished7,
      CHORDS.A.sharp.dominant7,
      CHORDS.D.sharp.minor7,
    ],
  },
  {
    name: "Eb minor",
    root: NOTES.E.flat,
    mode: MODES.minor,
    expected: [
      CHORDS.F.halfDiminished7,
      CHORDS.B.flat.dominant7,
      CHORDS.E.flat.minor7,
    ],
  },
  {
    name: "E minor",
    root: NOTES.E,
    mode: MODES.minor,
    expected: [
      CHORDS.F.sharp.halfDiminished7,
      CHORDS.B.dominant7,
      CHORDS.E.minor7,
    ],
  },
  {
    name: "E# minor",
    root: NOTES.E.sharp,
    mode: MODES.minor,
    expected: [
      CHORDS.F.doubleSharp.halfDiminished7,
      CHORDS.B.sharp.dominant7,
      CHORDS.E.sharp.minor7,
    ],
  },
  {
    name: "F minor",
    root: NOTES.F,
    mode: MODES.minor,
    expected: [CHORDS.G.halfDiminished7, CHORDS.C.dominant7, CHORDS.F.minor7],
  },
  {
    name: "F# minor",
    root: NOTES.F.sharp,
    mode: MODES.minor,
    expected: [
      CHORDS.G.sharp.halfDiminished7,
      CHORDS.C.sharp.dominant7,
      CHORDS.F.sharp.minor7,
    ],
  },
  {
    name: "Gb minor",
    root: NOTES.G.flat,
    mode: MODES.minor,
    expected: [
      CHORDS.A.flat.halfDiminished7,
      CHORDS.D.flat.dominant7,
      CHORDS.G.flat.minor7,
    ],
  },
  {
    name: "G minor",
    root: NOTES.G,
    mode: MODES.minor,
    expected: [CHORDS.A.halfDiminished7, CHORDS.D.dominant7, CHORDS.G.minor7],
  },
  {
    name: "G# minor",
    root: NOTES.G.sharp,
    mode: MODES.minor,
    expected: [
      CHORDS.A.sharp.halfDiminished7,
      CHORDS.D.sharp.dominant7,
      CHORDS.G.sharp.minor7,
    ],
  },
  {
    name: "Ab minor",
    root: NOTES.A.flat,
    mode: MODES.minor,
    expected: [
      CHORDS.B.flat.halfDiminished7,
      CHORDS.E.flat.dominant7,
      CHORDS.A.flat.minor7,
    ],
  },
  {
    name: "A minor",
    root: NOTES.A,
    mode: MODES.minor,
    expected: [CHORDS.B.halfDiminished7, CHORDS.E.dominant7, CHORDS.A.minor7],
  },
  {
    name: "A# minor",
    root: NOTES.A.sharp,
    mode: MODES.minor,
    expected: [
      CHORDS.B.sharp.halfDiminished7,
      CHORDS.E.sharp.dominant7,
      CHORDS.A.sharp.minor7,
    ],
  },
  {
    name: "Bb minor",
    root: NOTES.B.flat,
    mode: MODES.minor,
    expected: [
      CHORDS.C.halfDiminished7,
      CHORDS.F.dominant7,
      CHORDS.B.flat.minor7,
    ],
  },
  {
    name: "B minor",
    root: NOTES.B,
    mode: MODES.minor,
    expected: [
      CHORDS.C.sharp.halfDiminished7,
      CHORDS.F.sharp.dominant7,
      CHORDS.B.minor7,
    ],
  },
];

for (const { name, root, mode, expected } of majorCases) {
  test(`${name} ii-V-I`, () => {
    assert.deepEqual(twoFiveOne(root, mode), expected);
  });
}

for (const { name, root, mode, expected } of minorCases) {
  test(`${name} ii-V-i`, () => {
    assert.deepEqual(twoFiveOne(root, mode), expected);
  });
}
