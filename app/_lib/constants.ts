import type { PuyoColor } from './types';

export const COLS = 6;
export const ROWS = 12;
export const COLORS: PuyoColor[] = ['red', 'green', 'blue', 'yellow'];
export const SPAWN_COL = 2;
export const SPAWN_ROW = 1;
export const FALL_INTERVAL = 800;
export const SOFT_DROP_INTERVAL = 50;
export const CLEAR_ANIMATION_MS = 600;
export const CHAIN_MIN = 4;
export const CHAIN_POWER = [0, 8, 16, 32, 64, 96, 128, 160, 192, 224, 256, 288];
export const COLOR_BONUS = [0, 0, 3, 6, 12];
export const GROUP_BONUS = [0, 0, 0, 0, 0, 2, 3, 4, 5, 6, 7, 10];

// レベルシステム: [Lv1閾値, Lv2閾値, ...]
export const LEVEL_THRESHOLDS = [0, 2000, 3000, 4000, 5000] as const;

// レベルごとの落下間隔(ms)
export const FALL_INTERVALS_BY_LEVEL = [800, 620, 440, 270, 150] as const;

export function getLevel(score: number): number {
  for (let i = LEVEL_THRESHOLDS.length - 1; i >= 0; i--) {
    if (score >= LEVEL_THRESHOLDS[i]) return i + 1;
  }
  return 1;
}

export function getFallInterval(level: number): number {
  return FALL_INTERVALS_BY_LEVEL[Math.min(level - 1, FALL_INTERVALS_BY_LEVEL.length - 1)];
}
