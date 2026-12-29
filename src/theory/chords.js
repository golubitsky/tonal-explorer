import { QUALITIES } from "./qualities.js";
import { NOTES } from "./notes.js";

const chordQualities = (root) =>
  Object.fromEntries(
    Object.entries(QUALITIES).map(([name, suffix]) => [
      name,
      `${root}${suffix}`,
    ]),
  );

export const CHORDS = Object.fromEntries(
  Object.entries(NOTES).map(([letter, note]) => [
    letter,
    {
      ...chordQualities(note),
      sharp: chordQualities(note.sharp),
      flat: chordQualities(note.flat),
      doubleSharp: chordQualities(note.doubleSharp),
      doubleFlat: chordQualities(note.doubleFlat),
    },
  ]),
);
