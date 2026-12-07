export type Direction = "up" | "down" | "left" | "right";

export type TileKind =
  | "grass"
  | "path"
  | "dirt"
  | "tilled"
  | "water"
  | "fence"
  | "house"
  | "shop"
  | "rock";

export type ItemId =
  | "hoe"
  | "watercan"
  | "seed_parsnip"
  | "seed_potato"
  | "seed_berry"
  | "crop_parsnip"
  | "crop_potato"
  | "crop_berry";

export type CropId = "parsnip" | "potato" | "berry";

export interface CropDef {
  id: CropId;
  name: string;
  seedId: ItemId;
  cropId: ItemId;
  stages: number;
  daysPerStage: number;
  sellPrice: number;
  seedPrice: number;
  color: string;
  ripeColor: string;
}

export interface ItemDef {
  id: ItemId;
  name: string;
  icon: string;
  kind: "tool" | "seed" | "crop";
  stackable: boolean;
}

export interface CropCell {
  cropId: CropId;
  stage: number;
  watered: boolean;
  growthProgress: number;
}

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
  kind: "splash" | "spark" | "dust";
}

export interface InventorySlot {
  itemId: ItemId | null;
  qty: number;
}
