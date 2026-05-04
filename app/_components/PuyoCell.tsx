'use client';

import type { PuyoColor } from '@/app/_lib/types';

const STYLES: Record<PuyoColor, { from: string; to: string; mid: string; glow: string }> = {
  red:    { from: '#f87171', to: '#dc2626', mid: '#ef4444', glow: 'rgba(239,68,68,0.55)' },
  green:  { from: '#4ade80', to: '#16a34a', mid: '#22c55e', glow: 'rgba(34,197,94,0.55)' },
  blue:   { from: '#60a5fa', to: '#2563eb', mid: '#3b82f6', glow: 'rgba(59,130,246,0.55)' },
  yellow: { from: '#fde047', to: '#ca8a04', mid: '#eab308', glow: 'rgba(234,179,8,0.55)' },
};

interface Props {
  color: PuyoColor | null;
  isGhost?: boolean;
  isClearing?: boolean;
  topConn?: boolean;
  rightConn?: boolean;
  bottomConn?: boolean;
  leftConn?: boolean;
}

export function PuyoCell({
  color,
  isGhost = false,
  isClearing = false,
  topConn = false,
  rightConn = false,
  bottomConn = false,
  leftConn = false,
}: Props) {
  if (!color) return <div className="w-11 h-11" />;

  const s = STYLES[color];

  if (isGhost) {
    return (
      <div className="w-11 h-11 flex items-center justify-center">
        <div
          style={{ borderColor: s.mid }}
          className="w-8 h-8 rounded-full border-2 opacity-25"
        />
      </div>
    );
  }

  return (
    <div className={`w-11 h-11 relative${isClearing ? ' animate-puyo-clear' : ''}`}>
      {topConn && (
        <div
          style={{ background: s.mid, left: '22%', right: '22%', top: 0, height: '55%' }}
          className="absolute"
        />
      )}
      {bottomConn && (
        <div
          style={{ background: s.mid, left: '22%', right: '22%', bottom: 0, height: '55%' }}
          className="absolute"
        />
      )}
      {leftConn && (
        <div
          style={{ background: s.mid, top: '22%', bottom: '22%', left: 0, width: '55%' }}
          className="absolute"
        />
      )}
      {rightConn && (
        <div
          style={{ background: s.mid, top: '22%', bottom: '22%', right: 0, width: '55%' }}
          className="absolute"
        />
      )}

      <div
        style={{
          background: `radial-gradient(circle at 38% 35%, ${s.from}, ${s.to})`,
          boxShadow: `0 0 10px ${s.glow}, 0 0 20px ${s.glow}`,
        }}
        className="absolute inset-[3px] rounded-full border border-white/15 overflow-hidden"
      >
        {/* ハイライト */}
        <div className="absolute top-[12%] left-[26%] w-[30%] h-[17%] bg-white rounded-full opacity-65" />
        <div className="absolute top-[28%] left-[16%] w-[17%] h-[10%] bg-white rounded-full opacity-35" />

        {/* スマイルフェイス */}
        <svg
          viewBox="0 0 100 100"
          className="absolute inset-0 w-full h-full"
          style={{ overflow: 'visible' }}
        >
          {/* 左目 */}
          <ellipse cx="36" cy="52" rx="9" ry="10" fill="rgba(0,0,0,0.55)" />
          <ellipse cx="33" cy="49" rx="3.5" ry="3.5" fill="rgba(255,255,255,0.5)" />
          {/* 右目 */}
          <ellipse cx="64" cy="52" rx="9" ry="10" fill="rgba(0,0,0,0.55)" />
          <ellipse cx="61" cy="49" rx="3.5" ry="3.5" fill="rgba(255,255,255,0.5)" />
          {/* スマイル */}
          <path
            d="M 30 70 Q 50 88 70 70"
            stroke="rgba(0,0,0,0.55)"
            strokeWidth="5.5"
            fill="none"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  );
}
