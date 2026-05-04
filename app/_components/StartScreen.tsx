'use client';

import type { Dispatch } from 'react';
import type { GameAction } from '@/app/_lib/types';

interface Props {
  dispatch: Dispatch<GameAction>;
}

const LEVELS = [
  { lv: 1, pts: '0',      label: '普通' },
  { lv: 2, pts: '2,000',  label: 'やや速い' },
  { lv: 3, pts: '3,000',  label: '速い' },
  { lv: 4, pts: '4,000',  label: 'かなり速い' },
  { lv: 5, pts: '5,000',  label: '最速' },
];

export function StartScreen({ dispatch }: Props) {
  return (
    <div
      style={{ background: 'rgba(3,7,18,0.93)', backdropFilter: 'blur(8px)' }}
      className="absolute inset-0 flex flex-col items-center justify-center gap-5 rounded-lg z-20 px-4"
    >
      <h1
        style={{ textShadow: '0 0 30px rgba(168,85,247,0.9)' }}
        className="text-5xl font-black text-white tracking-widest text-center"
      >
        PUYO PUYO
      </h1>

      {/* レベル説明 */}
      <div
        style={{
          background: 'rgba(168,85,247,0.08)',
          borderColor: 'rgba(168,85,247,0.25)',
        }}
        className="border rounded-xl p-3 w-full"
      >
        <p className="text-[10px] font-bold tracking-[0.2em] text-purple-300 uppercase mb-2 text-center">Level System</p>
        <div className="grid gap-y-1.5" style={{ gridTemplateColumns: 'auto 1fr auto' }}>
          {LEVELS.map(({ lv, pts, label }) => (
            <>
              <span key={`lv-${lv}`} className="font-black text-purple-300 text-xs pr-3">Lv{lv}</span>
              <span key={`pts-${lv}`} className="text-white/40 tabular-nums text-xs text-right pr-3">{pts}pt〜</span>
              <span key={`label-${lv}`} className="text-white/70 text-xs text-right">{label}</span>
            </>
          ))}
        </div>
      </div>

      <button
        onClick={() => dispatch({ type: 'START_GAME' })}
        style={{
          background: 'linear-gradient(135deg, #9333ea, #7c3aed)',
          boxShadow: '0 0 20px rgba(147,51,234,0.6)',
        }}
        className="px-10 py-3 rounded-full text-white font-bold tracking-widest text-sm hover:opacity-90 transition-opacity"
      >
        START
      </button>

      <p className="text-xs text-white/25">Press Enter or Space to start</p>
    </div>
  );
}
