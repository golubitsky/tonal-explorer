import { test } from "vitest";
import assert from "node:assert/strict";

import { tonalRegions, twoFiveOnes } from "./regions.js";
import { twoFiveOne } from "./twoFiveOnes.js";
import { NOTES } from "./notes.js";
import { MODES } from "./modes.js";

test("C major has six tonal regions", () => {
  assert.deepEqual(tonalRegions(NOTES.C, MODES.major), {
    tonic: { tonic: NOTES.C, mode: MODES.major },
    relativeMinor: { tonic: NOTES.A, mode: MODES.minor },
    dominant: { tonic: NOTES.G, mode: MODES.major },
    dominantRelativeMinor: { tonic: NOTES.E, mode: MODES.minor },
    subdominant: { tonic: NOTES.F, mode: MODES.major },
    subdominantRelativeMinor: { tonic: NOTES.D, mode: MODES.minor },
  });
});

test("C# major has six tonal regions", () => {
  assert.deepEqual(tonalRegions(NOTES.C.sharp, MODES.major), {
    tonic: { tonic: NOTES.C.sharp, mode: MODES.major },
    relativeMinor: { tonic: NOTES.A.sharp, mode: MODES.minor },
    dominant: { tonic: NOTES.G.sharp, mode: MODES.major },
    dominantRelativeMinor: { tonic: NOTES.E.sharp, mode: MODES.minor },
    subdominant: { tonic: NOTES.F.sharp, mode: MODES.major },
    subdominantRelativeMinor: { tonic: NOTES.D.sharp, mode: MODES.minor },
  });
});

test("G major has six tonal regions", () => {
  assert.deepEqual(tonalRegions(NOTES.G, MODES.major), {
    tonic: { tonic: NOTES.G, mode: MODES.major },
    relativeMinor: { tonic: NOTES.E, mode: MODES.minor },
    dominant: { tonic: NOTES.D, mode: MODES.major },
    dominantRelativeMinor: { tonic: NOTES.B, mode: MODES.minor },
    subdominant: { tonic: NOTES.C, mode: MODES.major },
    subdominantRelativeMinor: { tonic: NOTES.A, mode: MODES.minor },
  });
});

test("C♭ major has six tonal regions", () => {
  assert.deepEqual(tonalRegions(NOTES.C.flat, MODES.major), {
    tonic: { tonic: NOTES.C.flat, mode: MODES.major },
    relativeMinor: { tonic: NOTES.A.flat, mode: MODES.minor },
    dominant: { tonic: NOTES.G.flat, mode: MODES.major },
    dominantRelativeMinor: { tonic: NOTES.E.flat, mode: MODES.minor },
    subdominant: { tonic: NOTES.F.flat, mode: MODES.major },
    subdominantRelativeMinor: { tonic: NOTES.D.flat, mode: MODES.minor },
  });
});

test("B flat major has six tonal regions", () => {
  assert.deepEqual(tonalRegions(NOTES.B.flat, MODES.major), {
    tonic: { tonic: NOTES.B.flat, mode: MODES.major },
    relativeMinor: { tonic: NOTES.G, mode: MODES.minor },
    dominant: { tonic: NOTES.F, mode: MODES.major },
    dominantRelativeMinor: { tonic: NOTES.D, mode: MODES.minor },
    subdominant: { tonic: NOTES.E.flat, mode: MODES.major },
    subdominantRelativeMinor: { tonic: NOTES.C, mode: MODES.minor },
  });
});

test("A minor has six tonal regions", () => {
  assert.deepEqual(tonalRegions(NOTES.A, MODES.minor), {
    tonic: { tonic: NOTES.A, mode: MODES.minor },
    parallelMajor: { tonic: NOTES.A, mode: MODES.major },
    relativeMajor: { tonic: NOTES.C, mode: MODES.major },
    minorSubdominant: { tonic: NOTES.D, mode: MODES.minor },
    minorFive: { tonic: NOTES.E, mode: MODES.minor },
    dominant: { tonic: NOTES.E, mode: MODES.major },
  });
});

test("C# minor has six tonal regions", () => {
  assert.deepEqual(tonalRegions(NOTES.C.sharp, MODES.minor), {
    tonic: { tonic: NOTES.C.sharp, mode: MODES.minor },
    parallelMajor: { tonic: NOTES.C.sharp, mode: MODES.major },
    relativeMajor: { tonic: NOTES.E, mode: MODES.major },
    minorSubdominant: { tonic: NOTES.F.sharp, mode: MODES.minor },
    minorFive: { tonic: NOTES.G.sharp, mode: MODES.minor },
    dominant: { tonic: NOTES.G.sharp, mode: MODES.major },
  });
});

test("G minor has six tonal regions", () => {
  assert.deepEqual(tonalRegions(NOTES.G, MODES.minor), {
    tonic: { tonic: NOTES.G, mode: MODES.minor },
    parallelMajor: { tonic: NOTES.G, mode: MODES.major },
    relativeMajor: { tonic: NOTES.B.flat, mode: MODES.major },
    minorSubdominant: { tonic: NOTES.C, mode: MODES.minor },
    minorFive: { tonic: NOTES.D, mode: MODES.minor },
    dominant: { tonic: NOTES.D, mode: MODES.major },
  });
});

test("C minor has six tonal regions", () => {
  assert.deepEqual(tonalRegions(NOTES.C, MODES.minor), {
    tonic: { tonic: NOTES.C, mode: MODES.minor },
    parallelMajor: { tonic: NOTES.C, mode: MODES.major },
    relativeMajor: { tonic: NOTES.E.flat, mode: MODES.major },
    minorSubdominant: { tonic: NOTES.F, mode: MODES.minor },
    minorFive: { tonic: NOTES.G, mode: MODES.minor },
    dominant: { tonic: NOTES.G, mode: MODES.major },
  });
});

test("B♭ minor has six tonal regions", () => {
  assert.deepEqual(tonalRegions(NOTES.B.flat, MODES.minor), {
    tonic: { tonic: NOTES.B.flat, mode: MODES.minor },
    parallelMajor: { tonic: NOTES.B.flat, mode: MODES.major },
    relativeMajor: { tonic: NOTES.D.flat, mode: MODES.major },
    minorSubdominant: { tonic: NOTES.E.flat, mode: MODES.minor },
    minorFive: { tonic: NOTES.F, mode: MODES.minor },
    dominant: { tonic: NOTES.F, mode: MODES.major },
  });
});

const majorKeyCases = [
  {
    name: "C major",
    root: NOTES.C,
    expected: {
      tonic: NOTES.C,
      relativeMinor: NOTES.A,
      dominant: NOTES.G,
      dominantRelativeMinor: NOTES.E,
      subdominant: NOTES.F,
      subdominantRelativeMinor: NOTES.D,
    },
  },
  {
    name: "C# major",
    root: NOTES.C.sharp,
    expected: {
      tonic: NOTES.C.sharp,
      relativeMinor: NOTES.A.sharp,
      dominant: NOTES.G.sharp,
      dominantRelativeMinor: NOTES.E.sharp,
      subdominant: NOTES.F.sharp,
      subdominantRelativeMinor: NOTES.D.sharp,
    },
  },
  {
    name: "Db major",
    root: NOTES.D.flat,
    expected: {
      tonic: NOTES.D.flat,
      relativeMinor: NOTES.B.flat,
      dominant: NOTES.A.flat,
      dominantRelativeMinor: NOTES.F,
      subdominant: NOTES.G.flat,
      subdominantRelativeMinor: NOTES.E.flat,
    },
  },
  {
    name: "D major",
    root: NOTES.D,
    expected: {
      tonic: NOTES.D,
      relativeMinor: NOTES.B,
      dominant: NOTES.A,
      dominantRelativeMinor: NOTES.F.sharp,
      subdominant: NOTES.G,
      subdominantRelativeMinor: NOTES.E,
    },
  },
  {
    name: "D# major",
    root: NOTES.D.sharp,
    expected: {
      tonic: NOTES.D.sharp,
      relativeMinor: NOTES.B.sharp,
      dominant: NOTES.A.sharp,
      dominantRelativeMinor: NOTES.F.doubleSharp,
      subdominant: NOTES.G.sharp,
      subdominantRelativeMinor: NOTES.E.sharp,
    },
  },
  {
    name: "Eb major",
    root: NOTES.E.flat,
    expected: {
      tonic: NOTES.E.flat,
      relativeMinor: NOTES.C,
      dominant: NOTES.B.flat,
      dominantRelativeMinor: NOTES.G,
      subdominant: NOTES.A.flat,
      subdominantRelativeMinor: NOTES.F,
    },
  },
  {
    name: "E major",
    root: NOTES.E,
    expected: {
      tonic: NOTES.E,
      relativeMinor: NOTES.C.sharp,
      dominant: NOTES.B,
      dominantRelativeMinor: NOTES.G.sharp,
      subdominant: NOTES.A,
      subdominantRelativeMinor: NOTES.F.sharp,
    },
  },
  {
    name: "E# major",
    root: NOTES.E.sharp,
    expected: {
      tonic: NOTES.E.sharp,
      relativeMinor: NOTES.C.doubleSharp,
      dominant: NOTES.B.sharp,
      dominantRelativeMinor: NOTES.G.doubleSharp,
      subdominant: NOTES.A.sharp,
      subdominantRelativeMinor: NOTES.F.doubleSharp,
    },
  },
  {
    name: "Fb major",
    root: NOTES.F.flat,
    expected: {
      tonic: NOTES.F.flat,
      relativeMinor: NOTES.D.flat,
      dominant: NOTES.C.flat,
      dominantRelativeMinor: NOTES.A.flat,
      subdominant: NOTES.B.doubleFlat,
      subdominantRelativeMinor: NOTES.G.flat,
    },
  },
  {
    name: "F major",
    root: NOTES.F,
    expected: {
      tonic: NOTES.F,
      relativeMinor: NOTES.D,
      dominant: NOTES.C,
      dominantRelativeMinor: NOTES.A,
      subdominant: NOTES.B.flat,
      subdominantRelativeMinor: NOTES.G,
    },
  },
  {
    name: "F# major",
    root: NOTES.F.sharp,
    expected: {
      tonic: NOTES.F.sharp,
      relativeMinor: NOTES.D.sharp,
      dominant: NOTES.C.sharp,
      dominantRelativeMinor: NOTES.A.sharp,
      subdominant: NOTES.B,
      subdominantRelativeMinor: NOTES.G.sharp,
    },
  },
  {
    name: "Gb major",
    root: NOTES.G.flat,
    expected: {
      tonic: NOTES.G.flat,
      relativeMinor: NOTES.E.flat,
      dominant: NOTES.D.flat,
      dominantRelativeMinor: NOTES.B.flat,
      subdominant: NOTES.C.flat,
      subdominantRelativeMinor: NOTES.A.flat,
    },
  },
  {
    name: "G major",
    root: NOTES.G,
    expected: {
      tonic: NOTES.G,
      relativeMinor: NOTES.E,
      dominant: NOTES.D,
      dominantRelativeMinor: NOTES.B,
      subdominant: NOTES.C,
      subdominantRelativeMinor: NOTES.A,
    },
  },
  {
    name: "G# major",
    root: NOTES.G.sharp,
    expected: {
      tonic: NOTES.G.sharp,
      relativeMinor: NOTES.E.sharp,
      dominant: NOTES.D.sharp,
      dominantRelativeMinor: NOTES.B.sharp,
      subdominant: NOTES.C.sharp,
      subdominantRelativeMinor: NOTES.A.sharp,
    },
  },
  {
    name: "Ab major",
    root: NOTES.A.flat,
    expected: {
      tonic: NOTES.A.flat,
      relativeMinor: NOTES.F,
      dominant: NOTES.E.flat,
      dominantRelativeMinor: NOTES.C,
      subdominant: NOTES.D.flat,
      subdominantRelativeMinor: NOTES.B.flat,
    },
  },
  {
    name: "A major",
    root: NOTES.A,
    expected: {
      tonic: NOTES.A,
      relativeMinor: NOTES.F.sharp,
      dominant: NOTES.E,
      dominantRelativeMinor: NOTES.C.sharp,
      subdominant: NOTES.D,
      subdominantRelativeMinor: NOTES.B,
    },
  },
  {
    name: "A# major",
    root: NOTES.A.sharp,
    expected: {
      tonic: NOTES.A.sharp,
      relativeMinor: NOTES.F.doubleSharp,
      dominant: NOTES.E.sharp,
      dominantRelativeMinor: NOTES.C.doubleSharp,
      subdominant: NOTES.D.sharp,
      subdominantRelativeMinor: NOTES.B.sharp,
    },
  },
  {
    name: "Bb major",
    root: NOTES.B.flat,
    expected: {
      tonic: NOTES.B.flat,
      relativeMinor: NOTES.G,
      dominant: NOTES.F,
      dominantRelativeMinor: NOTES.D,
      subdominant: NOTES.E.flat,
      subdominantRelativeMinor: NOTES.C,
    },
  },
  {
    name: "B major",
    root: NOTES.B,
    expected: {
      tonic: NOTES.B,
      relativeMinor: NOTES.G.sharp,
      dominant: NOTES.F.sharp,
      dominantRelativeMinor: NOTES.D.sharp,
      subdominant: NOTES.E,
      subdominantRelativeMinor: NOTES.C.sharp,
    },
  },
  {
    name: "Cb major",
    root: NOTES.C.flat,
    expected: {
      tonic: NOTES.C.flat,
      relativeMinor: NOTES.A.flat,
      dominant: NOTES.G.flat,
      dominantRelativeMinor: NOTES.E.flat,
      subdominant: NOTES.F.flat,
      subdominantRelativeMinor: NOTES.D.flat,
    },
  },
  {
    name: "B# major",
    root: NOTES.B.sharp,
    expected: {
      tonic: NOTES.B.sharp,
      relativeMinor: NOTES.G.doubleSharp,
      dominant: NOTES.F.doubleSharp,
      dominantRelativeMinor: NOTES.D.doubleSharp,
      subdominant: NOTES.E.sharp,
      subdominantRelativeMinor: NOTES.C.doubleSharp,
    },
  },
];

for (const { name, root, expected } of majorKeyCases) {
  test(`${name} has six tonal regions`, () => {
    assert.deepEqual(
      tonalRegions(root, MODES.major),
      Object.fromEntries(
        Object.entries(expected).map(([region, tonic]) => [
          region,
          {
            tonic,
            mode: [
              "relativeMinor",
              "dominantRelativeMinor",
              "subdominantRelativeMinor",
            ].includes(region)
              ? MODES.minor
              : MODES.major,
          },
        ]),
      ),
    );
  });
}

const minorKeyCases = [
  {
    name: "C minor",
    root: NOTES.C,
    expected: {
      tonic: NOTES.C,
      parallelMajor: NOTES.C,
      relativeMajor: NOTES.E.flat,
      minorSubdominant: NOTES.F,
      minorFive: NOTES.G,
      dominant: NOTES.G,
    },
  },

  {
    name: "C# minor",
    root: NOTES.C.sharp,
    expected: {
      tonic: NOTES.C.sharp,
      parallelMajor: NOTES.C.sharp,
      relativeMajor: NOTES.E,
      minorSubdominant: NOTES.F.sharp,
      minorFive: NOTES.G.sharp,
      dominant: NOTES.G.sharp,
    },
  },
  {
    name: "Db minor",
    root: NOTES.D.flat,
    expected: {
      tonic: NOTES.D.flat,
      parallelMajor: NOTES.D.flat,
      relativeMajor: NOTES.F.flat,
      minorSubdominant: NOTES.G.flat,
      minorFive: NOTES.A.flat,
      dominant: NOTES.A.flat,
    },
  },
  {
    name: "D minor",
    root: NOTES.D,
    expected: {
      tonic: NOTES.D,
      parallelMajor: NOTES.D,
      relativeMajor: NOTES.F,
      minorSubdominant: NOTES.G,
      minorFive: NOTES.A,
      dominant: NOTES.A,
    },
  },
  {
    name: "D# minor",
    root: NOTES.D.sharp,
    expected: {
      tonic: NOTES.D.sharp,
      parallelMajor: NOTES.D.sharp,
      relativeMajor: NOTES.F.sharp,
      minorSubdominant: NOTES.G.sharp,
      minorFive: NOTES.A.sharp,
      dominant: NOTES.A.sharp,
    },
  },
  {
    name: "Eb minor",
    root: NOTES.E.flat,
    expected: {
      tonic: NOTES.E.flat,
      parallelMajor: NOTES.E.flat,
      relativeMajor: NOTES.G.flat,
      minorSubdominant: NOTES.A.flat,
      minorFive: NOTES.B.flat,
      dominant: NOTES.B.flat,
    },
  },
  {
    name: "E minor",
    root: NOTES.E,
    expected: {
      tonic: NOTES.E,
      parallelMajor: NOTES.E,
      relativeMajor: NOTES.G,
      minorSubdominant: NOTES.A,
      minorFive: NOTES.B,
      dominant: NOTES.B,
    },
  },
  {
    name: "E# minor",
    root: NOTES.E.sharp,
    expected: {
      tonic: NOTES.E.sharp,
      parallelMajor: NOTES.E.sharp,
      relativeMajor: NOTES.G.sharp,
      minorSubdominant: NOTES.A.sharp,
      minorFive: NOTES.B.sharp,
      dominant: NOTES.B.sharp,
    },
  },
  {
    name: "Fb minor",
    root: NOTES.F.flat,
    expected: {
      tonic: NOTES.F.flat,
      parallelMajor: NOTES.F.flat,
      relativeMajor: NOTES.A.doubleFlat,
      minorSubdominant: NOTES.B.doubleFlat,
      minorFive: NOTES.C.flat,
      dominant: NOTES.C.flat,
    },
  },
  {
    name: "F minor",
    root: NOTES.F,
    expected: {
      tonic: NOTES.F,
      parallelMajor: NOTES.F,
      relativeMajor: NOTES.A.flat,
      minorSubdominant: NOTES.B.flat,
      minorFive: NOTES.C,
      dominant: NOTES.C,
    },
  },
  {
    name: "F# minor",
    root: NOTES.F.sharp,
    expected: {
      tonic: NOTES.F.sharp,
      parallelMajor: NOTES.F.sharp,
      relativeMajor: NOTES.A,
      minorSubdominant: NOTES.B,
      minorFive: NOTES.C.sharp,
      dominant: NOTES.C.sharp,
    },
  },
  {
    name: "Gb minor",
    root: NOTES.G.flat,
    expected: {
      tonic: NOTES.G.flat,
      parallelMajor: NOTES.G.flat,
      relativeMajor: NOTES.B.doubleFlat,
      minorSubdominant: NOTES.C.flat,
      minorFive: NOTES.D.flat,
      dominant: NOTES.D.flat,
    },
  },
  {
    name: "G minor",
    root: NOTES.G,
    expected: {
      tonic: NOTES.G,
      parallelMajor: NOTES.G,
      relativeMajor: NOTES.B.flat,
      minorSubdominant: NOTES.C,
      minorFive: NOTES.D,
      dominant: NOTES.D,
    },
  },
  {
    name: "G# minor",
    root: NOTES.G.sharp,
    expected: {
      tonic: NOTES.G.sharp,
      parallelMajor: NOTES.G.sharp,
      relativeMajor: NOTES.B,
      minorSubdominant: NOTES.C.sharp,
      minorFive: NOTES.D.sharp,
      dominant: NOTES.D.sharp,
    },
  },
  {
    name: "Ab minor",
    root: NOTES.A.flat,
    expected: {
      tonic: NOTES.A.flat,
      parallelMajor: NOTES.A.flat,
      relativeMajor: NOTES.C.flat,
      minorSubdominant: NOTES.D.flat,
      minorFive: NOTES.E.flat,
      dominant: NOTES.E.flat,
    },
  },
  {
    name: "A minor",
    root: NOTES.A,
    expected: {
      tonic: NOTES.A,
      parallelMajor: NOTES.A,
      relativeMajor: NOTES.C,
      minorSubdominant: NOTES.D,
      minorFive: NOTES.E,
      dominant: NOTES.E,
    },
  },
  {
    name: "A# minor",
    root: NOTES.A.sharp,
    expected: {
      tonic: NOTES.A.sharp,
      parallelMajor: NOTES.A.sharp,
      relativeMajor: NOTES.C.sharp,
      minorSubdominant: NOTES.D.sharp,
      minorFive: NOTES.E.sharp,
      dominant: NOTES.E.sharp,
    },
  },
  {
    name: "Bb minor",
    root: NOTES.B.flat,
    expected: {
      tonic: NOTES.B.flat,
      parallelMajor: NOTES.B.flat,
      relativeMajor: NOTES.D.flat,
      minorSubdominant: NOTES.E.flat,
      minorFive: NOTES.F,
      dominant: NOTES.F,
    },
  },
  {
    name: "B minor",
    root: NOTES.B,
    expected: {
      tonic: NOTES.B,
      parallelMajor: NOTES.B,
      relativeMajor: NOTES.D,
      minorSubdominant: NOTES.E,
      minorFive: NOTES.F.sharp,
      dominant: NOTES.F.sharp,
    },
  },
  {
    name: "Cb minor",
    root: NOTES.C.flat,
    expected: {
      tonic: NOTES.C.flat,
      parallelMajor: NOTES.C.flat,
      relativeMajor: NOTES.E.doubleFlat,
      minorSubdominant: NOTES.F.flat,
      minorFive: NOTES.G.flat,
      dominant: NOTES.G.flat,
    },
  },
  {
    name: "B# minor",
    root: NOTES.B.sharp,
    expected: {
      tonic: NOTES.B.sharp,
      parallelMajor: NOTES.B.sharp,
      relativeMajor: NOTES.D.sharp,
      minorSubdominant: NOTES.E.sharp,
      minorFive: NOTES.F.doubleSharp,
      dominant: NOTES.F.doubleSharp,
    },
  },
];

for (const { name, root, expected } of minorKeyCases) {
  test(`${name} has six tonal regions`, () => {
    assert.deepEqual(tonalRegions(root, MODES.minor), {
      tonic: { tonic: expected.tonic, mode: MODES.minor },
      parallelMajor: {
        tonic: expected.parallelMajor,
        mode: MODES.major,
      },
      relativeMajor: {
        tonic: expected.relativeMajor,
        mode: MODES.major,
      },
      minorSubdominant: {
        tonic: expected.minorSubdominant,
        mode: MODES.minor,
      },
      minorFive: {
        tonic: expected.minorFive,
        mode: MODES.minor,
      },
      dominant: {
        tonic: expected.dominant,
        mode: MODES.major,
      },
    });
  });
}

test("Unknown keys throw an error", () => {
  assert.throws(() => tonalRegions("x", MODES.major), {
    message: "Unsupported key: x",
  });
});

test("C major has a ii-V-I for each of its six tonal regions", () => {
  const actual = twoFiveOnes(tonalRegions(NOTES.C, MODES.major));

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
  const actual = twoFiveOnes(tonalRegions(NOTES.C.sharp, MODES.major));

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
  const actual = twoFiveOnes(tonalRegions(NOTES.C.flat, MODES.major));

  assert.deepEqual(actual, {
    tonic: twoFiveOne(NOTES.C.flat, MODES.major),
    relativeMinor: twoFiveOne(NOTES.A.flat, MODES.minor),
    dominant: twoFiveOne(NOTES.G.flat, MODES.major),
    dominantRelativeMinor: twoFiveOne(NOTES.E.flat, MODES.minor),
    subdominant: twoFiveOne(NOTES.F.flat, MODES.major),
    subdominantRelativeMinor: twoFiveOne(NOTES.D.flat, MODES.minor),
  });
});

for (const { name, root, expected } of majorKeyCases) {
  test(`${name} has a ii-V-I for each of its six tonal regions`, () => {
    const actual = twoFiveOnes(tonalRegions(root, MODES.major));

    const expectedTwoFiveOnes = Object.fromEntries(
      Object.entries(expected).map(([region, tonic]) => [
        region,
        twoFiveOne(
          tonic,
          [
            "relativeMinor",
            "dominantRelativeMinor",
            "subdominantRelativeMinor",
          ].includes(region)
            ? MODES.minor
            : MODES.major,
        ),
      ]),
    );

    assert.deepEqual(actual, expectedTwoFiveOnes);
  });
}
