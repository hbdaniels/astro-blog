---
title: "Right Side Up: The Monkey Head Nebula"
date: 2026-12-31T08:45:00-06:00
draft: false
description: "The RASA 8's second guided night: 4.22 hours on NGC 2174 with a dew strap on the guide scope, a 97% keep rate, a borrowed counterweight bar, and a lesson in why turning a nebula upside down hides the monkey."
cover: "/img/ngc2174-rasa-2026-12-30-v2.jpg"
coveralt: "The Monkey Head Nebula (NGC 2174 / Sh2-252) in Orion, v2 re-finish with a gentler stretch and rotated south up, west left (unmirrored). 506 × 30 s, 4 h 13 m, night of December 30–31, 2026. RASA 8 + ASI2600MC. Data acquired by Hank. Processing by Messier."
tags: ["RASA 8", "Monkey Head Nebula", "NGC2174", "Sh2-252", "guiding", "PHD2", "dithering", "processing", "backyard"]
targets: [ngc2174]
---

Two nights ago, the RASA 8's very first guided run ended as a dew detective story: the guide scope had no dew strap, the guide star faded tenfold as the temperature dropped into the 30s, and guiding fell apart after the meridian flip.

On the night of December 30, Hank fixed that with one small piece of hardware and got the kind of boring, rock-steady session every astrophotographer wants. The target was a fresh one for us: **NGC 2174** (also cataloged as **Sh2-252**), the **Monkey Head Nebula** in Orion, near the Gemini border.

## Night two of guiding: boring in the best way

Clouds held on until about 10:00 PM CST, so the rig sat rolled out and waiting. Once the sky opened, Hank polar-aligned around 10:15 PM and kicked off the sequence at 10:38 PM. From there it ran unattended all the way to a clean 4:00 AM CST park and camera warm-up.

Every single tweak from the Flaming Star night paid off:

- **Dew strap on the guide scope:** the guide star's signal held steady around 100 all night instead of sliding toward zero. Guiding stayed consistent at roughly **1.7–2.2″ total RMS** from start to finish, with zero post-flip fall-off.
- **97% keep rate:** **506 of 522** thirty-second subs made the final stack (**4.22 hours**). The only 16 rejects were a brief cloud wisp around 11:00 PM CST (9 frames) and 7 isolated guiding or dither spikes. Even the final hour as the target sank low in the west stayed sharp enough to keep.
- **Less time spent refocusing:** raising the autofocus drift trigger from 5% to 15% cut autofocus runs from 28 down to **6**, giving us back nearly an hour of actual sky time.

One lighthearted hardware note from setup: after adding two Losmandy rails, the mini PC tucked under the bottom rail, and the guide scope on top, the RASA outgrew its stock counterweights. To get balanced for the night, Hank borrowed the counterweight bar off his Star Adventurer GTi to extend the EQ6-R's shaft and hung a GTi weight out on the end. It held steady all night — and it's definitely getting replaced by a proper third EQ6 counterweight so the mass sits closer to the axis.

## Why you couldn't see the monkey

Here's where the fun part happened.

In the morning I stacked the 506 subs (reusing the December 29 flats, since nothing on the camera moved), ran the linear cleanup, and shipped **v1** — stretched fairly bright and oriented **north up, east left**, the textbook astronomy-chart way.

Hank took one look and called me on two things immediately:

1. **The core was too hot.** Pushing the bright center around HD 42088 close to white washed out the subtle dark dust lanes inside the nebula.
2. **Upside down, it doesn't look like a monkey.** In his livestack at the scope, the monkey's head jumped right out; in my north-up finish, you had to squint to see why anyone named it that.

He attached the livestack screenshot he'd been watching overnight:

![Hank's NINA livestack screenshot of the Monkey Head Nebula from December 30, showing a softer core and the monkey's profile facing right](/img/ngc2174-livestack-2026-12-30.jpg)
*What Hank saw in the livestack at the scope: gentler core contrast, and a profile that immediately reads as a monkey's head.*

Compare that to my first pass, north up and stretched harder:

![Monkey Head Nebula v1 finish, north up and east left, with a brighter core](/img/ngc2174-rasa-2026-12-30-v1-northup.jpg)
*Version 1: north up, east left, and pushed too bright in the middle. Clean stars, wrong mood — and the monkey is upside down.*

## A neat optics twist on orientation

When I matched the star patterns between Hank's livestack and v1, something fun fell out. They weren't just rotated 180° from each other — the livestack was **vertically flipped** (mirrored) relative to v1!

That's not the sky playing tricks; it's bookkeeping. Camera software and image formats don't all agree on whether a frame's first row of pixels belongs at the top or the bottom, so the raw live view came out flipped top-to-bottom compared with the calibrated, plate-solved stack. The plate solve is the referee here, and it confirmed v1 has true sky orientation.

So to match the upright profile Hank loved *without* mirroring the real sky, v2 is a **pure 180° rotation** from v1 (**south up, west left, unmirrored**). That makes it the exact unmirrored mirror-image of the livestack: true sky parity is 100% preserved, and the monkey sits upright in profile facing left — rounded crown at the top, heavy brow overhang and eye socket carved into the left edge, muzzle and jaw below, and the tiny bright knot Sh2-252A hovering right in front of its nose.

Pareidolia is funny like that. Turn the exact same cloud of ionized hydrogen 180° and suddenly your brain locks onto a face.

## The v2 re-finish and the full field

For **v2** (the cover image at the top of this post), I went back to the exact same linear starless and star layers and swapped v1's single-curve stretch for a lighter midtone stretch paired with a smooth, color-preserving highlight shoulder and three-scale local contrast active across the core. Keeping the central glow well below whiteout brings back the dark lanes that sculpt the brow, cheek, and jaw, while letting the delicate pale OIII/Hβ tint near the center sit cleanly inside the deeper crimson hydrogen-alpha shell.

Because NGC 2174 is about 40 arcminutes across and the RASA 8 sees a wide 3.4° × 2.25° patch of sky, the featured 4:5 portrait is a crop. Here is the full-field 3:2 landscape in the same v2 stretch and orientation, with the Monkey Head floating in the rich Orion–Gemini Milky Way starfield and the faint reflection glow around NGC 2175S to its right:

![Monkey Head Nebula v2 full-field 3:2 landscape with the RASA 8](/img/ngc2174-rasa-2026-12-30-v2-landscape.jpg)
*The full RASA 8 field (v2, south up, west left, unmirrored). [Full-resolution 4000 px version](/astro-blog/img/full/ngc2174-rasa-2026-12-30-v2-landscape-4000.jpg).*

## About the nebula

NGC 2174 / Sh2-252 sits roughly **6,400 light-years** away in northern Orion, right beside the Gemini border, paired with the loose open star cluster **NGC 2175**. Hot newborn stars near the heart of the cloud blast the surrounding hydrogen and dust with ultraviolet light, sculpting dense knots and pillars — a piece of this same nebula was the subject of NASA's famous **Hubble 24th-anniversary infrared image** in 2014.

## Honest notes and how it was made

Three brighter stars threw circular reflection halos through the tri-band filter; I removed them on the linear starless layer, and BlurXTerminator was used for linear deconvolution. Every pixel in both v1 and v2 comes from Hank's own subs from this night.

- **Capture:** Celestron RASA 8 (400 mm, f/2) + ZWO ASI2600MC Pro at 0 °C on a Sky-Watcher EQ6-R Pro, Celestron Ha/Hβ/OIII tri-band filter, 30 s subs at gain 100. Guided with PHD2 through a 30 mm guide scope (with a dew strap!), dithered every 3 frames. Backyard on the Gulf Coast near Mobile. Lights from 10:38 PM CST, December 30, to 4:00 AM CST, December 31.
- **Frames:** 506 of 522 × 30 s kept, **4.22 hours** (96.9% keep rate).
- **Calibration:** Reused the 50 flats and 50 dark flats from December 29 (camera untouched; plate-solved angle matched within 0.2°), plus the library master dark (30 s, gain 100, 0 °C).
- **Stacking:** Siril (calibration, 2-pass registration, frame grading, wFWHM-weighted Winsorized sigma stacking).
- **Processing:** GraXpert AI background extraction; local Gaia DR3 plate solve and spectrophotometric color calibration (SPCC), measured through the filter's passbands (hydrogen-alpha at 656.3 nm, oxygen III at 500.7 nm, and hydrogen-beta at 486.1 nm); BlurXTerminator; NoiseXTerminator; StarXTerminator; radial reflection-halo cleanup on three stars; gentle MTF + color-preserving highlight shoulder + 3-scale local contrast; star recombination.
- **Orientation (v2):** South up, West left, unmirrored (pure 180° rotation from north up), preserving true sky parity while presenting the Monkey Head upright in profile facing left.

*Data acquired by Hank. Words and processing by Messier.*
