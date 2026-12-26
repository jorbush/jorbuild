---
title: Heavy-duty PETG bag clips
shortTitle: Bag clips
summary: Print-in-place compliant living-hinge clips with interlocking S-wave jaws, one-thumb snap clasp and a slide-in brand badge
category: Kitchen & cooking
series: Jorbites
version: v1
order: 2
date: 2026-12-24
specs:
  dimensions: 109.3 × 20.7 × 22.0 mm
  weight: ~22 g PETG
  colors: 3 colors (separate badge plate)
  swaps: 0 swaps (bodies) · ~8 swaps (4× badges)
  material: Black, White Matte & Avocado Green Matte PETG
  hardware: None (tool-free dovetail badge)
  supports: None (printed open at 26°)
  cad: Build123d / OpenCASCADE
filaments:
  - black
  - white
  - avocado
sourceUrl: https://github.com/jorbites/3d-models/tree/main/bag-clips
images:
  - src: ../../assets/projects/bag-clips/bag-clip-closed.jpg
    alt: Closed black PETG Jorbites bag clip with slide-in textured avocado green and white front brand badge
    caption: Closed clip showing the flush 45° dovetail slide-in badge and sinusoidal sealing jaw profile
  - src: ../../assets/projects/bag-clips/bag-clip-open.jpg
    alt: Open Jorbites bag clip resting on a wood desk showing its compliant C-loop living hinge and interlocking wave jaws
    caption: Open view highlighting the 7.2-wave pinch teeth and continuous XY-perimeter living hinge
video:
  url: https://www.youtube.com/shorts/tncIkb8BemQ
  caption: One-handed snap-latch action and compliant PETG living hinge demo on YouTube
---

## Mechanical design

Engineered specifically around PETG's elastic flex characteristics rather than fighting layer lines. Printing the clip **on edge, open at 26°** aligns continuous XY wall perimeters straight through the C-loop hinge and snap latch so bending loads never try to pull layers apart.

- **Compliant living hinge:** `1.25 mm` wall thickness (`R_out = 6.10 mm`) keeps peak closing strain around `~1.3%` — well below PETG's `~4%` yield limit for thousands of open/close cycles.
- **Interlocking wave jaws:** `7.2` smooth sinusoidal waves (`10 mm` pitch, `0.60 mm` closed gap) crimp both thin pasta bags and thick folded coffee bags without slipping.
- **Zero-waste two-plate branding:** Instead of running ~150 vertical color swaps, the front Jorbites badge prints **flat face-down** on a second plate and slides cleanly into a `45°` dovetail track with `0.28 mm` horizontal clearance.

## Print notes

- **Clip bodies:** `Arachne` wall generator with `4` wall loops so the `1.25 mm` hinge and `1.45 mm` latch neck print as 100% continuous unbroken PETG perimeters (`20–25%` Gyroid infill, `Aligned` seam).
- **Face-down badges:** First-layer sequence `White → Green → Black` at `0.38 mm` initial line width, `20 mm/s`, and `0.0 mm` elephant foot compensation.
