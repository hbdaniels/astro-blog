import {
  CROPS,
  DAY_SECONDS,
  ITEMS,
  SEED_TO_CROP,
  SHOP_BUY,
  TILE,
} from "./data";
import { Input } from "./input";
import { Inventory } from "./inventory";
import { Player } from "./player";
import { Renderer } from "./renderer";
import type { ItemId } from "./types";
import { World } from "./world";

export class Game {
  world = new World();
  player = new Player(6.5 * TILE, 8 * TILE);
  inventory = new Inventory();
  input = new Input();
  renderer: Renderer;
  started = false;
  shopOpen = false;
  toastTimer = 0;
  toastEl: HTMLElement;
  dayEl: HTMLElement;
  timeEl: HTMLElement;
  goldEl: HTMLElement;
  inventoryEl: HTMLElement;
  shopOverlay: HTMLElement;
  shopList: HTMLElement;
  startOverlay: HTMLElement;

  constructor(canvas: HTMLCanvasElement, root: HTMLElement) {
    this.renderer = new Renderer(canvas);
    this.toastEl = root.querySelector(".toast")!;
    this.dayEl = root.querySelector("[data-day]")!;
    this.timeEl = root.querySelector("[data-time]")!;
    this.goldEl = root.querySelector("[data-gold]")!;
    this.inventoryEl = root.querySelector(".inventory")!;
    this.shopOverlay = root.querySelector(".shop-overlay")!;
    this.shopList = root.querySelector(".shop-list")!;
    this.startOverlay = root.querySelector(".start-overlay")!;

    this.inventory.setSlot(0, "hoe", 1);
    this.inventory.setSlot(1, "watercan", 1);
    this.inventory.setSlot(2, "seed_parsnip", 8);
    this.inventory.setSlot(3, "seed_potato", 4);

    const pad = root.querySelector(".mobile-pad") as HTMLElement;
    this.input.bindPad(pad);

    root.querySelector("[data-action]")?.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      this.input.queueAction();
    });
    root.querySelector("[data-sleep]")?.addEventListener("click", () => {
      this.trySleep();
    });
    root.querySelector("[data-shop]")?.addEventListener("click", () => {
      this.toggleShop();
    });
    root.querySelector("[data-close-shop]")?.addEventListener("click", () => {
      this.shopOpen = false;
      this.syncShop();
    });
    const helpEl = root.querySelector("[data-help]") as HTMLElement | null;
    const hideHelp = () => helpEl?.classList.add("hidden");
    root.querySelector("[data-dismiss-help]")?.addEventListener("click", hideHelp);

    root.querySelector("[data-start]")?.addEventListener("click", () => {
      this.started = true;
      this.startOverlay.style.display = "none";
      this.syncHud();
      this.toast("Welcome to Meadowside — till, plant, water, sleep!");
      window.setTimeout(hideHelp, 12000);
    });

    window.addEventListener("resize", () => this.renderer.resize());
    this.renderer.resize();
    this.renderInventory();
    this.syncHud();
    this.syncShop();
  }

  toast(msg: string) {
    this.toastEl.textContent = msg;
    this.toastEl.classList.add("show");
    this.toastTimer = 2.4;
  }

  timeLabel(): string {
    const hours = (this.world.timeOfDay * 16 + 6) % 24; // 6am start-ish over day
    const h = Math.floor(hours);
    const m = Math.floor((hours - h) * 60);
    const ampm = h >= 12 ? "PM" : "AM";
    const h12 = ((h + 11) % 12) + 1;
    return `${h12}:${m.toString().padStart(2, "0")} ${ampm}`;
  }

  syncHud() {
    this.dayEl.textContent = `Day ${this.world.day}`;
    this.timeEl.textContent = this.timeLabel();
    this.goldEl.textContent = `${this.world.gold}g`;
  }

  renderInventory() {
    this.inventoryEl.innerHTML = "";
    this.inventory.slots.forEach((slot, i) => {
      const btn = document.createElement("button");
      btn.className = `slot${i === this.inventory.selected ? " selected" : ""}`;
      btn.type = "button";
      if (slot.itemId) {
        const def = ITEMS[slot.itemId];
        btn.innerHTML = `<span class="icon">${def.icon}</span><span class="label">${def.name}</span>${
          def.stackable ? `<span class="qty">${slot.qty}</span>` : ""
        }`;
      }
      btn.addEventListener("click", () => {
        this.inventory.select(i);
        this.renderInventory();
      });
      this.inventoryEl.appendChild(btn);
    });
  }

  syncShop() {
    this.shopOverlay.classList.toggle("open", this.shopOpen);
    if (!this.shopOpen) return;
    this.shopList.innerHTML = "";

    for (const id of SHOP_BUY) {
      const def = ITEMS[id];
      const cropKey = SEED_TO_CROP[id]!;
      const price = CROPS[cropKey].seedPrice;
      this.shopList.appendChild(
        this.shopRow(
          `${def.icon} ${def.name} seeds`,
          `Grows into ${CROPS[cropKey].name}. ${price}g`,
          `Buy ${price}g`,
          () => this.buySeed(id, price),
        ),
      );
    }

    // Sell crops
    const cropIds: ItemId[] = ["crop_parsnip", "crop_potato", "crop_berry"];
    for (const id of cropIds) {
      const count = this.inventory.count(id);
      if (count <= 0) continue;
      const def = ITEMS[id];
      const crop = Object.values(CROPS).find((c) => c.cropId === id)!;
      this.shopList.appendChild(
        this.shopRow(
          `${def.icon} ${def.name} ×${count}`,
          `Sell for ${crop.sellPrice}g each`,
          "Sell all",
          () => this.sellCrop(id, crop.sellPrice),
        ),
      );
    }
  }

  private shopRow(
    name: string,
    desc: string,
    actionLabel: string,
    onClick: () => void,
  ) {
    const row = document.createElement("div");
    row.className = "shop-row";
    row.innerHTML = `<div class="info"><div class="name">${name}</div><div class="desc">${desc}</div></div>`;
    const btn = document.createElement("button");
    btn.className = "btn primary";
    btn.textContent = actionLabel;
    btn.addEventListener("click", onClick);
    row.appendChild(btn);
    return row;
  }

  buySeed(id: ItemId, price: number) {
    if (this.world.gold < price) {
      this.toast("Not enough gold.");
      return;
    }
    if (!this.inventory.add(id, 1)) {
      this.toast("Inventory full.");
      return;
    }
    this.world.gold -= price;
    this.toast(`Bought ${ITEMS[id].name} seeds.`);
    this.renderInventory();
    this.syncHud();
    this.syncShop();
  }

  sellCrop(id: ItemId, price: number) {
    const count = this.inventory.count(id);
    if (count <= 0) return;
    this.inventory.remove(id, count);
    this.world.gold += price * count;
    this.toast(`Sold ${count} ${ITEMS[id].name} for ${price * count}g.`);
    this.renderInventory();
    this.syncHud();
    this.syncShop();
  }

  toggleShop() {
    if (!this.shopOpen && !this.world.nearShop(this.player.footX, this.player.footY)) {
      this.toast("Walk over to the blue stall to shop.");
      return;
    }
    this.shopOpen = !this.shopOpen;
    this.syncShop();
  }

  trySleep() {
    if (!this.world.nearHouse(this.player.footX, this.player.footY)) {
      this.toast("Head home (brown cottage) to sleep and grow crops.");
      return;
    }
    this.world.advanceDay();
    this.shopOpen = false;
    this.syncShop();
    this.syncHud();
    this.toast(`Good morning! Day ${this.world.day} begins.`);
  }

  /** Prefer underfoot tile for crop interactions, else facing tile. */
  private targetTiles() {
    const face = this.player.facingTile();
    const candidates = [
      { tx: face.underTx, ty: face.underTy },
      { tx: face.tx, ty: face.ty },
    ];
    // Dedupe if standing still on same cell
    if (face.underTx === face.tx && face.underTy === face.ty) {
      return [{ tx: face.tx, ty: face.ty }];
    }
    return candidates;
  }

  useTool() {
    const item = this.inventory.selectedItem;
    this.player.pulseAction();

    if (!item) {
      this.toast("Select a tool or seed in your bag.");
      return;
    }

    const targets = this.targetTiles();

    // Harvest ripe crop underfoot or ahead
    for (const { tx, ty } of targets) {
      const ripe = this.world.crops[ty]?.[tx];
      if (!ripe) continue;
      const def = CROPS[ripe.cropId];
      if (ripe.stage >= def.stages - 1) {
        if (!this.inventory.add(def.cropId, 1)) {
          this.toast("Inventory full — sell crops at the stall first.");
          return;
        }
        this.world.harvest(tx, ty);
        this.toast(`Harvested ${def.name}!`);
        this.renderInventory();
        return;
      }
    }

    if (item === "hoe") {
      for (const { tx, ty } of targets) {
        if (this.world.till(tx, ty)) {
          this.toast("Tilled the soil.");
          return;
        }
      }
      this.toast("Hoe works on the brown farm plots.");
      return;
    }

    if (item === "watercan") {
      for (const { tx, ty } of targets) {
        if (this.world.water(tx, ty)) {
          this.toast("Glug — watered!");
          return;
        }
      }
      this.toast("Nothing to water here.");
      return;
    }

    if (ITEMS[item].kind === "seed") {
      const cropKey = SEED_TO_CROP[item];
      if (!cropKey) return;
      for (const { tx, ty } of targets) {
        if (this.world.tiles[ty]?.[tx] !== "tilled") continue;
        if (this.world.crops[ty][tx]) {
          this.toast("Something is already growing there.");
          return;
        }
        const used = this.inventory.consumeSelectedSeed();
        if (!used) return;
        this.world.plant(tx, ty, cropKey);
        this.toast(`Planted ${CROPS[cropKey].name}. Remember to water!`);
        this.renderInventory();
        return;
      }
      this.toast("Till the soil first, then plant.");
    }
  }

  update(dt: number) {
    if (!this.started) {
      this.renderer.draw(this.world, this.player, dt);
      return;
    }

    if (this.toastTimer > 0) {
      this.toastTimer -= dt;
      if (this.toastTimer <= 0) this.toastEl.classList.remove("show");
    }

    const slot = this.input.consumeSlotKeys();
    if (slot !== null) {
      this.inventory.select(slot);
      this.renderInventory();
    }

    if (this.input.consumeShopToggle()) this.toggleShop();

    if (!this.shopOpen) {
      const mv = this.input.moveVector();
      this.player.update(dt, mv.x, mv.y, this.world);
      if (this.input.consumeAction()) this.useTool();
      if (this.input.consumeSleep()) this.trySleep();
      this.world.tickTime(dt, DAY_SECONDS);
    } else {
      this.input.consumeAction();
      this.input.consumeSleep();
    }

    this.world.updateParticles(dt);
    this.syncHud();
    this.renderer.draw(this.world, this.player, dt);
    this.input.endFrame();
  }

  start() {
    let last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      this.update(dt);
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }
}
