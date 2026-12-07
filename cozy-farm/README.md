# Meadowside Farm

A cozy Stardew-inspired browser farming game — plant, water, harvest, and sleep through the days on a tiny pixel farm.

Built with **Vite + TypeScript + Canvas 2D**. No backend, no assets pack — everything is drawn procedurally for a shippable first slice.

## Play locally

```bash
cd cozy-farm
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

Production build:

```bash
npm run build
npm run preview
```

## Playable slice (v1)

- Walk the farm tilemap with **WASD / arrow keys** (on-screen D-pad on mobile)
- **Hoe** brown plots, **plant** seeds, **water** crops, **harvest** when ripe
- Hotbar inventory: tools, seeds, and harvested crops (`1–8` to select)
- **Sleep at the cottage** (`Enter` / Sleep button) to advance the day and grow watered crops
- **Shop stall** (`Q` when nearby): buy seeds, sell crops, close the loop with gold
- Day clock drifts toward evening (~3 min); sleep at the cottage resets to morning and grows watered crops
- Polish: walk bob/leg cycle, crop growth stages with sway, watering splash particles, harvest sparks
- Help tip auto-hides (or tap ×) so the cottage stays visible

## Controls

| Input | Action |
| --- | --- |
| WASD / Arrows | Move |
| Space / E | Use selected tool or seed (or harvest) |
| 1–8 | Select inventory slot |
| Enter / Z | Sleep (must be next to the house) |
| Q / Esc | Open/close shop (near the blue stall) |

## Loop tip

1. Select the hoe → till dirt plots  
2. Select seeds → plant on tilled soil  
3. Select watering can → water each crop  
4. Sleep at the house  
5. Repeat until crops are ripe → face them and Use to harvest → sell at the stall  

## Project layout

```
cozy-farm/
  src/
    main.ts          # UI shell + boot
    style.css        # cozy HUD chrome
    game/
      game.ts        # core loop & interactions
      world.ts       # tilemap, crops, day, particles
      player.ts      # movement & facing
      inventory.ts   # hotbar
      renderer.ts    # pixel canvas draw
      input.ts       # keyboard + touch pads
      data.ts        # crop/item defs
```
