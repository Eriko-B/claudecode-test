export type PuyoColor = 'red' | 'green' | 'blue' | 'yellow';
export type Cell = PuyoColor | null;
export type Board = Cell[][];
export type Rotation = 0 | 1 | 2 | 3;

export interface Point {
  row: number;
  col: number;
}

export interface CurrentPair {
  pivot: PuyoColor;
  satellite: PuyoColor;
  pivotPos: Point;
  rotation: Rotation;
}

export type GamePhase = 'start' | 'playing' | 'clearing' | 'gameover';

export interface GameState {
  board: Board;
  clearingCells: Set<string>;
  current: CurrentPair | null;
  nextColors: [PuyoColor, PuyoColor];
  score: number;
  highScore: number;
  chain: number;
  phase: GamePhase;
  paused: boolean;
  softDrop: boolean;
}

export type GameAction =
  | { type: 'START_GAME' }
  | { type: 'FALL' }
  | { type: 'COMPLETE_CLEAR' }
  | { type: 'MOVE_LEFT' }
  | { type: 'MOVE_RIGHT' }
  | { type: 'ROTATE_CW' }
  | { type: 'ROTATE_CCW' }
  | { type: 'SET_SOFT_DROP'; payload: boolean }
  | { type: 'HARD_DROP' }
  | { type: 'PAUSE' }
  | { type: 'RESTART' };
