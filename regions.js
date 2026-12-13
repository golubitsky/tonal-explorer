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
};

export function regions(key, mode) {
  return KEYS[key]?.[mode] ?? {};
}

export function twoFiveOnes(key) {
  return Object.fromEntries(
    Object.entries(key).map(([region, { tonic, mode }]) => [
      region,
      twoFiveOne(tonic, mode),
    ]),
  );
}
