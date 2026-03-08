/**
 * Mock data for aquarium_17 - localhost benchmark (no backend)
 */

export const TANK_CONFIG = {
  width: 6,
  height: 4,
  depth: 4,
  waterLevel: 3.5,
} as const;

export const FILTER_STATE = {
  initialOn: true,
  scumAccumulationSeconds: 10,
} as const;

export const FISH_CONFIG = {
  clownfish: {
    speed: 0.02,
    preferredRegion: "bottom-right" as const,
    color: "#FF8A65",
    stripeColor: "#FFFFFF",
  },
  bluefish: {
    speed: 0.015,
    wriggleDuration: 3,
    bodyColor: "#1a237e",
    finColor: "#FFD54F",
  },
} as const;

export const PLANT_CONFIG = {
  swaySpeed: 0.5,
  elasticSwingDuration: 2,
  leafCount: 8,
} as const;

export const PEBBLES_CONFIG = {
  count: 24,
  color: "#D4A574",
  spread: 4,
} as const;
