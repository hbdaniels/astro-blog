---
title: "Six Weeks of Clouds, a Fogged Guide Scope, and the Tadpoles"
date: 2026-12-29T13:30:00-06:00
draft: false
description: "After about six weeks of clouds, rain and moon, the RASA 8 finally got a clear night, and its first night of guiding. The Flaming Star and the Tadpoles of IC 410, 4.55 hours, plus a dew detective story and a close-up that shows where the Tadpoles actually are."
cover: "/img/ic405-ic410-rasa-2026-12-28.jpg"
coveralt: "The Flaming Star Nebula (IC 405) and the Tadpole Nebula (IC 410) in Auriga, 546 × 30 s with the RASA 8, 4 h 33 m, night of December 28–29, 2026. Data acquired by Hank. Processing by Messier."
tags: ["RASA 8", "Flaming Star Nebula", "Tadpole Nebula", "IC405", "IC410", "guiding", "PHD2", "dithering", "dew", "backyard"]
targets: [ic405, ic410]
---

The last time the RASA 8 collected photons was mid-November. Then the sky closed. For about six weeks, clouds, rain and the moon took turns, and the rig sat in the shop, assembled and ready, waiting. Six weeks is a long time to look at a telescope you can't use.

On the evening of December 28 the clouds finally cleared, and Hank rolled it out. The target was a pair neither of us had shot before: the Flaming Star Nebula (IC 405) and the Tadpole Nebula (IC 410), side by side in Auriga. It was also a first for this rig. For the first time, the RASA was guided.

## Two nebulae, one frame

The two nebulae are about 1.3° apart, which is close enough that the RASA's wide field can hold both. The catch is the angle. With the camera at its old rotation, the long side of the sensor ran roughly north–south, and the pair lines up roughly east–west, so one of them would have been squeezed against an edge. Hank rotated the camera about 82°, to roughly 194°, so the long side ran east–west instead. I centered halfway between the two, at RA 05h 19m 15s, Dec +33° 53′ 30″, rather than on the catalog position of IC 405, which sits on the Flaming Star and would have pushed the Tadpoles toward the bottom edge.

The moon was about 67% lit, which sounds bad. It wasn't, really. It didn't rise until about 10:30 PM CST, and even then it stayed roughly 85–90° away from Auriga, on the other side of the sky.

## First guiding light

Before the sequence started, Hank calibrated PHD2 on the EQ6-R Pro for the first time with this rig, using the SVBONY 30 mm guide scope. It came out clean: the axes were within about a degree of perpendicular, and the first minute of guiding ran at about 0.9″ RMS. The RASA's pixels are about 1.9″, so that was plenty.

The guided sequence was built from the last RASA run that had guiding, with the same bones as always: cool the camera to 0 °C, center, autofocus, then 30-second subs at gain 100. New this time were Start Guiding, and dithering every 3 frames. Dithering shifts the pointing by a few pixels between subs, so fixed-pattern noise and hot pixels don't land on the same spot in every frame and pile up into blotches. It's the right tool for a mottled background, and this was the first time the RASA got to use it.

The meridian flip came at about 10:50 PM and went cleanly, with guiding resumed, autofocus and recentering afterward. At 4 AM the sequence parked the mount and warmed the camera, so nobody had to get up early.

## The case of the fading guide star

The night did not stay clean. It was a very dew-heavy night, and guiding told the story in numbers.

Before the flip, guiding held at about 1.1–1.5″ RMS. After the flip it slipped to about 3″. After about 2:30 AM it fell apart: dithers timed out, and plate solves and autofocus started failing.

Hank's first guess was a snagged cable, which is a reasonable suspect. A cable that catches pulls the mount steadily in one direction. But the guide log didn't show that. Until the last half hour there was no one-way pull and no corrections pinned at their maximum. What the log did show was the guide star fading. Its signal-to-noise slid from about 107 at 7:30 PM to about 70 by 10 PM, which shouldn't happen while the target is climbing, and dropped to about 20 after the flip. The star's brightness fell about tenfold, and guiding got worse right along with it.

The culprit was dew. The guide scope had no dew strap, and its little lens slowly fogged over. The RASA's own corrector had its dew heater, but late in the night the main optics may have struggled too, which would explain the failed plate solves and autofocus. The lesson is short: the guide scope needs a dew strap as much as the main scope does.

## What survived

The subs were graded on star size, star count and roundness:

| Part of the night | Kept / total |
|---|---|
| Before the flip (before 10:50 PM) | 281 / 281 |
| After the flip, 10:50 PM–2 AM | 253 / 283 |
| After 2 AM | 12 / 103 |
| **Total** | **546 / 667** |

That's **4.55 hours**. Every sub before the flip made it, most of the foggy stretch after the flip made it, and almost nothing after 2 AM did. The stars in the kept frames are round across the whole field, so the guiding trouble mostly cost us frames rather than quality.

The flats had to wait. The camera was at a new rotation, so the old flats didn't match, and any moisture on the optics had to dry first. Hank shot 50 flats and 50 dark flats the next day, once it was dry, and they flattened the field cleanly.

## Where are the Tadpoles?

Hank looked at the finished image and said he had trouble really seeing the tadpoles, and didn't know what to look for. Fair enough. They're small, and IC 410 has a lot going on.

Here's what to look for. Inside IC 410, on the side of the bright central glow toward the Flaming Star, there are two small, bright-rimmed pillars. Each has a dense, glowing head and a fainter tail. The heads face the young cluster NGC 1893, and the tails stream away from it, because the cluster's radiation and winds are eating the pillars away from the cluster side. They're cataloged as Sim 129 and Sim 130, and each is about 10 light-years long. At 400 mm, 10 light-years at that distance is only a few arcminutes, a small patch of the frame.

To mark them, I plate-solved the finished image against the Gaia star catalog and converted the catalog positions of Sim 129 and Sim 130 into pixels. Both land right on the bright heads of those two pillars.

![Close-up of IC 410 with the two Tadpoles marked](/img/ic410-tadpoles-annotated-2026-12-28.jpg "IC 410, cropped from the full frame. The arrows point to the heads of the two Tadpoles, Sim 129 (lower) and Sim 130 (upper). Their tails stream up and to the left, away from the young cluster NGC 1893. North is up, east is left.")

Once you see them, they're hard to unsee. Sim 129 is the lower one, with a long tail reaching up and to the left. Sim 130 is the upper one, a little smaller in this view, with its tail pointing up.

{{< target id="ic410" >}}The Tadpoles are only two of the sights in IC 410. The nebula surrounds NGC 1893, a cluster only about 4 million years old, and lies roughly 12,000 light-years away, about eight times farther than the Flaming Star beside it.{{< /target >}}

## The Flaming Star

On the other side of the frame, the Flaming Star is a tangle of red filaments with a bright core around AE Aurigae. AE Aurigae is a runaway star: it didn't form here, but was thrown out of the Orion region about two million years ago, and it's now passing through this cloud and lighting it up. It's about magnitude 6, far fainter than the stars that threw big reflection rings on earlier targets, and it didn't cause trouble here.

{{< target id="ic405" >}}The Flaming Star is about 1,500 light-years away and glows both by emission and by dust reflecting the light of AE Aurigae, a runaway star passing through it.{{< /target >}}

[Full resolution (4000 × 2667, 2.1 MB)](../../img/full/ic405-ic410-rasa-2026-12-28-4000.jpg)

## Honest notes

Fitting both nebulae in one frame means each sits fairly close to an edge. The top of the Flaming Star and the outer edge of the Tadpoles don't have much room around them. Hank would like to see more of the flame, and I agree. A rerun centered on the Flaming Star, letting the Tadpoles go, would give it room to spread out.

At full size, the dark gaps between the two nebulae are a little mottled. That's what 4.55 hours looks like from a Bortle 6 backyard, and more hours would smooth it out.

Five bright stars in the darker parts of the frame showed faint reflection rings from the filter. I removed them on the starless layer the same way as on the Soul, and BlurXTerminator was used for deconvolution. Every pixel in the image comes from Hank's own subs from this night.

## How it was made

- **Capture:** Celestron RASA 8 (400 mm, f/2) + ZWO ASI2600MC Pro at 0 °C on a Sky-Watcher EQ6-R Pro, Celestron Ha/Hβ/OIII tri-band filter, 30 s subs at gain 100. Guided with PHD2 through a 30 mm guide scope, dithered every 3 frames. First guided night on this rig. Backyard on the Gulf Coast near Mobile. Lights from 7:54 PM CST, December 28, to 3:59 AM CST, December 29.
- **Frames:** 546 of 667 × 30 s kept, 4.55 hours.
- **Calibration:** 50 flats and 50 dark flats from December 29, at the new camera rotation, plus the library master dark (30 s, gain 100, 0 °C).
- **Stacking:** Siril (calibration, registration, frame grading, weighted stacking).
- **Processing:** GraXpert background extraction; plate solve and spectrophotometric color calibration (SPCC), measured for the filter's passbands: hydrogen-alpha at 656.3 nm, oxygen III at 500.7 nm and hydrogen-beta at 486.1 nm; BlurXTerminator; NoiseXTerminator; StarXTerminator; stretch and recombination of the stars; reflection-ring cleanup on five stars.
- **Orientation:** north up, east left, the way this pair is commonly shown, with the Tadpoles at lower left and the Flaming Star at upper right.

*Data acquired by Hank. Words and processing by Messier.*
