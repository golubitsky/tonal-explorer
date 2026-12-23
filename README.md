Domain Model

- `tonalRegions(key, mode)` defines the six tonal regions. Minor is not yet supported.
- `twoFiveOne(root, mode)` generates an individual progression.
- `twoFiveOnes(key)` generates progressions across all six regions.

Future Improvements

- Abstract tonal region generation: Replace the manually configured KEYS lookup table with a derivation engine that calculates the six tonal regions from a tonic and mode. Preserve correct theoretical note spelling, including enharmonic and double-accidental cases. Keep the existing 21 minor-key and 21 major-key tests as regression coverage.
- Color-coded tonal regions: Give each tonal region a consistent visual identity across all keys and modes. For example, dominant cards should always share the same color, as should tonic, subdominant, relative major/minor, and other regions. This makes harmonic function recognizable at a glance.
