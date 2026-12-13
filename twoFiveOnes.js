import { CHORDS } from "./chords.js";
import { NOTES } from "./notes.js";
import { QUALITIES } from "./qualities.js";

const TWO_FIVE_ONE_CHORDS = {
  [NOTES.C]: [CHORDS.C, CHORDS.D, CHORDS.G],
  [NOTES.D]: [CHORDS.D, CHORDS.E, CHORDS.A],
  [NOTES.E]: [CHORDS.E, CHORDS.F.sharp, CHORDS.B],
  [NOTES.F]: [CHORDS.F, CHORDS.G, CHORDS.C],
  [NOTES.G]: [CHORDS.G, CHORDS.A, CHORDS.D],
  [NOTES.A]: [CHORDS.A, CHORDS.B, CHORDS.E],
  [NOTES.B]: [CHORDS.B, CHORDS.C.sharp, CHORDS.F.sharp],

  [NOTES.C.sharp]: [CHORDS.C.sharp, CHORDS.D.sharp, CHORDS.G.sharp],
  [NOTES.F.sharp]: [CHORDS.F.sharp, CHORDS.G.sharp, CHORDS.C.sharp],
  [NOTES.G.sharp]: [CHORDS.G.sharp, CHORDS.A.sharp, CHORDS.D.sharp],

  [NOTES.D.flat]: [CHORDS.D.flat, CHORDS.E.flat, CHORDS.A.flat],
  [NOTES.E.flat]: [CHORDS.E.flat, CHORDS.F, CHORDS.B.flat],
  [NOTES.A.flat]: [CHORDS.A.flat, CHORDS.B.flat, CHORDS.E.flat],
  [NOTES.B.flat]: [CHORDS.B.flat, CHORDS.C, CHORDS.F],

  [NOTES.D.sharp]: [CHORDS.D.sharp, CHORDS.E.sharp, CHORDS.A.sharp],
  [NOTES.G.flat]: [CHORDS.G.flat, CHORDS.A.flat, CHORDS.D.flat],
  [NOTES.A.sharp]: [CHORDS.A.sharp, CHORDS.B.sharp, CHORDS.E.sharp],
};

export function twoFiveOne(root, quality) {
  const degrees = TWO_FIVE_ONE_CHORDS[root];

  if (!degrees) {
    throw new Error(`Unsupported root: ${root}`);
  }

  if (![QUALITIES.major, QUALITIES.minor].includes(quality)) {
    throw new Error(`Unsupported quality: ${quality}`);
  }

  const [tonic, supertonic, dominant] = degrees;
  const isMajor = quality === QUALITIES.major;

  return [
    isMajor ? supertonic.minor7 : supertonic.halfDiminished7,
    dominant.dominant7,
    isMajor ? tonic.major7 : tonic.minor7,
  ];
}
