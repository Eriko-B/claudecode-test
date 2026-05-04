'use client';

import { useMemo } from 'react';
import type { Board as BoardType, CurrentPair, PuyoColor } from '@/app/_lib/types';
import { ROWS, COLS } from '@/app/_lib/constants';
import { getSatellitePos, getDropRow } from '@/app/_lib/gameLogic';
import { PuyoCell } from './PuyoCell';

interface DisplayCell {
  color: PuyoColor | null;
  isGhost: boolean;
  isClearing: boolean;
  topConn: boolean;
  rightConn: boolean;
  bottomConn: boolean;
  leftConn: boolean;
}

function buildDisplay(
  board: BoardType,
  current: CurrentPair | null,
  clearingCells: Set<string>,
): DisplayCell[][] {
  const display: DisplayCell[][] = board.map((row, r) =>
    row.map((cell, c) => ({
      color: cell,
      isGhost: false,
      isClearing: clearingCells.has(`${r},${c}`),
      topConn: false,
      rightConn: false,
      bottomConn: false,
      leftConn: false,
    }))
  );

  if (current) {
    const { pivotPos, rotation, pivot, satellite } = current;
    const satPos = getSatellitePos(pivotPos, rotation);
    const ghostRow = getDropRow(board, current);

    if (ghostRow !== pivotPos.row) {
      const ghostSatPos = getSatellitePos({ row: ghostRow, col: pivotPos.col }, rotation);
      if (ghostRow >= 0 && ghostRow < ROWS && display[ghostRow][pivotPos.col].color === null) {
        display[ghostRow][pivotPos.col] = { color: pivot, isGhost: true, isClearing: false, topConn: false, rightConn: false, bottomConn: false, leftConn: false };
      }
      if (ghostSatPos.row >= 0 && ghostSatPos.row < ROWS && display[ghostSatPos.row][ghostSatPos.col].color === null) {
        display[ghostSatPos.row][ghostSatPos.col] = { color: satellite, isGhost: true, isClearing: false, topConn: false, rightConn: false, bottomConn: false, leftConn: false };
      }
    }

    if (pivotPos.row >= 0 && pivotPos.row < ROWS) {
      display[pivotPos.row][pivotPos.col] = { color: pivot, isGhost: false, isClearing: false, topConn: false, rightConn: false, bottomConn: false, leftConn: false };
    }
    if (satPos.row >= 0 && satPos.row < ROWS) {
      display[satPos.row][satPos.col] = { color: satellite, isGhost: false, isClearing: false, topConn: false, rightConn: false, bottomConn: false, leftConn: false };
    }
  }

  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const cell = display[r][c];
      if (!cell.color || cell.isGhost || cell.isClearing) continue;
      const isSame = (nr: number, nc: number) => {
        if (nr < 0 || nr >= ROWS || nc < 0 || nc >= COLS) return false;
        const n = display[nr][nc];
        return n.color === cell.color && !n.isGhost && !n.isClearing;
      };
      cell.topConn = isSame(r - 1, c);
      cell.bottomConn = isSame(r + 1, c);
      cell.leftConn = isSame(r, c - 1);
      cell.rightConn = isSame(r, c + 1);
    }
  }

  return display;
}

interface Props {
  board: BoardType;
  current: CurrentPair | null;
  clearingCells: Set<string>;
}

export function Board({ board, current, clearingCells }: Props) {
  const display = useMemo(
    () => buildDisplay(board, current, clearingCells),
    [board, current, clearingCells],
  );

  return (
    <div
      style={{
        background: 'rgba(8, 8, 20, 0.95)',
        boxShadow: '0 0 40px rgba(168,85,247,0.28), inset 0 0 1px rgba(255,255,255,0.1)',
        borderColor: 'rgba(168,85,247,0.35)',
      }}
      className="border rounded-lg p-1 relative"
    >
      <div
        style={{ gridTemplateColumns: `repeat(${COLS}, 2.75rem)`, gridTemplateRows: `repeat(${ROWS}, 2.75rem)` }}
        className="grid"
      >
        {display.map((row, r) =>
          row.map((cell, c) => (
            <div
              key={`${r}-${c}`}
              style={{ borderColor: 'rgba(255,255,255,0.04)' }}
              className="border flex items-center justify-center"
            >
              <PuyoCell
                color={cell.color}
                isGhost={cell.isGhost}
                isClearing={cell.isClearing}
                topConn={cell.topConn}
                rightConn={cell.rightConn}
                bottomConn={cell.bottomConn}
                leftConn={cell.leftConn}
              />
            </div>
          ))
        )}
      </div>
    </div>
  );
}
