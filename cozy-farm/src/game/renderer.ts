import { CROPS, MAP_H, MAP_W, TILE } from "./data";
import type { Player } from "./player";
import type { World } from "./world";

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace("#", "");
  return [
    parseInt(h.slice(0, 2), 16),
    parseInt(h.slice(2, 4), 16),
    parseInt(h.slice(4, 6), 16),
  ];
}

function mixHex(a: string, b: string, t: number): string {
  const A = hexToRgb(a);
  const B = hexToRgb(b);
  const r = Math.round(lerp(A[0], B[0], t));
  const g = Math.round(lerp(A[1], B[1], t));
  const bl = Math.round(lerp(A[2], B[2], t));
  return `rgb(${r},${g},${bl})`;
}

export class Renderer {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  wind = 0;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas unsupported");
    this.ctx = ctx;
    this.ctx.imageSmoothingEnabled = false;
  }

  resize() {
    const parent = this.canvas.parentElement!;
    const cssW = parent.clientWidth;
    const cssH = parent.clientHeight;
    const worldW = MAP_W * TILE;
    const worldH = MAP_H * TILE;
    const scale = Math.max(
      2,
      Math.floor(Math.min(cssW / worldW, cssH / worldH)),
    );
    this.canvas.width = worldW;
    this.canvas.height = worldH;
    this.canvas.style.width = `${worldW * scale}px`;
    this.canvas.style.height = `${worldH * scale}px`;
    this.ctx.imageSmoothingEnabled = false;
  }

  skyColor(t: number): string {
    // morning -> noon -> dusk -> night
    if (t < 0.25) return mixHex("#7ec8e3", "#a8d8f0", t / 0.25);
    if (t < 0.55) return mixHex("#a8d8f0", "#7eb8d8", (t - 0.25) / 0.3);
    if (t < 0.72) return mixHex("#7eb8d8", "#e8a87c", (t - 0.55) / 0.17);
    if (t < 0.85) return mixHex("#e8a87c", "#3a4060", (t - 0.72) / 0.13);
    return mixHex("#3a4060", "#1a2744", Math.min(1, (t - 0.85) / 0.15));
  }

  draw(world: World, player: Player, dt: number) {
    this.wind += dt;
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;
    ctx.clearRect(0, 0, w, h);

    // Sky backdrop
    ctx.fillStyle = this.skyColor(world.timeOfDay);
    ctx.fillRect(0, 0, w, h);

    // Soft distant hills
    ctx.fillStyle = "rgba(45, 90, 55, 0.35)";
    ctx.fillRect(0, h * 0.15, w, h);

    for (let y = 0; y < MAP_H; y++) {
      for (let x = 0; x < MAP_W; x++) {
        this.drawTile(world, x, y);
      }
    }

    // Crops (drawn after tiles so they sit on soil)
    for (let y = 0; y < MAP_H; y++) {
      for (let x = 0; x < MAP_W; x++) {
        const crop = world.crops[y][x];
        if (crop) this.drawCrop(x, y, crop.cropId, crop.stage, crop.watered);
      }
    }

    this.drawPlayer(player);
    this.drawParticles(world);

    // Day/night veil
    const night = world.timeOfDay > 0.7 ? (world.timeOfDay - 0.7) / 0.3 : 0;
    if (night > 0) {
      ctx.fillStyle = `rgba(12, 18, 40, ${night * 0.45})`;
      ctx.fillRect(0, 0, w, h);
    }

    // Target tile highlight (underfoot if interactive, else ahead)
    const face = player.facingTile();
    let hx = face.tx;
    let hy = face.ty;
    const underCrop = world.crops[face.underTy]?.[face.underTx];
    const underTile = world.tiles[face.underTy]?.[face.underTx];
    if (
      underCrop ||
      underTile === "dirt" ||
      underTile === "tilled"
    ) {
      hx = face.underTx;
      hy = face.underTy;
    }
    if (world.inBounds(hx, hy)) {
      ctx.strokeStyle = "rgba(255, 255, 220, 0.55)";
      ctx.lineWidth = 1;
      ctx.strokeRect(hx * TILE + 0.5, hy * TILE + 0.5, TILE - 1, TILE - 1);
    }
  }

  private drawTile(world: World, x: number, y: number) {
    const ctx = this.ctx;
    const px = x * TILE;
    const py = y * TILE;
    const kind = world.tiles[y][x];
    const checker = (x + y) % 2 === 0;

    switch (kind) {
      case "grass": {
        ctx.fillStyle = checker ? "#4a8f45" : "#448540";
        ctx.fillRect(px, py, TILE, TILE);
        // Tiny flowers / blades
        ctx.fillStyle = "#6ab85a";
        if ((x * 7 + y * 13) % 5 === 0) ctx.fillRect(px + 4, py + 6, 1, 3);
        if ((x * 3 + y * 11) % 7 === 0) {
          ctx.fillStyle = "#e8c547";
          ctx.fillRect(px + 10, py + 8, 2, 2);
        }
        if ((x * 5 + y * 9) % 11 === 0) {
          ctx.fillStyle = "#e87a9a";
          ctx.fillRect(px + 6, py + 10, 2, 2);
        }
        break;
      }
      case "path": {
        ctx.fillStyle = checker ? "#c4a574" : "#b89868";
        ctx.fillRect(px, py, TILE, TILE);
        ctx.fillStyle = "#a88858";
        ctx.fillRect(px + 3, py + 5, 2, 2);
        ctx.fillRect(px + 10, py + 9, 2, 2);
        break;
      }
      case "dirt": {
        ctx.fillStyle = checker ? "#8b5a2b" : "#7a4e26";
        ctx.fillRect(px, py, TILE, TILE);
        ctx.fillStyle = "#6b4423";
        ctx.fillRect(px + 2, py + 4, 1, 1);
        ctx.fillRect(px + 11, py + 10, 1, 1);
        break;
      }
      case "tilled": {
        const watered =
          !!world.crops[y][x]?.watered ||
          // wet look briefly after watering empty tilled soil via particle proximity — skip
          false;
        ctx.fillStyle = watered ? "#5a3a1a" : "#6b4423";
        ctx.fillRect(px, py, TILE, TILE);
        // Furrows
        ctx.fillStyle = "#4a3015";
        for (let i = 2; i < TILE; i += 3) {
          ctx.fillRect(px + 1, py + i, TILE - 2, 1);
        }
        if (world.crops[y][x]?.watered) {
          ctx.fillStyle = "rgba(80, 140, 180, 0.25)";
          ctx.fillRect(px, py, TILE, TILE);
        }
        break;
      }
      case "water": {
        const wave = Math.sin(this.wind * 2 + x * 0.7 + y * 0.5) * 0.5 + 0.5;
        ctx.fillStyle = mixHex("#3a7ca5", "#5a9cc5", wave);
        ctx.fillRect(px, py, TILE, TILE);
        ctx.fillStyle = "rgba(200, 230, 255, 0.35)";
        ctx.fillRect(px + 2, py + 3 + Math.floor(wave * 2), 5, 1);
        ctx.fillRect(px + 8, py + 9 - Math.floor(wave * 2), 4, 1);
        break;
      }
      case "fence": {
        ctx.fillStyle = "#4a8f45";
        ctx.fillRect(px, py, TILE, TILE);
        ctx.fillStyle = "#8b5a2b";
        ctx.fillRect(px + 2, py + 2, 3, 12);
        ctx.fillRect(px + 11, py + 2, 3, 12);
        ctx.fillRect(px + 2, py + 5, 12, 2);
        ctx.fillRect(px + 2, py + 10, 12, 2);
        break;
      }
      case "house": {
        // Floor/base under house cluster — draw roofed cottage silhouette per tile
        ctx.fillStyle = "#6b4423";
        ctx.fillRect(px, py, TILE, TILE);
        const localX = x - 2;
        const localY = y - 2;
        if (localY === 0) {
          // Roof
          ctx.fillStyle = "#a83828";
          ctx.fillRect(px, py, TILE, TILE);
          ctx.fillStyle = "#c45038";
          ctx.fillRect(px + 2, py + 4, TILE - 4, 2);
        } else {
          ctx.fillStyle = "#e8d4a8";
          ctx.fillRect(px, py, TILE, TILE);
          if (localX === 1 && localY === 2) {
            // Door
            ctx.fillStyle = "#5a3a1a";
            ctx.fillRect(px + 4, py + 4, 8, 12);
          } else if (localY === 1) {
            ctx.fillStyle = "#5a9cc5";
            ctx.fillRect(px + 5, py + 5, 6, 6);
          }
        }
        break;
      }
      case "shop": {
        ctx.fillStyle = "#c4a574";
        ctx.fillRect(px, py, TILE, TILE);
        ctx.fillStyle = "#2d6b8a";
        ctx.fillRect(px, py, TILE, 6);
        ctx.fillStyle = "#e8c547";
        ctx.fillRect(px + 3, py + 8, 10, 6);
        ctx.fillStyle = "#1e2a1a";
        ctx.fillRect(px + 5, py + 10, 6, 2);
        break;
      }
      case "rock": {
        ctx.fillStyle = "#4a8f45";
        ctx.fillRect(px, py, TILE, TILE);
        ctx.fillStyle = "#7a7a7a";
        ctx.fillRect(px + 3, py + 5, 10, 8);
        ctx.fillStyle = "#9a9a9a";
        ctx.fillRect(px + 4, py + 6, 4, 3);
        break;
      }
    }
  }

  private drawCrop(
    x: number,
    y: number,
    cropId: string,
    stage: number,
    watered: boolean,
  ) {
    const ctx = this.ctx;
    const def = CROPS[cropId];
    if (!def) return;
    const px = x * TILE;
    const py = y * TILE;
    const sway = Math.sin(this.wind * 3 + x + y) * (stage > 1 ? 1 : 0);

    if (watered) {
      ctx.fillStyle = "rgba(80, 140, 180, 0.22)";
      ctx.fillRect(px, py, TILE, TILE);
    }

    if (stage === 0) {
      // Seed sprout
      ctx.fillStyle = "#5a3a1a";
      ctx.fillRect(px + 7, py + 10, 2, 2);
      ctx.fillStyle = def.color;
      ctx.fillRect(px + 7 + sway, py + 7, 2, 3);
      return;
    }

    if (stage === 1) {
      ctx.fillStyle = def.color;
      ctx.fillRect(px + 7 + sway, py + 6, 2, 6);
      ctx.fillRect(px + 5 + sway, py + 7, 2, 2);
      ctx.fillRect(px + 9 + sway, py + 8, 2, 2);
      return;
    }

    if (stage === 2) {
      ctx.fillStyle = def.color;
      ctx.fillRect(px + 7 + sway, py + 4, 2, 9);
      ctx.fillRect(px + 4 + sway, py + 6, 3, 3);
      ctx.fillRect(px + 9 + sway, py + 7, 3, 3);
      return;
    }

    // Near ripe / ripe
    const ripe = stage >= def.stages - 1;
    ctx.fillStyle = def.color;
    ctx.fillRect(px + 7 + sway, py + 3, 2, 10);
    ctx.fillRect(px + 3 + sway, py + 5, 4, 4);
    ctx.fillRect(px + 9 + sway, py + 6, 4, 4);
    ctx.fillStyle = ripe ? def.ripeColor : mixHex(def.color, def.ripeColor, 0.5);
    if (cropId === "berry") {
      ctx.fillRect(px + 4 + sway, py + 4, 3, 3);
      ctx.fillRect(px + 9 + sway, py + 5, 3, 3);
      if (ripe) ctx.fillRect(px + 6 + sway, py + 8, 3, 3);
    } else if (cropId === "potato") {
      ctx.fillRect(px + 5 + sway, py + 9, 6, 4);
    } else {
      // parsnip root peek / leafy top
      ctx.fillRect(px + 6 + sway, py + 8, 4, 5);
      ctx.fillStyle = "#e8e0a0";
      if (ripe) ctx.fillRect(px + 7 + sway, py + 10, 2, 3);
    }

    // Gentle ripe shimmer
    if (ripe && Math.sin(this.wind * 6 + x * 2) > 0.7) {
      ctx.fillStyle = "rgba(255, 255, 200, 0.7)";
      ctx.fillRect(px + 10, py + 3, 1, 1);
    }
  }

  private drawPlayer(player: Player) {
    const ctx = this.ctx;
    const px = Math.round(player.x);
    const py = Math.round(player.y + player.bob);
    const step = player.moving ? Math.floor(player.walkPhase) % 2 : 0;

    // Shadow
    ctx.fillStyle = "rgba(0,0,0,0.25)";
    ctx.fillRect(px + 3, py + 13, 10, 3);

    // Legs
    ctx.fillStyle = "#3a4a6a";
    if (player.dir === "left" || player.dir === "right") {
      ctx.fillRect(px + 4, py + 11, 3, 4 + (step ? 1 : 0));
      ctx.fillRect(px + 9, py + 11, 3, 4 + (step ? 0 : 1));
    } else {
      ctx.fillRect(px + 5, py + 11, 2, 4);
      ctx.fillRect(px + 9, py + 11, 2, 4 + (step ? 1 : 0));
    }

    // Body overalls
    ctx.fillStyle = "#3d6b9a";
    ctx.fillRect(px + 4, py + 6, 8, 6);
    ctx.fillStyle = "#e8c547";
    ctx.fillRect(px + 6, py + 7, 4, 2);

    // Head
    ctx.fillStyle = "#f0c8a0";
    ctx.fillRect(px + 5, py + 2, 6, 5);

    // Hair
    ctx.fillStyle = "#5a3a1a";
    ctx.fillRect(px + 5, py + 1, 6, 2);
    if (player.dir !== "up") {
      ctx.fillRect(px + 4, py + 2, 1, 2);
      ctx.fillRect(px + 11, py + 2, 1, 2);
    }

    // Face
    if (player.dir !== "up") {
      ctx.fillStyle = "#1e2a1a";
      if (player.dir === "down") {
        ctx.fillRect(px + 6, py + 4, 1, 1);
        ctx.fillRect(px + 9, py + 4, 1, 1);
      } else if (player.dir === "left") {
        ctx.fillRect(px + 5, py + 4, 1, 1);
      } else {
        ctx.fillRect(px + 10, py + 4, 1, 1);
      }
    }

    // Arms / tool flash
    ctx.fillStyle = "#f0c8a0";
    if (player.actionFlash > 0) {
      const raise = Math.sin((1 - player.actionFlash / 0.22) * Math.PI) * 4;
      if (player.dir === "right") ctx.fillRect(px + 12, py + 6 - raise, 2, 4);
      else if (player.dir === "left") ctx.fillRect(px + 2, py + 6 - raise, 2, 4);
      else ctx.fillRect(px + 3, py + 5 - raise, 2, 4);
      ctx.fillStyle = "#c4a574";
      if (player.dir === "right") ctx.fillRect(px + 13, py + 3 - raise, 2, 4);
      else if (player.dir === "left") ctx.fillRect(px + 1, py + 3 - raise, 2, 4);
      else ctx.fillRect(px + 2, py + 2 - raise, 2, 4);
    } else {
      ctx.fillRect(px + 3, py + 7, 2, 3);
      ctx.fillRect(px + 11, py + 7, 2, 3);
    }
  }

  private drawParticles(world: World) {
    const ctx = this.ctx;
    for (const p of world.particles) {
      const a = Math.max(0, p.life / p.maxLife);
      ctx.globalAlpha = a;
      ctx.fillStyle = p.color;
      const s = Math.max(1, Math.round(p.size));
      ctx.fillRect(Math.round(p.x), Math.round(p.y), s, s);
    }
    ctx.globalAlpha = 1;
  }
}
