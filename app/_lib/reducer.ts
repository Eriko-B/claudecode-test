import type { GameState, GameAction } from './types';
import {
  createBoard, randomPair, spawnPair, tryMove, tryRotateCW, tryRotateCCW,
  placePair, applyGravity, findClearableCells, removeCells, getDropRow, isGameOver,
} from './gameLogic';
import { calculateScore } from './score';
import { SPAWN_ROW, SPAWN_COL } from './constants';

function spawnNext(state: GameState): GameState {
  if (isGameOver(state.board)) {
    return {
      ...state,
      current: null,
      phase: 'gameover',
      highScore: Math.max(state.score, state.highScore),
    };
  }
  const current = spawnPair(state.nextColors[0], state.nextColors[1]);
  const nextColors = randomPair();
  return { ...state, current, nextColors, phase: 'playing', softDrop: false, chain: 0 };
}

function lockPiece(state: GameState): GameState {
  if (!state.current) return state;
  const board = placePair(state.board, state.current);
  const clearable = findClearableCells(board);
  if (clearable.size > 0) {
    const chain = state.chain + 1;
    const points = calculateScore(board, clearable, chain);
    const score = state.score + points;
    return {
      ...state,
      board,
      clearingCells: clearable,
      current: null,
      score,
      highScore: Math.max(score, state.highScore),
      chain,
      phase: 'clearing',
    };
  }
  return spawnNext({ ...state, board, current: null, clearingCells: new Set() });
}

export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'START_GAME': {
      const nextColors = randomPair();
      const board = createBoard();
      const current = spawnPair(nextColors[0], nextColors[1]);
      const newNext = randomPair();
      return {
        ...state,
        board,
        clearingCells: new Set(),
        current,
        nextColors: newNext,
        score: 0,
        chain: 0,
        phase: 'playing',
        paused: false,
        softDrop: false,
      };
    }

    case 'FALL': {
      if (state.phase !== 'playing' || state.paused || !state.current) return state;
      const moved = tryMove(state.board, state.current, 1, 0);
      return moved ? { ...state, current: moved } : lockPiece(state);
    }

    case 'COMPLETE_CLEAR': {
      if (state.phase !== 'clearing') return state;
      const board = applyGravity(removeCells(state.board, state.clearingCells));
      const clearable = findClearableCells(board);
      if (clearable.size > 0) {
        const chain = state.chain + 1;
        const points = calculateScore(board, clearable, chain);
        const score = state.score + points;
        return {
          ...state,
          board,
          clearingCells: clearable,
          score,
          highScore: Math.max(score, state.highScore),
          chain,
          phase: 'clearing',
        };
      }
      return spawnNext({ ...state, board, clearingCells: new Set() });
    }

    case 'MOVE_LEFT': {
      if (state.phase !== 'playing' || state.paused || !state.current) return state;
      const moved = tryMove(state.board, state.current, 0, -1);
      return moved ? { ...state, current: moved } : state;
    }

    case 'MOVE_RIGHT': {
      if (state.phase !== 'playing' || state.paused || !state.current) return state;
      const moved = tryMove(state.board, state.current, 0, 1);
      return moved ? { ...state, current: moved } : state;
    }

    case 'ROTATE_CW': {
      if (state.phase !== 'playing' || state.paused || !state.current) return state;
      return { ...state, current: tryRotateCW(state.board, state.current) };
    }

    case 'ROTATE_CCW': {
      if (state.phase !== 'playing' || state.paused || !state.current) return state;
      return { ...state, current: tryRotateCCW(state.board, state.current) };
    }

    case 'SET_SOFT_DROP':
      return { ...state, softDrop: action.payload };

    case 'HARD_DROP': {
      if (state.phase !== 'playing' || state.paused || !state.current) return state;
      const dropRow = getDropRow(state.board, state.current);
      const dropped = { ...state.current, pivotPos: { ...state.current.pivotPos, row: dropRow } };
      return lockPiece({ ...state, current: dropped });
    }

    case 'PAUSE':
      if (state.phase !== 'playing') return state;
      return { ...state, paused: !state.paused };

    case 'RESTART':
      return createInitialGameState(state.highScore);

    default:
      return state;
  }
}

export function createInitialGameState(highScore = 0): GameState {
  return {
    board: createBoard(),
    clearingCells: new Set(),
    current: null,
    nextColors: randomPair(),
    score: 0,
    highScore,
    chain: 0,
    phase: 'start',
    paused: false,
    softDrop: false,
  };
}
