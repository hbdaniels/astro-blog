import { ITEMS } from "./data";
import type { InventorySlot, ItemId } from "./types";

export class Inventory {
  slots: InventorySlot[];
  selected = 0;

  constructor(size = 8) {
    this.slots = Array.from({ length: size }, () => ({
      itemId: null,
      qty: 0,
    }));
  }

  get selectedItem(): ItemId | null {
    return this.slots[this.selected]?.itemId ?? null;
  }

  setSlot(index: number, itemId: ItemId, qty: number) {
    this.slots[index] = { itemId, qty };
  }

  select(index: number) {
    if (index >= 0 && index < this.slots.length) this.selected = index;
  }

  add(itemId: ItemId, qty = 1): boolean {
    const def = ITEMS[itemId];
    if (def.stackable) {
      const existing = this.slots.find((s) => s.itemId === itemId);
      if (existing) {
        existing.qty += qty;
        return true;
      }
    }
    const empty = this.slots.findIndex((s) => !s.itemId);
    if (empty === -1) return false;
    this.slots[empty] = { itemId, qty };
    return true;
  }

  remove(itemId: ItemId, qty = 1): boolean {
    const slot = this.slots.find((s) => s.itemId === itemId);
    if (!slot || slot.qty < qty) return false;
    slot.qty -= qty;
    if (slot.qty <= 0) {
      slot.itemId = null;
      slot.qty = 0;
    }
    return true;
  }

  count(itemId: ItemId): number {
    return this.slots
      .filter((s) => s.itemId === itemId)
      .reduce((n, s) => n + s.qty, 0);
  }

  consumeSelectedSeed(): ItemId | null {
    const item = this.selectedItem;
    if (!item) return null;
    if (ITEMS[item].kind !== "seed") return null;
    if (!this.remove(item, 1)) return null;
    return item;
  }
}
