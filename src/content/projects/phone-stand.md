---
title: Kitchen recipe phone stand
shortTitle: Phone stand
summary: Flat-pack 3-piece interlocking countertop stand angled at 60° with splash-safe elevation, USB-C clearance and chin branding
category: Kitchen & cooking
series: Jorbites
version: v1
order: 6
date: 2026-12-24
specs:
  dimensions: 92.0 × 104.0 × 135.9 mm
  weight: ~75–85 g PETG
  colors: 3 colors (2-plate workflow)
  swaps: 0 swaps (legs) · ~8 swaps (backrest)
  material: Black, White Matte & Avocado Green Matte PETG
  hardware: None (tool-free flat-pack interlock)
  supports: None (0% overhangs)
  cad: Build123d / OpenCASCADE
filaments:
  - black
  - white
  - avocado
sourceUrl: https://github.com/jorbites/3d-models/tree/main/phone-stand
images:
  - src: ../../assets/projects/phone-stand/phone-stand-assembled.jpg
    alt: Assembled Jorbites 3-piece flat-pack kitchen phone stand in black PETG with avocado green icon and white wordmark
    caption: Assembled v1 flat-pack stand — dual side cradle legs lock through the branded backrest plate at 60°
---

## Mechanical design

Designed for following recipes hands-free at the kitchen counter without risking splashes or pinched charging cables. Three flat panels print completely support-free and assemble in seconds without glue or fasteners.

- **Countertop ergonomics:** Tilts phones and tablets at **`60°`** while lifting the device **`31.5 mm` above the counter** — safe from water, oil, and flour, with a `52 mm` center tunnel for stiff braided USB-C cords.
- **Always-visible dual branding:** Placing the `54 × 47.6 mm` Avocado Green icon on the upper backrest and the white `Jorbites` wordmark on the lower chin keeps the brand visible even while a phone is docked.
- **Insert-and-drop interlock:** Two `4.60 mm` twin-rail legs pass straight through precision cross-slots (`0.18 mm` per-side clearance) and drop `6.5 mm` into a gravity-locked pocket.

## Iteration note

Real-world testing of this flat-pack v1 design led directly to a heavier-duty **v2 monolithic U-frame** (`phone-stand-v2` in `jorbites/3d-models`) that replaces the two slotted legs with a single drop-in 60° socket for zero wobble and easier assembly.

## Print notes

- **Plate 1 (2× Side Legs):** 100% Black PETG, `3–4` wall loops, `25%` Gyroid infill, zero AMS swaps.
- **Plate 2 (Face-Down Backrest):** `White → Green → Black` first-layer sequence at `0.20 mm` layers (`0.80 mm` inlay), `Arachne`, `Hilbert Curve` bottom fill, and `0.0 mm` elephant foot compensation.
