import { NOTES } from "./notes.js";
import { MODES } from "./modes.js";

export const KEYS = {
  C: {
    [MODES.major]: {
      tonic: { tonic: NOTES.C, mode: MODES.major },
      relativeMinor: { tonic: NOTES.A, mode: MODES.minor },
      dominant: { tonic: NOTES.G, mode: MODES.major },
      dominantRelativeMinor: { tonic: NOTES.E, mode: MODES.minor },
      subdominant: { tonic: NOTES.F, mode: MODES.major },
      subdominantRelativeMinor: { tonic: NOTES.D, mode: MODES.minor },
    },
  },
};

export function regions(key, mode) {
  return KEYS[key]?.[mode] ?? {};
}
