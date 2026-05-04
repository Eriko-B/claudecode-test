import { COLS, ROWS, COLORS, SPAWN_COL, SPAWN_ROW, CHAIN_MIN } from './constants';
import type { Board, Cell, CurrentPair, Point, Rotation, PuyoColor } from './types';

export function createBoard(): Board {
  return Array.from({ length: ROWS }, () => Array<Cell>(COLS).fill(null));
}

export function randomColor(): PuyoColor {
  return COLORS[Math.floor(Math.random() * COLORS.length)];
}

export function randomPair(): [PuyoColor, PuyoColor] {
  return [randomColor(), randomColor()];
}

export function getSatellitePos(pivotPos: Point, rotation: Rotation): Point {
  const offsets: [number, number][] = [[-1, 0], [0, 1], [1, 0], [0, -1]];
  const [dr, dc] = offsets[rotation];
  return { row: pivotPos.row + dr, col: pivotPos.col + dc };
}

function isCellFree(board: Board, pos: Point): boolean {
  if (pos.row < 0) return true;
  if (pos.row >= ROWS || pos.col < 0 || pos.col >= COLS) return false;
  return board[pos.row][pos.col] === null;
}

export function canPlace(board: Board, pivotPos: Point, rotation: Rotation): boolean {
  if (pivotPos.row < 0 || pivotPos.row >= ROWS || pivotPos.col < 0 || pivotPos.col >= COLS) return false;
  if (!isCellFree(board, pivotPos)) return false;
  const satPos = getSatellitePos(pivotPos, rotation);
  if (satPos.col < 0 || satPos.col >= COLS) return false;
  if (!isCellFree(board, satPos)) return false;
  return true;
}

export function spawnPair(pivot: PuyoColor, satellite: PuyoColor): CurrentPair {
  return {
    pivot,
    satellite,
    pivotPos: { row: SPAWN_ROW, col: SPAWN_COL },
    rotation: 0,
  };
}

export function tryMove(
  board: Board,
  pair: CurrentPair,
  dRow: number,
  dCol: number,
): CurrentPair | null {
  const newPos = { row: pair.pivotPos.row + dRow, col: pair.pivotPos.col + dCol };
  return canPlace(board, newPos, pair.rotation) ? { ...pair, pivotPos: newPos } : null;
}

export function tryRotateCW(board: Board, pair: CurrentPair): CurrentPair {
  const newRotation = ((pair.rotation + 1) % 4) as Rotation;
  if (canPlace(board, pair.pivotPos, newRotation)) return { ...pair, rotation: newRotation };
  for (const dc of [-1, 1]) {
    const kickPos = { row: pair.pivotPos.row, col: pair.pivotPos.col + dc };
    if (canPlace(board, kickPos, newRotation)) return { ...pair, pivotPos: kickPos, rotation: newRotation };
  }
  return pair;
}

export function tryRotateCCW(board: Board, pair: CurrentPair): CurrentPair {
  const newRotation = ((pair.rotation + 3) % 4) as Rotation;
  if (canPlace(board, pair.pivotPos, newRotation)) return { ...pair, rotation: newRotation };
  for (const dc of [1, -1]) {
    const kickPos = { row: pair.pivotPos.row, col: pair.pivotPos.col + dc };
    if (canPlace(board, kickPos, newRotation)) return { ...pair, pivotPos: kickPos, rotation: newRotation };
  }
  return pair;
}

export function getDropRow(board: Board, pair: CurrentPair): number {
  let row = pair.pivotPos.row;
  while (canPlace(board, { row: row + 1, col: pair.pivotPos.col }, pair.rotation)) {
    row++;
  }
  return row;
}

export function placePair(board: Board, pair: CurrentPair): Board {
  const next = board.map(r => [...r]);
  const { pivotPos, rotation, pivot, satellite } = pair;
  const satPos = getSatellitePos(pivotPos, rotation);
  if (pivotPos.row >= 0) next[pivotPos.row][pivotPos.col] = pivot;
  if (satPos.row >= 0 && satPos.row < ROWS) next[satPos.row][satPos.col] = satellite;
  return next;
}

export function applyGravity(board: Board): Board {
  const next = board.map(r => [...r]);
  for (let col = 0; col < COLS; col++) {
    const stack: PuyoColor[] = [];
    for (let row = ROWS - 1; row >= 0; row--) {
      const cell = next[row][col];
      if (cell !== null) stack.push(cell);
    }
    for (let row = ROWS - 1; row >= 0; row--) {
      next[row][col] = stack.shift() ?? null;
    }
  }
  return next;
}

function bfs(board: Board, startRow: number, startCol: number, visited: boolean[][]): string[] {
  const color = board[startRow][startCol];
  if (!color) return [];
  const group: string[] = [];
  const queue: [number, number][] = [[startRow, startCol]];
  while (queue.length > 0) {
    const [r, c] = queue.shift()!;
    if (visited[r][c] || board[r][c] !== color) continue;
    visited[r][c] = true;
    group.push(`${r},${c}`);
    for (const [dr, dc] of [[-1, 0], [1, 0], [0, -1], [0, 1]] as [number, number][]) {
      const nr = r + dr; const nc = c + dc;
      if (nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS && !visited[nr][nc]) queue.push([nr, nc]);
    }
  }
  return group;
}

export function findClearableCells(board: Board): Set<string> {
  const visited = Array.from({ length: ROWS }, () => Array<boolean>(COLS).fill(false));
  const clearable = new Set<string>();
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (board[r][c] !== null && !visited[r][c]) {
        const group = bfs(board, r, c, visited);
        if (group.length >= CHAIN_MIN) group.forEach(k => clearable.add(k));
      }
    }
  }
  return clearable;
}

export function removeCells(board: Board, cells: Set<string>): Board {
  const next = board.map(r => [...r]);
  for (const key of cells) {
    const [r, c] = key.split(',').map(Number);
    next[r][c] = null;
  }
  return next;
}

export function isGameOver(board: Board): boolean {
  return board[SPAWN_ROW][SPAWN_COL] !== null;
}
