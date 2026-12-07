import type { CropDef, CropId, ItemDef, ItemId } from "./types";

export const TILE = 16;
export const MAP_W = 24;
export const MAP_H = 16;
export const SCALE = 3;
export const PLAYER_SPEED = 68;
export const DAY_SECONDS = 180;

export const CROPS: Record<string, CropDef> = {
  parsnip: {
    id: "parsnip",
    name: "Parsnip",
    seedId: "seed_parsnip",
    cropId: "crop_parsnip",
    stages: 4,
    daysPerStage: 1,
    sellPrice: 35,
    seedPrice: 10,
    color: "#8fbc5a",
    ripeColor: "#f0e6a8",
  },
  potato: {
    id: "potato",
    name: "Potato",
    seedId: "seed_potato",
    cropId: "crop_potato",
    stages: 4,
    daysPerStage: 1,
    sellPrice: 50,
    seedPrice: 15,
    color: "#6a9e4a",
    ripeColor: "#c4a574",
  },
  berry: {
    id: "berry",
    name: "Sunberry",
    seedId: "seed_berry",
    cropId: "crop_berry",
    stages: 5,
    daysPerStage: 1,
    sellPrice: 80,
    seedPrice: 25,
    color: "#5a8f3c",
    ripeColor: "#e85a6a",
  },
};

export const ITEMS: Record<ItemId, ItemDef> = {
  hoe: { id: "hoe", name: "Hoe", icon: "🪓", kind: "tool", stackable: false },
  watercan: {
    id: "watercan",
    name: "Can",
    icon: "💧",
    kind: "tool",
    stackable: false,
  },
  seed_parsnip: {
    id: "seed_parsnip",
    name: "Parsnip",
    icon: "🌱",
    kind: "seed",
    stackable: true,
  },
  seed_potato: {
    id: "seed_potato",
    name: "Potato",
    icon: "🥔",
    kind: "seed",
    stackable: true,
  },
  seed_berry: {
    id: "seed_berry",
    name: "Berry",
    icon: "🍓",
    kind: "seed",
    stackable: true,
  },
  crop_parsnip: {
    id: "crop_parsnip",
    name: "Parsnip",
    icon: "🥕",
    kind: "crop",
    stackable: true,
  },
  crop_potato: {
    id: "crop_potato",
    name: "Potato",
    icon: "🥔",
    kind: "crop",
    stackable: true,
  },
  crop_berry: {
    id: "crop_berry",
    name: "Berry",
    icon: "🍓",
    kind: "crop",
    stackable: true,
  },
};

export const SEED_TO_CROP: Partial<Record<ItemId, CropId>> = {
  seed_parsnip: "parsnip",
  seed_potato: "potato",
  seed_berry: "berry",
};

export const SHOP_BUY: ItemId[] = ["seed_parsnip", "seed_potato", "seed_berry"];
