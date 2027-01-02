---
title: Moka Pot Handle
shortTitle: Moka Pot Handle
summary: Zero-support 3-piece full-tang PETG replacement handle for a 9-cup octagonal aluminum moka pot, calibrated with 10-minute fit-test gauges
category: Kitchen & cooking
version: v2
order: 0
date: 2027-01-02
specs:
  dimensions: 103 mm pot · 4.20 mm tang · 10.5° tilt
  weight: ~26.7 g PETG
  colors: 1 color (Black)
  swaps: 0 AMS swaps
  material: Black PETG Basic
  hardware: Original Ø 2.4 mm steel hinge pin
  supports: None (0% overhangs)
  cad: Build123d / OpenCASCADE
filaments:
  - black
sourceUrl: https://github.com/jorbush/3d-moka-pot-handle
images:
  - src: ../../assets/projects/moka-pot-handle/moka-pot-finished-hero.jpg
    alt: Rescued 9-cup cobalt-blue octagonal moka pot fitted with its custom 3D-printed matte-black PETG handle
    caption: Finished 9-cup octagonal moka pot back in daily service with its dead-level matte-black PETG handle
  - src: ../../assets/projects/moka-pot-handle/moka-pot-handle-closeup.jpg
    alt: Side close-up of the matte-black 3D-printed moka pot handle showing the vented thermal-break neck and recessed 45° diamond lock pin
    caption: Side close-up highlighting the 10.5° tilt compensation, vented thermal-break neck, and flush 45° diamond lock pin
  - src: ../../assets/projects/moka-pot-handle/moka-pot-handle-rear.jpg
    alt: Rear three-quarter view showing the 8-faceted octagonal grip sleeve matching the octagonal blue moka pot body and lid knob
    caption: Rear three-quarter view — the 8-faceted grip sleeve echoes the octagonal aluminum chamber and lid knob
  - src: ../../assets/projects/moka-pot-handle/moka-pot-core-pinned.jpg
    alt: Flat-printed full-tang PETG core pinned into the blue moka pot bracket before sliding on the octagonal grip sleeve
    caption: Full-tang core pinned into the bracket before sliding on the upright octagonal sleeve
---

> How a broken coffee maker handle turned into an iterative open-source CAD project — complete with 10-minute fit-test gauges, optical metrology on a broken stub, gas-stove thermal engineering, and a dead-level 8-faceted PETG replacement printed on a Bambu Lab A1.

## The problem: a classic moka pot with a snapped handle

Stovetop moka pots last for decades — right up until the brittle Bakelite handle snaps flush inside the cast aluminum mounting bracket. That is exactly what happened to this 9-cup octagonal cobalt-blue aluminum moka pot: the pot itself was still brewing great coffee, while the broken stub of the original handle sat wedged inside the rear U-channel under the lid hinge.

| Top view & lid hinge                                                                      | Broken stub stuck inside the U-channel                                                                        |
| :---------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------ |
| ![Top view of moka pot lid hinge](../../assets/projects/moka-pot-handle/01-lid-hinge.jpg) | ![Broken Bakelite stub inside the aluminum bracket](../../assets/projects/moka-pot-handle/03-broken-stub.jpg) |

The goal was simple, practical, and constrained by real-world hardware:

- **Repair it using filament already on hand:** Black **PETG** on a **Bambu Lab A1** (`0.4 mm` nozzle, Textured PEI plate) — no buying exotic high-temp filaments just for one handle.
- **Survive daily coffee brewing on a gas stove:** Standard PETG softens around `75–85 °C`, while a moka pot's upper aluminum chamber approaches `~95–100 °C` and gas exhaust licking up the boiler base is far hotter (you can see the heat darkening around the lower octagonal boiler in the hero photo).
- **Parametric, reproducible, open-source CAD:** Built in Python with **Build123d / OpenCASCADE**, exporting `.step`, watertight `.stl`, and ready-to-slice Bambu Studio `.3mf` plates.

---

## Phase 1: initial measurements & engineering constraints

Before punching out the broken stub, the first measurements were captured from the outside of the cast aluminum bracket:

- **Upper octagonal chamber height:** `103 mm` (9-cup pot)
- **U-channel slot height:** `21 mm`
- **Slot inner width:** `~4–5 mm` (`4.5 mm` sketched)
- **Hinge pin:** `~Ø 2 mm`, measured `~4 mm` down from the top outer edge and `~5 mm` inward from the outer bracket face

| Initial slot dimensions sketch                                                           | Initial pin position sketch                                                                     |
| :--------------------------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------- |
| ![Initial bracket slot sketch](../../assets/projects/moka-pot-handle/04-sketch-slot.png) | ![Initial bracket pin position sketch](../../assets/projects/moka-pot-handle/05-sketch-pin.png) |

### Why a naive 1-piece print would have failed

Designing a moka pot handle for FDM PETG immediately surfaces a classic print-orientation dilemma:

1. **Printing upright** puts weak Z-layer seams horizontally right through the neck and pin bore — the exact plane of maximum cantilever bending stress when lifting a full `~1.2 kg` 9-cup pot of boiling coffee.
2. **Printing a monolithic `15 mm` wide handle flat on its side** aligns the XY fibers along the bending load, but leaves the centered `4.2 mm` mounting tang floating `~5 mm` in mid-air — forcing messy PETG supports right onto the single most critical mating surface.

### The architecture: 3 interlocking pieces, `0.0%` overhangs, continuous XY fibers

Instead of fighting print orientation, the design split cleanly into **three zero-support parts**:

1. **`01_core_tang` (Full-tang structural core):** Prints **100% flat on the build plate** (`6` wall loops = 100% solid continuous unbroken XY PETG fibers wrapping around the hinge pin bore, through the neck, and `74.5 mm` down the grip core).
2. **`02_grip_sleeve` (Full-height 8-faceted octagonal grip sleeve):** Prints **upright on its flat flared pommel base** (`0.0%` overhangs), echoing the 8-sided pot body and faceted lid knob. A front neck-straddling U-notch creates a **positive mechanical stop directly under the core neck** — so lifting the pot loads the sleeve in pure compression against the neck rather than pulling it off.
3. **`03_lock_pin` (`4.0 mm` 45°-diamond cross-lock pin):** Prints flat on the bed and presses through a **45°-rotated diamond hole** near the cool bottom pommel (`~75 mm` away from the hot aluminum bracket). Because the top walls of a diamond hole sit at exact `45°`, the horizontal cross-hole prints completely self-supporting with zero drooping ceiling and locks the sleeve positively in double shear.

To protect PETG on a **gas stove**, three thermal strategies were built directly into the geometry:

- **High-mounted clearance:** The bottom pommel stops **`~18–19 mm` above the `103 mm` boiler waist seam**, completely out of the rising boiler heat plume.
- **Vented thermal-break neck truss:** A rounded `15.5 × 5.6 mm` cooling slot cuts direct heat-conduction cross-section by ~34% while preserving thick `~5.0 mm` top and bottom I-beam chords.
- **Double-wall contact barrier:** The seam between the internal full-tang core and outer octagonal grip sleeve acts as an extra thermal break so your hand stays cool while pouring.

---

## Phase 2: v1 CAD & the 10-minute fit-test gauge trick

Rather than gambling ~30 g of PETG and an hour of print time on pre-extraction external caliper guesses, `generate_moka_pot_handle.py` also generated a tiny **10-minute fit-test gauge plate** (`4.2 mm`, `4.4 mm`, and `4.6 mm` thick tabs marked with 1, 2, or 3 dots) alongside the v1 handle and a full cobalt-blue 3D B-Rep preview.

### Why printing the 10-minute gauges saved the entire build

Once the original `Ø 2.4 mm` steel hinge pin was knocked out and the broken Bakelite stub was pried from the aluminum U-channel, testing the v1 gauges immediately revealed **five hidden realities** that could not be seen while the stub was still trapped inside:

| Disassembly & extracted tang                                                                          | Cleaned bracket slot (internal ledge)                                                             | v1 4.2 mm gauge test fit                                                                                 |
| :---------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------ | :------------------------------------------------------------------------------------------------------- |
| ![Extracted original tang and steel pin](../../assets/projects/moka-pot-handle/06-extracted-tang.jpg) | ![Empty aluminum bracket slot rear view](../../assets/projects/moka-pot-handle/08-empty-slot.jpg) | ![v1 4.2 mm gauge test fit in tilted bracket](../../assets/projects/moka-pot-handle/12-v1-gauge-fit.jpg) |

1. **Exact slot thickness (`4.20 mm`):** Neither the `4.40 mm` nor `4.60 mm` gauge entered the slot — **only the `4.20 mm` (1-dot) gauge fit cleanly.**
2. **An internal cast-aluminum step (`21 mm` vs `18 mm`):** Looking straight into the empty bracket — and measuring the extracted original Bakelite tang — revealed a `3 mm` top-front step (`10 mm` deep across the top `3 mm`, stepping out to `11 mm` deep along the lower `18 mm`). The straight-nosed v1 gauge bottomed out early against that inner cast ledge and could not seat flush.
3. **The `~2.0 mm` aluminum roof bridge shifted the pin upward:** The U-bracket has a closed `~2.0 mm` aluminum roof on top. Measuring `4 mm` from the outside top meant the pin hole on the tang itself only had **`~2.0 mm` of wall above it** (`3.45 mm` to pin center below the tang top — `1.55 mm` higher than v1's `5.0 mm` estimate).
4. **Tight PETG pin bore:** The v1 `Ø 2.25 mm` CAD bore shrank to `~1.95 mm` ID off a `0.4 mm` nozzle, whereas optical calibration against the original Bakelite tang showed a **`~2.50 mm` actual ID** — meaning CAD needed **`Ø 2.85 mm`** for a smooth drop-in fit.
5. **A `10.5°` tilted mounting bracket:** Because the cast U-channel sits perpendicular to the tapered octagonal upper chamber, the bracket itself tilts `~10.5°` relative to vertical. Without compensating for that tilt in CAD, the entire handle neck would droop downward by `10.5°`.

| Extracted original tang markup                                                                        | Side-by-side optical calibration vs v1 gauge                                                                               |
| :---------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------- |
| ![Extracted original tang dimensions](../../assets/projects/moka-pot-handle/07-tang-measurements.jpg) | ![Original Bakelite tang compared next to printed v1 gauge](../../assets/projects/moka-pot-handle/13-tang-vs-v1-gauge.jpg) |

Because the printed v1 gauge (`20.50 × 23.20 mm` known CAD dimensions) was photographed right next to the extracted original Bakelite tang, it worked as an optical comparator (`0.02705 mm/px`, `0.6%` isotropic accuracy) — locking down the exact stepped nose (`9.6 / 10.8 mm`), `11°` wall angle, `Ø 2.50 mm` original bore, and `(3.45 mm↓, 4.85 mm←)` pin center to within `±0.15 mm`.

---

## Phase 3: v2 calibration & dead-flush gauge verification

Every single finding went straight into the top parametric block of `generate_moka_pot_handle.py`:

- `TANG_THICK = 4.20 mm` (exact 21 layers at `0.20 mm`)
- `TANG_DEPTH_TOP = 9.60 mm` (`3.5 mm` step) → `TANG_DEPTH_BOT = 10.80 mm` (`17.1 mm` lower nose)
- `PIN_HOLE_DIAM = 2.85 mm` at `3.45 mm` below tang top and `4.85 mm` from the outer opening edge
- `BRACKET_TILT_DEG = 10.5°` built into the tang transform so the vented thermal-break neck exits **100% level**, with `GRIP_ANGLE_DEG = 6.0°` giving a balanced silhouette and **`19.0 mm` vertical clearance above the `103 mm` boiler waist seam**
- Verified by OpenCASCADE B-Rep, linear sliding insertion sweep, and FDM DFM checks: **`3/3` valid solids, `0.0 mm³` interference, `0.0%` unsupported overhangs, `> 115°` lid swing clearance**.

| v2 4-panel engineering & thermal verification                                                                | v2 3D B-Rep visual preview                                                                             |
| :----------------------------------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------- |
| ![v2 4-panel engineering inspection render](../../assets/projects/moka-pot-handle/cad-inspection-render.png) | ![v2 3-angle B-Rep preview on blue moka pot](../../assets/projects/moka-pot-handle/cad-3d-preview.png) |

A 7-minute (`4.2 g` PETG) v2 verification gauge print (`4.0 mm` vs `4.2 mm` with the exact stepped nose and `Ø 2.85 mm` bore) confirmed the calibration on the very first try:

![Confirmed v2 4.2 mm stepped gauge seated 100% flush with steel pin locked](../../assets/projects/moka-pot-handle/14-v2-gauge-flush.jpg)

Dead flush on top and bottom, zero wobble, and the original steel pin dropped right through.

---

## Phase 4: final print, assembly & back in service

With the fit verified to the fraction of a millimeter, the full 3-piece v2 handle plate (`moka_pot_handle_v2_bambu_A1.3mf`, `~26.7 g` Black PETG, `0` supports, `6` wall loops, `40%` Gyroid infill) came straight off the Bambu Lab A1 Textured PEI bed ready to assemble.

| 1. Full-tang core pinned to the pot                                                                                             | 2. Octagonal sleeve & flush diamond lock pin                                                                                           |
| :------------------------------------------------------------------------------------------------------------------------------ | :------------------------------------------------------------------------------------------------------------------------------------- |
| ![Full-tang PETG core pinned into bracket before adding sleeve](../../assets/projects/moka-pot-handle/moka-pot-core-pinned.jpg) | ![Close-up of assembled matte-black handle mounted on blue bracket](../../assets/projects/moka-pot-handle/moka-pot-handle-closeup.jpg) |

| 3. Rear 3/4 faceted match with pot & lid knob                                                                                  | 4. Finished & brewing again                                                                                   |
| :----------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------ |
| ![Rear 3/4 view showing 8-faceted grip matching octagonal pot](../../assets/projects/moka-pot-handle/moka-pot-handle-rear.jpg) | ![Full hero shot of rescued 9-cup moka pot](../../assets/projects/moka-pot-handle/moka-pot-finished-hero.jpg) |

Compare the finished photo on the right with the CAD 3D preview from Phase 3:

- The **`10.5°` tilted tang compensation** brought the vented thermal-break neck out dead horizontal.
- The **8-faceted octagonal sleeve** matches the faceted blue aluminum chamber and black lid knob so closely it looks like an intentional upgrade over the original molded Bakelite handle.
- The **recessed 45° diamond cross-lock pin** sits cleanly flush near the flared pinky-stop pommel with zero glue or metal fasteners required.
- Because it is modular, if months of daily gas-stove brewing ever fatigue the `4.2 mm` tang core, only the `~6.2 g` core spine ever needs to be reprinted — keeping the exact same octagonal grip sleeve.

---

## Key takeaways for future 3D-printed hardware repairs

1. **Always print a 10-minute fit-test gauge before the full part.** Spending `~5–6 g` of filament caught a hidden internal cast step, a `2.0 mm` hidden roof wall, a `10.5°` bracket angle, and a `0.6 mm` pin-bore delta before printing a single gram of the full handle.
2. **Use your failed gauge as an optical calibration target.** Photographing the extracted broken part next to a freshly printed part of known CAD dimensions turns a phone camera into a sub-millimeter comparator.
3. **Design print orientation into the architecture, not as an afterthought.** Splitting a structural cantilever into a flat-printed full-tang core + upright faceted sleeve + 45° diamond lock pin gave continuous XY fibers where stress is highest and `0.0%` overhangs everywhere.
4. **Engineer around material limits honestly.** PETG cannot match Bakelite's `200 °C` heat deflection — so you win by keeping the grip high above the waist seam, adding a vented thermal-break neck truss, maximizing solid perimeter walls, and keeping gas flames strictly under the boiler base.
