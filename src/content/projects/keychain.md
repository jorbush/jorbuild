---
title: 3-color face-down keychain
shortTitle: Keychain
summary: Flush three-color PETG pill fob printed face-down on Textured PEI for a matte, snag-free surface with zero post-processing
category: Everyday carry
series: Jorbites
version: v1
order: 4
date: 2026-12-23
specs:
  dimensions: 72.0 × 24.0 × 3.6 mm
  weight: ~7.6 g PETG
  colors: 3 colors (Black, White, Avocado Green)
  swaps: ~8 AMS swaps
  material: Black, White Matte & Avocado Green Matte PETG
  hardware: 25–30 mm split keyring
  supports: None
  cad: Build123d / OpenCASCADE
filaments:
  - black
  - white
  - avocado
sourceUrl: https://github.com/jorbites/3d-models/tree/main/keychain
images:
  - src: ../../assets/projects/keychain/keychain-pair.jpg
    alt: Pair of finished Jorbites 3-color PETG keychains with split keyrings on a wooden table
    caption: Two finished keychains fitted with split keyrings — flush 3-color inlay with 45° chamfered back edges
  - src: ../../assets/projects/keychain/keychain-closeup.jpg
    alt: Close-up of the Jorbites keychain held in hand showing the matte Textured PEI Hilbert-curve surface and sharp avocado green and white inlays
    caption: Macro detail of the Layer 1 Textured PEI surface transfer and 0.55 mm black pit separator ring
---

## Mechanical design

The foundational print that established the Jorbites face-down PETG workflow. Tracing the logo at subpixel precision (`~0.012 mm` chord accuracy) into 13 boolean-subtracted OpenCASCADE solids guarantees **0.0 mm³ overlap** and **0 gaps**, fusing all three PETG colors into one monolithic `3.6 mm` fob.

- **Two-zone pit detail with one green:** A `0.55 mm` Black PETG inner separator ring preserves the avocado-and-spoon pit silhouette cleanly without needing a fourth filament slot.
- **Opaque 4-layer inlay:** Extending the white and green inlays `0.80 mm` deep (4 layers at `0.20 mm`) eliminates dark show-through behind matte white lettering while limiting swaps to the first four layers.
- **Pocket-friendly ergonomics:** Soft `6.5 mm` pill corners, a `Ø 4.6 mm` eyelet backed by `3.9 mm` of solid PETG, and a `0.80 mm` 45° self-supporting rear chamfer.

## Print notes

- **First-layer filament order:** `White → Green → Black` so light PETG anchors onto a freshly washed Textured PEI bed before any black extrusion passes nearby.
- **Crisp small lettering:** `Arachne` wall generator, `Only one wall on first layer`, `0.38 mm` initial line width, `0.0 mm` elephant foot compensation, `25%` infill/wall overlap, and `Hilbert Curve` bottom fill.
