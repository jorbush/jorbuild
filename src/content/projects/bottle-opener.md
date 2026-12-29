---
title: Jorbites Bottle Opener
shortTitle: Bottle Opener
summary: Steel-edged crown-cap opener with a real €0.05 coin sealed mid-print at Layer 23 and dual rear fridge magnet wells
category: Kitchen & cooking
series: Jorbites
version: v1
order: 1
date: 2026-12-26
specs:
  dimensions: 114.0 × 44.0 × 7.0 mm
  weight: ~21.1 g PETG
  colors: 2 colors (Black, Avocado Green)
  swaps: 3 AMS swaps + 1 pause
  material: Black PETG Basic + Avocado Green PETG Matte
  hardware: 1× €0.05 coin + 2× Ø 8×3 mm magnets (optional)
  supports: None (0% exterior overhangs)
  cad: Build123d / OpenCASCADE
filaments:
  - black
  - avocado
sourceUrl: https://github.com/jorbites/3d-models/tree/main/bottle-opener
images:
  - src: ../../assets/projects/bottle-opener/bottle-opener-finished.jpg
    alt: Finished face-down Jorbites magnetic bottle opener in black and avocado green PETG with the copper €0.05 coin edge visible in the cap mouth
    caption: Finished opener with Hilbert-curve Textured PEI front face and exposed €0.05 steel-core coin blade
  - src: ../../assets/projects/bottle-opener/bottle-opener-coin-pause.jpg
    alt: Mid-print bottle opener on the Bambu Textured PEI build plate paused at Layer 23 with the €0.05 coin dropped into its circular pocket
    caption: Layer 23 automatic pause on the Bambu A1 plate — €0.05 coin seated before the roof bridges over it permanently
---

## Mechanical design

A bar-blade style bottle opener sized around standard `DIN 6099` crown caps (`Ø 28.5–29.0 mm`) with `~5.5×` opening leverage. Rather than letting metal bottle caps gouge soft plastic, a real **€0.05 steel-core coin** (`Ø 21.25 × 1.67 mm`) drops into an enclosed pocket with a `260°` PETG wrap and takes 100% of the cap-pry wear.

- **Embedded coin capture:** The pocket (`Ø 21.75 × 2.00 mm`) leaves `0.33 mm` of nozzle clearance at **Layer 23 (`Z = 4.40 mm`)** so the printer pauses, the coin drops in dry, and the next layers seal it in permanently.
- **Fridge-ready rear pockets:** Two open-top `Ø 8.20 × 3.20 mm` wells accept standard `Ø 8 × 3 mm` neodymium magnets after printing — no extra pause needed.
- **Minimal AMS waste:** Using only Black and Avocado Green keeps the entire run to **3 AMS filament swaps**, whether printing one test piece or a 4× batch plate.

## Print notes

- **Layer height:** `0.20 mm` (required so the roof bridges directly on Layer 23) with `4` wall loops and `25%` Gyroid infill for stiff fulcrum leverage.
- **First-layer sequence:** Avocado Green first, then Black on a `75–80 °C` Textured PEI plate with `0.0 mm` elephant foot compensation and Hilbert Curve bottom pattern.
