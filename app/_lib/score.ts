import { CHAIN_POWER, COLOR_BONUS, GROUP_BONUS } from './constants';
import type { Board, PuyoColor } from './types';

export function calculateScore(board: Board, clearedCells: Set<string>, chain: number): number {
  if (clearedCells.size === 0) return 0;
  const colors = new Set<PuyoColor>();
  for (const key of clearedCells) {
    const [r, c] = key.split(',').map(Number);
    const color = board[r][c];
    if (color) colors.add(color);
  }
  const chainBonus = CHAIN_POWER[Math.min(chain - 1, CHAIN_POWER.length - 1)] ?? 0;
  const colorBonus = COLOR_BONUS[Math.min(colors.size, COLOR_BONUS.length - 1)] ?? 0;
  const groupBonus = GROUP_BONUS[Math.min(clearedCells.size, GROUP_BONUS.length - 1)] ?? 0;
  return 10 * clearedCells.size * Math.max(1, chainBonus + colorBonus + groupBonus);
}
