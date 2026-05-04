'use client';

import type { Dispatch } from 'react';
import type { GameAction } from '@/app/_lib/types';

interface Props {
  dispatch: Dispatch<GameAction>;
}

function Btn({ label, onDown, onUp }: { label: string; onDown: () => void; onUp?: () => void }) {
  return (
    <button
      onPointerDown={onDown}
      onPointerUp={onUp}
      onPointerLeave={onUp}
      style={{
        background: 'rgba(255,255,255,0.1)',
        borderColor: 'rgba(255,255,255,0.2)',
      }}
      className="border rounded-xl w-14 h-14 flex items-center justify-center text-white text-sm font-bold active:bg-white/20 select-none touch-none"
    >
      {label}
    </button>
  );
}

export function MobileControls({ dispatch }: Props) {
  return (
    <div className="flex md:hidden flex-col gap-3 mt-4 items-center">
      <div className="flex gap-3">
        <Btn label="↺" onDown={() => dispatch({ type: 'ROTATE_CCW' })} />
        <Btn label="↻" onDown={() => dispatch({ type: 'ROTATE_CW' })} />
        <Btn label="⬇⬇" onDown={() => dispatch({ type: 'HARD_DROP' })} />
      </div>
      <div className="flex gap-3">
        <Btn label="←" onDown={() => dispatch({ type: 'MOVE_LEFT' })} />
        <Btn
          label="▼"
          onDown={() => dispatch({ type: 'SET_SOFT_DROP', payload: true })}
          onUp={() => dispatch({ type: 'SET_SOFT_DROP', payload: false })}
        />
        <Btn label="→" onDown={() => dispatch({ type: 'MOVE_RIGHT' })} />
      </div>
    </div>
  );
}
