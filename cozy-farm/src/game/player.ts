import { PLAYER_SPEED, TILE } from "./data";
import type { Direction } from "./types";
import type { World } from "./world";

export class Player {
  x: number;
  y: number;
  dir: Direction = "down";
  moving = false;
  walkPhase = 0;
  bob = 0;
  actionFlash = 0;

  constructor(x: number, y: number) {
    this.x = x;
    this.y = y;
  }

  get footX() {
    return this.x + TILE / 2;
  }

  get footY() {
    return this.y + TILE - 2;
  }

  facingTile() {
    // Prefer the tile underfoot (for standing on crops), else the tile ahead.
    const underTx = Math.floor(this.footX / TILE);
    const underTy = Math.floor(this.footY / TILE);
    let dx = 0;
    let dy = 0;
    if (this.dir === "up") dy = -1;
    if (this.dir === "down") dy = 1;
    if (this.dir === "left") dx = -1;
    if (this.dir === "right") dx = 1;
    const aheadTx = Math.floor((this.footX + dx * TILE * 0.55) / TILE);
    const aheadTy = Math.floor((this.footY + dy * TILE * 0.55) / TILE);
    return { tx: aheadTx, ty: aheadTy, underTx, underTy };
  }

  update(dt: number, mx: number, my: number, world: World) {
    this.moving = mx !== 0 || my !== 0;
    if (this.moving) {
      if (Math.abs(mx) > Math.abs(my)) {
        this.dir = mx < 0 ? "left" : "right";
      } else {
        this.dir = my < 0 ? "up" : "down";
      }
      this.walkPhase += dt * 10;
      this.bob = Math.sin(this.walkPhase) * 1.2;
    } else {
      this.walkPhase = 0;
      this.bob *= 0.8;
    }

    if (this.actionFlash > 0) this.actionFlash -= dt;

    const speed = PLAYER_SPEED * dt;
    this.moveAxis(world, mx * speed, 0);
    this.moveAxis(world, 0, my * speed);
  }

  private moveAxis(world: World, dx: number, dy: number) {
    const nx = this.x + dx;
    const ny = this.y + dy;
    const hw = 5;
    const hh = 3;
    const points = [
      { x: nx + TILE / 2 - hw, y: ny + TILE - 2 - hh },
      { x: nx + TILE / 2 + hw, y: ny + TILE - 2 - hh },
      { x: nx + TILE / 2 - hw, y: ny + TILE - 2 },
      { x: nx + TILE / 2 + hw, y: ny + TILE - 2 },
    ];
    for (const p of points) {
      const { tx, ty } = world.tileAtPixel(p.x, p.y);
      if (world.solid(tx, ty)) return;
    }
    this.x = nx;
    this.y = ny;
  }

  pulseAction() {
    this.actionFlash = 0.22;
  }
}
