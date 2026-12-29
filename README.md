## Domain Model

- `tonalRegions(key, mode)` defines the six tonal regions for a given key and mode.
- `twoFiveOne(root, mode)` generates an individual ii–V–I progression.
- `twoFiveOnes(tonalRegions)` generates progressions across all six regions.

## Future Improvements

- **Generalize tonal region generation:** Replace the manually configured key lookup table with derived tonal regions. Preserve correct theoretical spelling, including enharmonic and double-accidental cases. Maintain the existing major- and minor-key tests as regression coverage.
- **Color-coded tonal regions:** Give each tonal region a consistent visual identity across keys and modes, making harmonic function recognizable at a glance.

## Feature Ideas

### Playable ii–V–I progressions

Add playback to the displayed ii–V–I progressions.

- Generate close-position seventh-chord voicings in the middle register.
- Choose inversions to create smooth voice leading.
- Use the browser's Web Audio API for simple synthesized piano-like playback.

### Two-voice counterpoint sequencer

A minimal composition environment inspired by MOTU FreeStyle, focused on writing simple two-voice music in the spirit of Bach inventions.

**Initial scope:**

- Exactly two fixed, monophonic voices.
- Constant tempo, with 4/4 as the default time signature.
- Quantized note placement.
- Linear piano-roll timeline with playback and looping.
- Shared pitch axis so the relationship between the two voices is visible.

Keep it a small counterpoint sketchpad rather than a general-purpose DAW.
