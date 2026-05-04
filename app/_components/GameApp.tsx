'use client';

import { useReducer, useEffect, useState } from 'react';
import { gameReducer, createInitialGameState } from '@/app/_lib/reducer';
import { CLEAR_ANIMATION_MS } from '@/app/_lib/constants';
import { useGameLoop } from '@/app/_hooks/useGameLoop';
import { useKeyboard } from '@/app/_hooks/useKeyboard';
import { Board } from './Board';
import { NextPanel } from './NextPanel';
import { ScorePanel } from './ScorePanel';
import { ControlsPanel } from './ControlsPanel';
import { MobileControls } from './MobileControls';
import { StartScreen } from './StartScreen';
import { GameOverScreen } from './GameOverScreen';
import { ChainAnnounce } from './ChainAnnounce';

const HS_KEY = 'puyo-highscore';

export function GameApp() {
  const [mounted, setMounted] = useState(false);
  const [state, dispatch] = useReducer(
    gameReducer,
    0,
    (hs) => createInitialGameState(hs),
  );

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (state.highScore > 0) {
      localStorage.setItem(HS_KEY, String(state.highScore));
    }
  }, [state.highScore]);

  useEffect(() => {
    if (state.phase !== 'clearing') return;
    const timer = setTimeout(() => {
      dispatch({ type: 'COMPLETE_CLEAR' });
    }, CLEAR_ANIMATION_MS);
    return () => clearTimeout(timer);
  }, [state.phase, state.chain]);

  useGameLoop(state, dispatch);
  useKeyboard(dispatch);

  if (!mounted) return null;

  return (
    <div
      style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(168,85,247,0.14) 0%, #030712 60%)' }}
      className="min-h-screen flex flex-col items-center justify-center p-4 select-none gap-3"
    >
      <div className="flex gap-3 items-start">
        {/* 左カラム: スコア + 操作方法 */}
        <div className="flex flex-col gap-3">
          <ScorePanel
            score={state.score}
            highScore={state.highScore}
            chain={state.chain}
            paused={state.paused}
          />
          <ControlsPanel />
        </div>

        {/* 中央: ボード */}
        <div className="relative">
          <Board
            board={state.board}
            current={state.current}
            clearingCells={state.clearingCells}
          />

          <ChainAnnounce
            chain={state.chain}
            visible={state.phase === 'clearing'}
          />

          {state.phase === 'start' && <StartScreen dispatch={dispatch} />}
          {state.phase === 'gameover' && (
            <GameOverScreen score={state.score} dispatch={dispatch} />
          )}

          {state.paused && state.phase === 'playing' && (
            <div
              style={{ background: 'rgba(3,7,18,0.85)', backdropFilter: 'blur(8px)' }}
              className="absolute inset-0 flex items-center justify-center rounded-lg z-20"
            >
              <p
                style={{ textShadow: '0 0 20px rgba(253,224,71,0.8)' }}
                className="text-3xl font-black text-yellow-300 tracking-widest"
              >
                PAUSED
              </p>
            </div>
          )}
        </div>

        {/* 右カラム: NEXT */}
        <NextPanel nextColors={state.nextColors} />
      </div>

      <MobileControls dispatch={dispatch} />
    </div>
  );
}
