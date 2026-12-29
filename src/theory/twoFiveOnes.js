import { CHORDS } from "./chords.js";
import { NOTES } from "./notes.js";
import { MODES } from "./modes.js";

const TWO_FIVE_ONE_CHORDS = {
  [NOTES.C]: [CHORDS.C, CHORDS.D, CHORDS.G],
  [NOTES.G]: [CHORDS.G, CHORDS.A, CHORDS.D],
  [NOTES.D]: [CHORDS.D, CHORDS.E, CHORDS.A],
  [NOTES.A]: [CHORDS.A, CHORDS.B, CHORDS.E],
  [NOTES.E]: [CHORDS.E, CHORDS.F.sharp, CHORDS.B],
  [NOTES.F.flat]: [CHORDS.F.flat, CHORDS.G.flat, CHORDS.C.flat],
  [NOTES.B]: [CHORDS.B, CHORDS.C.sharp, CHORDS.F.sharp],
  [NOTES.C.flat]: [CHORDS.C.flat, CHORDS.D.flat, CHORDS.G.flat],
  [NOTES.F.sharp]: [CHORDS.F.sharp, CHORDS.G.sharp, CHORDS.C.sharp],
  [NOTES.G.flat]: [CHORDS.G.flat, CHORDS.A.flat, CHORDS.D.flat],
  [NOTES.C.sharp]: [CHORDS.C.sharp, CHORDS.D.sharp, CHORDS.G.sharp],
  [NOTES.D.flat]: [CHORDS.D.flat, CHORDS.E.flat, CHORDS.A.flat],
  [NOTES.A.flat]: [CHORDS.A.flat, CHORDS.B.flat, CHORDS.E.flat],
  [NOTES.G.sharp]: [CHORDS.G.sharp, CHORDS.A.sharp, CHORDS.D.sharp],
  [NOTES.E.flat]: [CHORDS.E.flat, CHORDS.F, CHORDS.B.flat],
  [NOTES.D.sharp]: [CHORDS.D.sharp, CHORDS.E.sharp, CHORDS.A.sharp],
  [NOTES.B.flat]: [CHORDS.B.flat, CHORDS.C, CHORDS.F],
  [NOTES.A.sharp]: [CHORDS.A.sharp, CHORDS.B.sharp, CHORDS.E.sharp],
  [NOTES.F]: [CHORDS.F, CHORDS.G, CHORDS.C],
  [NOTES.E.sharp]: [CHORDS.E.sharp, CHORDS.F.doubleSharp, CHORDS.B.sharp],
  [NOTES.B.sharp]: [CHORDS.B.sharp, CHORDS.C.doubleSharp, CHORDS.F.doubleSharp],
  [NOTES.C.doubleSharp]: [
    CHORDS.C.doubleSharp,
    CHORDS.D.doubleSharp,
    CHORDS.G.doubleSharp,
  ],
  [NOTES.B.doubleFlat]: [CHORDS.B.doubleFlat, CHORDS.C.flat, CHORDS.F.flat],
  [NOTES.F.doubleSharp]: [
    CHORDS.F.doubleSharp,
    CHORDS.G.doubleSharp,
    CHORDS.C.doubleSharp,
  ],
  [NOTES.G.doubleSharp]: [
    CHORDS.G.doubleSharp,
    CHORDS.A.doubleSharp,
    CHORDS.D.doubleSharp,
  ],
  [NOTES.D.doubleSharp]: [
    CHORDS.D.doubleSharp,
    CHORDS.E.doubleSharp,
    CHORDS.A.doubleSharp,
  ],
};

export function twoFiveOne(root, mode) {
  const degrees = TWO_FIVE_ONE_CHORDS[root];

  if (!degrees) {
    throw new Error(`Unsupported root: ${root}`);
  }

  if (![MODES.major, MODES.minor].includes(mode)) {
    throw new Error(`Unsupported mode: ${mode}`);
  }

  const [tonic, supertonic, dominant] = degrees;
  const isMajor = mode === MODES.major;

  return [
    isMajor ? supertonic.minor7 : supertonic.halfDiminished7,
    dominant.dominant7,
    isMajor ? tonic.major7 : tonic.minor7,
  ];
}
