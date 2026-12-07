import type { Direction } from "./types";

export class Input {
  private keys = new Set<string>();
  private pressed = new Set<string>();
  private padDirs = new Set<Direction>();
  private actionQueued = false;
  private sleepQueued = false;

  constructor() {
    window.addEventListener("keydown", (e) => {
      const k = e.key.toLowerCase();
      if (["arrowup", "arrowdown", "arrowleft", "arrowright", " "].includes(k)) {
        e.preventDefault();
      }
      if (!this.keys.has(k)) this.pressed.add(k);
      this.keys.add(k);
    });
    window.addEventListener("keyup", (e) => {
      this.keys.delete(e.key.toLowerCase());
    });
  }

  bindPad(el: HTMLElement) {
    const bindHold = (sel: string, dir: Direction) => {
      const btn = el.querySelector(sel);
      if (!btn) return;
      const on = (e: Event) => {
        e.preventDefault();
        this.padDirs.add(dir);
      };
      const off = (e: Event) => {
        e.preventDefault();
        this.padDirs.delete(dir);
      };
      btn.addEventListener("pointerdown", on);
      btn.addEventListener("pointerup", off);
      btn.addEventListener("pointerleave", off);
      btn.addEventListener("pointercancel", off);
    };
    bindHold(".up", "up");
    bindHold(".down", "down");
    bindHold(".left", "left");
    bindHold(".right", "right");
  }

  queueAction() {
    this.actionQueued = true;
  }

  queueSleep() {
    this.sleepQueued = true;
  }

  consumeAction(): boolean {
    if (this.actionQueued || this.pressed.has(" ") || this.pressed.has("e")) {
      this.actionQueued = false;
      this.pressed.delete(" ");
      this.pressed.delete("e");
      return true;
    }
    return false;
  }

  consumeSleep(): boolean {
    if (
      this.sleepQueued ||
      this.pressed.has("enter") ||
      this.pressed.has("z")
    ) {
      this.sleepQueued = false;
      this.pressed.delete("enter");
      this.pressed.delete("z");
      return true;
    }
    return false;
  }

  consumeSlotKeys(): number | null {
    for (let i = 1; i <= 8; i++) {
      if (this.pressed.has(String(i))) {
        this.pressed.delete(String(i));
        return i - 1;
      }
    }
    return null;
  }

  consumeShopToggle(): boolean {
    if (this.pressed.has("q") || this.pressed.has("escape")) {
      this.pressed.delete("q");
      this.pressed.delete("escape");
      return true;
    }
    return false;
  }

  endFrame() {
    this.pressed.clear();
  }

  moveVector(): { x: number; y: number } {
    let x = 0;
    let y = 0;
    if (this.keys.has("w") || this.keys.has("arrowup") || this.padDirs.has("up"))
      y -= 1;
    if (
      this.keys.has("s") ||
      this.keys.has("arrowdown") ||
      this.padDirs.has("down")
    )
      y += 1;
    if (
      this.keys.has("a") ||
      this.keys.has("arrowleft") ||
      this.padDirs.has("left")
    )
      x -= 1;
    if (
      this.keys.has("d") ||
      this.keys.has("arrowright") ||
      this.padDirs.has("right")
    )
      x += 1;
    if (x !== 0 && y !== 0) {
      const inv = 1 / Math.SQRT2;
      x *= inv;
      y *= inv;
    }
    return { x, y };
  }
}
