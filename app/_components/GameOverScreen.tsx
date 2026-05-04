'use client';

import type { Dispatch } from 'react';
import type { GameAction } from '@/app/_lib/types';

interface Props {
  score: number;
  dispatch: Dispatch<GameAction>;
}

export function GameOverScreen({ score, dispatch }: Props) {
  return (
    <div
      style={{ background: 'rgba(3,7,18,0.92)', backdropFilter: 'blur(8px)' }}
      className="absolute inset-0 flex flex-col items-center justify-center gap-6 rounded-lg z-20"
    >
      <h2
        style={{ textShadow: '0 0 30px rgba(239,68,68,0.8)' }}
        className="text-4xl font-black text-red-400 tracking-widest"
      >
        GAME OVER
      </h2>

      <div className="text-center">
        <p className="text-xs text-purple-300 tracking-widest uppercase mb-1">Score</p>
        <p className="text-3xl font-bold text-white tabular-nums">{score.toLocaleString()}</p>
      </div>

      <button
        onClick={() => dispatch({ type: 'RESTART' })}
        style={{
          background: 'linear-gradient(135deg, #9333ea, #7c3aed)',
          boxShadow: '0 0 20px rgba(147,51,234,0.6)',
        }}
        className="px-8 py-3 rounded-full text-white font-bold tracking-widest text-sm hover:opacity-90 transition-opacity"
      >
        RETRY
      </button>
    </div>
  );
}
