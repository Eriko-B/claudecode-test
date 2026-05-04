'use client';

import type { PuyoColor } from '@/app/_lib/types';
import { PuyoCell } from './PuyoCell';

interface Props {
  nextColors: [PuyoColor, PuyoColor];
}

export function NextPanel({ nextColors }: Props) {
  return (
    <div
      style={{
        background: 'rgba(255,255,255,0.04)',
        backdropFilter: 'blur(12px)',
        borderColor: 'rgba(255,255,255,0.1)',
      }}
      className="border rounded-xl p-4 flex flex-col items-center gap-3 min-w-[80px]"
    >
      <span className="text-xs font-bold tracking-[0.2em] text-purple-300 uppercase">Next</span>
      <div className="flex flex-col items-center gap-0.5">
        <PuyoCell color={nextColors[0]} />
        <PuyoCell color={nextColors[1]} />
      </div>
    </div>
  );
}
