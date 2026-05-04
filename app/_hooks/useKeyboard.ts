'use client';

import { useEffect } from 'react';
import type { Dispatch } from 'react';
import type { GameAction } from '@/app/_lib/types';

export function useKeyboard(dispatch: Dispatch<GameAction>): void {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.code) {
        case 'ArrowLeft':
        case 'KeyA':
          e.preventDefault();
          dispatch({ type: 'MOVE_LEFT' });
          break;
        case 'ArrowRight':
        case 'KeyD':
          e.preventDefault();
          dispatch({ type: 'MOVE_RIGHT' });
          break;
        case 'ArrowDown':
        case 'KeyS':
          e.preventDefault();
          dispatch({ type: 'SET_SOFT_DROP', payload: true });
          break;
        case 'KeyZ':
        case 'KeyQ':
          e.preventDefault();
          dispatch({ type: 'ROTATE_CCW' });
          break;
        case 'KeyX':
        case 'KeyE':
          e.preventDefault();
          dispatch({ type: 'ROTATE_CW' });
          break;
        case 'Space':
          e.preventDefault();
          dispatch({ type: 'HARD_DROP' });
          break;
        case 'Escape':
        case 'KeyP':
          e.preventDefault();
          dispatch({ type: 'PAUSE' });
          break;
        case 'Enter':
          e.preventDefault();
          dispatch({ type: 'START_GAME' });
          break;
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.code === 'ArrowDown' || e.code === 'KeyS') {
        dispatch({ type: 'SET_SOFT_DROP', payload: false });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [dispatch]);
}
