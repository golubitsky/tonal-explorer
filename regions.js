import { NOTES } from "./notes.js";
import { MODES } from "./modes.js";
import { twoFiveOne } from "./twoFiveOnes.js";

const majorKey = ({
  tonic,
  relativeMinor,
  dominant,
  dominantRelativeMinor,
  subdominant,
  subdominantRelativeMinor,
}) => ({
  tonic: { tonic, mode: MODES.major },
  relativeMinor: { tonic: relativeMinor, mode: MODES.minor },
  dominant: { tonic: dominant, mode: MODES.major },
  dominantRelativeMinor: {
    tonic: dominantRelativeMinor,
    mode: MODES.minor,
  },
  subdominant: { tonic: subdominant, mode: MODES.major },
  subdominantRelativeMinor: {
    tonic: subdominantRelativeMinor,
    mode: MODES.minor,
  },
});

const minorKey = ({
  tonic,
  minorFive,
  minorSubdominant,
  relativeMajor,
  parallelMajor,
  dominant,
}) => ({
  tonic: {
    tonic,
    mode: MODES.minor,
  },
  parallelMajor: {
    tonic: parallelMajor,
    mode: MODES.major,
  },
  relativeMajor: {
    tonic: relativeMajor,
    mode: MODES.major,
  },
  minorSubdominant: {
    tonic: minorSubdominant,
    mode: MODES.minor,
  },
  minorFive: {
    tonic: minorFive,
    mode: MODES.minor,
  },
  dominant: {
    tonic: dominant,
    mode: MODES.major,
  },
});

export const COMMON_KEYS = [
  "C",
  "G",
  "D",
  "A",
  "E",
  "B",
  "F#",
  "Db",
  "Ab",
  "Eb",
  "Bb",
  "F",
];

export const KEYS = {
  C: {
    [MODES.major]: majorKey({
      tonic: NOTES.C,
      relativeMinor: NOTES.A,
      dominant: NOTES.G,
      dominantRelativeMinor: NOTES.E,
      subdominant: NOTES.F,
      subdominantRelativeMinor: NOTES.D,
    }),
    [MODES.minor]: minorKey({
      tonic: NOTES.C,
      parallelMajor: NOTES.C,
      relativeMajor: NOTES.E.flat,
      minorSubdominant: NOTES.F,
      minorFive: NOTES.G,
      dominant: NOTES.G,
    }),
  },
  D: {
    [MODES.major]: majorKey({
      tonic: NOTES.D,
      relativeMinor: NOTES.B,
      dominant: NOTES.A,
      dominantRelativeMinor: NOTES.F.sharp,
      subdominant: NOTES.G,
      subdominantRelativeMinor: NOTES.E,
    }),
  },
  E: {
    [MODES.major]: majorKey({
      tonic: NOTES.E,
      relativeMinor: NOTES.C.sharp,
      dominant: NOTES.B,
      dominantRelativeMinor: NOTES.G.sharp,
      subdominant: NOTES.A,
      subdominantRelativeMinor: NOTES.F.sharp,
    }),
  },
  F: {
    [MODES.major]: majorKey({
      tonic: NOTES.F,
      relativeMinor: NOTES.D,
      dominant: NOTES.C,
      dominantRelativeMinor: NOTES.A,
      subdominant: NOTES.B.flat,
      subdominantRelativeMinor: NOTES.G,
    }),
  },
  G: {
    [MODES.major]: majorKey({
      tonic: NOTES.G,
      relativeMinor: NOTES.E,
      dominant: NOTES.D,
      dominantRelativeMinor: NOTES.B,
      subdominant: NOTES.C,
      subdominantRelativeMinor: NOTES.A,
    }),
    [MODES.minor]: minorKey({
      tonic: NOTES.G,
      parallelMajor: NOTES.G,
      relativeMajor: NOTES.B.flat,
      minorSubdominant: NOTES.C,
      minorFive: NOTES.D,
      dominant: NOTES.D,
    }),
  },
  A: {
    [MODES.major]: majorKey({
      tonic: NOTES.A,
      relativeMinor: NOTES.F.sharp,
      dominant: NOTES.E,
      dominantRelativeMinor: NOTES.C.sharp,
      subdominant: NOTES.D,
      subdominantRelativeMinor: NOTES.B,
    }),
    [MODES.minor]: minorKey({
      tonic: NOTES.A,
      parallelMajor: NOTES.A,
      relativeMajor: NOTES.C,
      minorSubdominant: NOTES.D,
      minorFive: NOTES.E,
      dominant: NOTES.E,
    }),
  },
  B: {
    [MODES.major]: majorKey({
      tonic: NOTES.B,
      relativeMinor: NOTES.G.sharp,
      dominant: NOTES.F.sharp,
      dominantRelativeMinor: NOTES.D.sharp,
      subdominant: NOTES.E,
      subdominantRelativeMinor: NOTES.C.sharp,
    }),
  },

  [NOTES.C.sharp]: {
    [MODES.major]: majorKey({
      tonic: NOTES.C.sharp,
      relativeMinor: NOTES.A.sharp,
      dominant: NOTES.G.sharp,
      dominantRelativeMinor: NOTES.E.sharp,
      subdominant: NOTES.F.sharp,
      subdominantRelativeMinor: NOTES.D.sharp,
    }),
    [MODES.minor]: minorKey({
      tonic: NOTES.C.sharp,
      parallelMajor: NOTES.C.sharp,
      relativeMajor: NOTES.E,
      minorSubdominant: NOTES.F.sharp,
      minorFive: NOTES.G.sharp,
      dominant: NOTES.G.sharp,
    }),
  },
  [NOTES.D.sharp]: {
    [MODES.major]: majorKey({
      tonic: NOTES.D.sharp,
      relativeMinor: NOTES.B.sharp,
      dominant: NOTES.A.sharp,
      dominantRelativeMinor: NOTES.F.doubleSharp,
      subdominant: NOTES.G.sharp,
      subdominantRelativeMinor: NOTES.E.sharp,
    }),
  },
  [NOTES.E.sharp]: {
    [MODES.major]: majorKey({
      tonic: NOTES.E.sharp,
      relativeMinor: NOTES.C.doubleSharp,
      dominant: NOTES.B.sharp,
      dominantRelativeMinor: NOTES.G.doubleSharp,
      subdominant: NOTES.A.sharp,
      subdominantRelativeMinor: NOTES.F.doubleSharp,
    }),
  },
  [NOTES.F.sharp]: {
    [MODES.major]: majorKey({
      tonic: NOTES.F.sharp,
      relativeMinor: NOTES.D.sharp,
      dominant: NOTES.C.sharp,
      dominantRelativeMinor: NOTES.A.sharp,
      subdominant: NOTES.B,
      subdominantRelativeMinor: NOTES.G.sharp,
    }),
  },
  [NOTES.G.sharp]: {
    [MODES.major]: majorKey({
      tonic: NOTES.G.sharp,
      relativeMinor: NOTES.E.sharp,
      dominant: NOTES.D.sharp,
      dominantRelativeMinor: NOTES.B.sharp,
      subdominant: NOTES.C.sharp,
      subdominantRelativeMinor: NOTES.A.sharp,
    }),
  },
  [NOTES.A.sharp]: {
    [MODES.major]: majorKey({
      tonic: NOTES.A.sharp,
      relativeMinor: NOTES.F.doubleSharp,
      dominant: NOTES.E.sharp,
      dominantRelativeMinor: NOTES.C.doubleSharp,
      subdominant: NOTES.D.sharp,
      subdominantRelativeMinor: NOTES.B.sharp,
    }),
  },
  [NOTES.B.sharp]: {
    [MODES.major]: majorKey({
      tonic: NOTES.B.sharp,
      relativeMinor: NOTES.G.doubleSharp,
      dominant: NOTES.F.doubleSharp,
      dominantRelativeMinor: NOTES.D.doubleSharp,
      subdominant: NOTES.E.sharp,
      subdominantRelativeMinor: NOTES.C.doubleSharp,
    }),
  },

  [NOTES.C.flat]: {
    [MODES.major]: majorKey({
      tonic: NOTES.C.flat,
      relativeMinor: NOTES.A.flat,
      dominant: NOTES.G.flat,
      dominantRelativeMinor: NOTES.E.flat,
      subdominant: NOTES.F.flat,
      subdominantRelativeMinor: NOTES.D.flat,
    }),
  },
  [NOTES.D.flat]: {
    [MODES.major]: majorKey({
      tonic: NOTES.D.flat,
      relativeMinor: NOTES.B.flat,
      dominant: NOTES.A.flat,
      dominantRelativeMinor: NOTES.F,
      subdominant: NOTES.G.flat,
      subdominantRelativeMinor: NOTES.E.flat,
    }),
  },
  [NOTES.E.flat]: {
    [MODES.major]: majorKey({
      tonic: NOTES.E.flat,
      relativeMinor: NOTES.C,
      dominant: NOTES.B.flat,
      dominantRelativeMinor: NOTES.G,
      subdominant: NOTES.A.flat,
      subdominantRelativeMinor: NOTES.F,
    }),
  },
  [NOTES.F.flat]: {
    [MODES.major]: majorKey({
      tonic: NOTES.F.flat,
      relativeMinor: NOTES.D.flat,
      dominant: NOTES.C.flat,
      dominantRelativeMinor: NOTES.A.flat,
      subdominant: NOTES.B.doubleFlat,
      subdominantRelativeMinor: NOTES.G.flat,
    }),
  },
  [NOTES.G.flat]: {
    [MODES.major]: majorKey({
      tonic: NOTES.G.flat,
      relativeMinor: NOTES.E.flat,
      dominant: NOTES.D.flat,
      dominantRelativeMinor: NOTES.B.flat,
      subdominant: NOTES.C.flat,
      subdominantRelativeMinor: NOTES.A.flat,
    }),
  },
  [NOTES.A.flat]: {
    [MODES.major]: majorKey({
      tonic: NOTES.A.flat,
      relativeMinor: NOTES.F,
      dominant: NOTES.E.flat,
      dominantRelativeMinor: NOTES.C,
      subdominant: NOTES.D.flat,
      subdominantRelativeMinor: NOTES.B.flat,
    }),
  },
  [NOTES.B.flat]: {
    [MODES.major]: majorKey({
      tonic: NOTES.B.flat,
      relativeMinor: NOTES.G,
      dominant: NOTES.F,
      dominantRelativeMinor: NOTES.D,
      subdominant: NOTES.E.flat,
      subdominantRelativeMinor: NOTES.C,
    }),
    [MODES.minor]: minorKey({
      tonic: NOTES.B.flat,
      parallelMajor: NOTES.B.flat,
      relativeMajor: NOTES.D.flat,
      minorSubdominant: NOTES.E.flat,
      minorFive: NOTES.F,
      dominant: NOTES.F,
    }),
  },
};

export function tonalRegions(key, mode) {
  const keyModes = KEYS[key];

  if (!keyModes) {
    throw new Error(`Unsupported key: ${key}`);
  }

  const result = keyModes[mode];

  if (!result) {
    throw new Error(`Unsupported mode: ${mode} for key: ${key}`);
  }

  return result;
}

export function twoFiveOnes(tonalRegions) {
  return Object.fromEntries(
    Object.entries(tonalRegions).map(([region, { tonic, mode }]) => [
      region,
      twoFiveOne(tonic, mode),
    ]),
  );
}
