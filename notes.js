const note = (letter) => {
  const value = new String(letter);
  value.sharp = `${letter}#`;
  value.flat = `${letter}b`;
  value.doubleSharp = `${letter}##`;
  value.doubleFlat = `${letter}bb`;
  return value;
};

export const NOTES = {
  C: note("C"),
  D: note("D"),
  E: note("E"),
  F: note("F"),
  G: note("G"),
  A: note("A"),
  B: note("B"),
};
