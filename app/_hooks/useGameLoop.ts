'use client';

import { useEffect, useRef } from 'react';
import type { Dispatch } from 'react';
import type { GameAction, GameState } from '@/app/_lib/types';
import { SOFT_DROP_INTERVAL, getLevel, getFallInterval } from '@/app/_lib/constants';

export function useGameLoop(state: GameState, dispatch: Dispatch<GameAction>): void {
  const stateRef = useRef(state);
  stateRef.current = state;

  const fallAccRef = useRef(0);
  const rafRef = useRef(0);
  const lastTimeRef = useRef(0);

  useEffect(() => {
    const tick = (time: number) => {
      const delta = lastTimeRef.current ? time - lastTimeRef.current : 0;
      lastTimeRef.current = time;

      const s = stateRef.current;
      if (s.phase === 'playing' && !s.paused && s.current) {
        fallAccRef.current += delta;
        const level = getLevel(s.score);
        const interval = s.softDrop ? SOFT_DROP_INTERVAL : getFallInterval(level);
        if (fallAccRef.current >= interval) {
          fallAccRef.current = 0;
          dispatch({ type: 'FALL' });
        }
      } else {
        fallAccRef.current = 0;
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafRef.current);
      lastTimeRef.current = 0;
    };
  }, [dispatch]);
}
