import { CROPS, MAP_H, MAP_W, TILE } from "./data";
import type { CropCell, CropId, Particle, TileKind } from "./types";

export class World {
  tiles: TileKind[][];
  crops: (CropCell | null)[][];
  particles: Particle[] = [];
  day = 1;
  timeOfDay = 0.22; // 0..1, morning start
  gold = 100;

  constructor() {
    this.tiles = Array.from({ length: MAP_H }, () =>
      Array.from({ length: MAP_W }, () => "grass" as TileKind),
    );
    this.crops = Array.from({ length: MAP_H }, () =>
      Array.from({ length: MAP_W }, () => null),
    );
    this.generate();
  }

  private generate() {
    // Path ring + farm plots
    for (let y = 0; y < MAP_H; y++) {
      for (let x = 0; x < MAP_W; x++) {
        // Outer fence
        if (x === 0 || y === 0 || x === MAP_W - 1 || y === MAP_H - 1) {
          this.tiles[y][x] = "fence";
          continue;
        }
        // Pond
        if (x >= 18 && x <= 21 && y >= 10 && y <= 13) {
          this.tiles[y][x] = "water";
          continue;
        }
        // House
        if (x >= 2 && x <= 5 && y >= 2 && y <= 4) {
          this.tiles[y][x] = "house";
          continue;
        }
        // Shop stall
        if (x >= 19 && x <= 21 && y >= 2 && y <= 3) {
          this.tiles[y][x] = "shop";
          continue;
        }
        // Path from house to field
        if (
          (x === 6 && y >= 3 && y <= 8) ||
          (y === 8 && x >= 6 && x <= 16) ||
          (x >= 8 && x <= 16 && y === 2)
        ) {
          this.tiles[y][x] = "path";
          continue;
        }
        // Farmable dirt plots
        if (x >= 8 && x <= 16 && y >= 5 && y <= 11) {
          this.tiles[y][x] = "dirt";
          continue;
        }
        // Decorative rocks
        if ((x === 14 && y === 3) || (x === 3 && y === 12) || (x === 17 && y === 14)) {
          this.tiles[y][x] = "rock";
          continue;
        }
        this.tiles[y][x] = "grass";
      }
    }
    // Gate opening on south
    this.tiles[MAP_H - 1][11] = "path";
    this.tiles[MAP_H - 1][12] = "path";
  }

  inBounds(tx: number, ty: number) {
    return tx >= 0 && ty >= 0 && tx < MAP_W && ty < MAP_H;
  }

  solid(tx: number, ty: number): boolean {
    if (!this.inBounds(tx, ty)) return true;
    const t = this.tiles[ty][tx];
    return t === "fence" || t === "water" || t === "rock" || t === "house" || t === "shop";
  }

  tileAtPixel(px: number, py: number) {
    return {
      tx: Math.floor(px / TILE),
      ty: Math.floor(py / TILE),
    };
  }

  till(tx: number, ty: number): boolean {
    if (!this.inBounds(tx, ty)) return false;
    if (this.tiles[ty][tx] !== "dirt") return false;
    this.tiles[ty][tx] = "tilled";
    this.spawnDust(tx, ty);
    return true;
  }

  plant(tx: number, ty: number, cropId: CropId): boolean {
    if (!this.inBounds(tx, ty)) return false;
    if (this.tiles[ty][tx] !== "tilled") return false;
    if (this.crops[ty][tx]) return false;
    this.crops[ty][tx] = {
      cropId,
      stage: 0,
      watered: false,
      growthProgress: 0,
    };
    return true;
  }

  water(tx: number, ty: number): boolean {
    if (!this.inBounds(tx, ty)) return false;
    const crop = this.crops[ty][tx];
    const tile = this.tiles[ty][tx];
    if (tile !== "tilled" && !crop) return false;
    if (crop) {
      if (crop.watered) return false;
      crop.watered = true;
    }
    this.spawnSplash(tx, ty);
    return true;
  }

  harvest(tx: number, ty: number): CropCell | null {
    if (!this.inBounds(tx, ty)) return null;
    const crop = this.crops[ty][tx];
    if (!crop) return null;
    const def = CROPS[crop.cropId];
    if (crop.stage < def.stages - 1) return null;
    this.crops[ty][tx] = null;
    this.tiles[ty][tx] = "dirt";
    this.spawnSpark(tx, ty, def.ripeColor);
    return crop;
  }

  advanceDay() {
    this.day += 1;
    this.timeOfDay = 0.2;
    for (let y = 0; y < MAP_H; y++) {
      for (let x = 0; x < MAP_W; x++) {
        const crop = this.crops[y][x];
        if (!crop) continue;
        const def = CROPS[crop.cropId];
        if (crop.watered && crop.stage < def.stages - 1) {
          crop.growthProgress += 1;
          if (crop.growthProgress >= def.daysPerStage) {
            crop.stage += 1;
            crop.growthProgress = 0;
          }
        }
        crop.watered = false;
      }
    }
  }

  tickTime(dt: number, daySeconds: number) {
    this.timeOfDay += dt / daySeconds;
    if (this.timeOfDay >= 1) this.timeOfDay = 0.98;
  }

  spawnSplash(tx: number, ty: number) {
    const cx = tx * TILE + TILE / 2;
    const cy = ty * TILE + TILE / 2;
    for (let i = 0; i < 10; i++) {
      const a = Math.random() * Math.PI * 2;
      const s = 20 + Math.random() * 40;
      this.particles.push({
        x: cx,
        y: cy,
        vx: Math.cos(a) * s,
        vy: Math.sin(a) * s - 20,
        life: 0.35 + Math.random() * 0.25,
        maxLife: 0.6,
        color: i % 2 ? "#7ec8e3" : "#a8e0f0",
        size: 1 + Math.random() * 1.5,
        kind: "splash",
      });
    }
  }

  spawnDust(tx: number, ty: number) {
    const cx = tx * TILE + TILE / 2;
    const cy = ty * TILE + TILE / 2;
    for (let i = 0; i < 8; i++) {
      this.particles.push({
        x: cx + (Math.random() - 0.5) * 8,
        y: cy + (Math.random() - 0.5) * 4,
        vx: (Math.random() - 0.5) * 30,
        vy: -10 - Math.random() * 20,
        life: 0.4 + Math.random() * 0.2,
        maxLife: 0.6,
        color: "#a07848",
        size: 1 + Math.random(),
        kind: "dust",
      });
    }
  }

  spawnSpark(tx: number, ty: number, color: string) {
    const cx = tx * TILE + TILE / 2;
    const cy = ty * TILE + TILE / 2;
    for (let i = 0; i < 12; i++) {
      const a = Math.random() * Math.PI * 2;
      const s = 15 + Math.random() * 50;
      this.particles.push({
        x: cx,
        y: cy,
        vx: Math.cos(a) * s,
        vy: Math.sin(a) * s - 30,
        life: 0.45 + Math.random() * 0.3,
        maxLife: 0.75,
        color,
        size: 1.2 + Math.random() * 1.5,
        kind: "spark",
      });
    }
  }

  updateParticles(dt: number) {
    for (const p of this.particles) {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 60 * dt;
      p.life -= dt;
    }
    this.particles = this.particles.filter((p) => p.life > 0);
  }

  nearShop(px: number, py: number): boolean {
    const { tx, ty } = this.tileAtPixel(px, py);
    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        const x = tx + dx;
        const y = ty + dy;
        if (this.inBounds(x, y) && this.tiles[y][x] === "shop") return true;
      }
    }
    return false;
  }

  nearHouse(px: number, py: number): boolean {
    const { tx, ty } = this.tileAtPixel(px, py);
    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        const x = tx + dx;
        const y = ty + dy;
        if (this.inBounds(x, y) && this.tiles[y][x] === "house") return true;
      }
    }
    return false;
  }
}
