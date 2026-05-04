'use client';

import { getLevel, LEVEL_THRESHOLDS, FALL_INTERVALS_BY_LEVEL } from '@/app/_lib/constants';

interface Props {
  score: number;
  highScore: number;
  chain: number;
  paused: boolean;
}

export function ScorePanel({ score, highScore, chain, paused }: Props) {
  const level = getLevel(score);
  const nextThreshold = LEVEL_THRESHOLDS[level] ?? null;
  const speed = FALL_INTERVALS_BY_LEVEL[level - 1];
  const maxSpeed = FALL_INTERVALS_BY_LEVEL[FALL_INTERVALS_BY_LEVEL.length - 1];
  const speedPct = Math.round((1 - (speed - maxSpeed) / (800 - maxSpeed)) * 100);

  return (
    <div
      style={{
        background: 'rgba(255,255,255,0.04)',
        backdropFilter: 'blur(12px)',
        borderColor: 'rgba(255,255,255,0.1)',
      }}
      className="border rounded-xl p-4 flex flex-col gap-4 min-w-[100px]"
    >
      {/* レベル */}
      <div className="flex flex-col gap-1">
        <span className="text-[10px] font-bold tracking-[0.2em] text-purple-300 uppercase">Level</span>
        <span
          style={{ textShadow: level >= 3 ? '0 0 12px rgba(168,85,247,0.8)' : undefined }}
          className="text-2xl font-black text-white tabular-nums"
        >
          {level}
        </span>
        {nextThreshold !== null ? (
          <span className="text-[9px] text-white/30 tabular-nums">次: {nextThreshold.toLocaleString()}pt</span>
        ) : (
          <span className="text-[9px] text-purple-300">MAX</span>
        )}
        {/* 速度バー */}
        <div className="w-full h-1 rounded-full bg-white/10 mt-0.5 overflow-hidden">
          <div
            style={{ width: `${speedPct}%`, background: 'linear-gradient(90deg,#9333ea,#e879f9)' }}
            className="h-full rounded-full transition-all duration-500"
          />
        </div>
      </div>

      {/* スコア */}
      <div className="flex flex-col gap-1">
        <span className="text-[10px] font-bold tracking-[0.2em] text-purple-300 uppercase">Score</span>
        <span className="text-xl font-bold text-white tabular-nums">{score.toLocaleString()}</span>
      </div>

      {/* ベスト */}
      <div className="flex flex-col gap-1">
        <span className="text-[10px] font-bold tracking-[0.2em] text-purple-300 uppercase">Best</span>
        <span className="text-lg font-bold text-purple-200 tabular-nums">{highScore.toLocaleString()}</span>
      </div>

      {/* チェーン */}
      {chain > 0 && (
        <div className="flex flex-col gap-1">
          <span className="text-[10px] font-bold tracking-[0.2em] text-yellow-400 uppercase">Chain</span>
          <span
            style={{ textShadow: '0 0 16px rgba(234,179,8,0.8)' }}
            className="text-2xl font-black text-yellow-400 tabular-nums"
          >
            {chain}
          </span>
        </div>
      )}

      {paused && (
        <div className="mt-2">
          <span className="text-xs font-bold text-yellow-300 tracking-wider">PAUSED</span>
        </div>
      )}
    </div>
  );
}
