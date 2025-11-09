
import React, { useEffect } from 'react';
import { CalculatorAction, ActionType } from '../types';

export function useKeyboardInput(dispatch: React.Dispatch<CalculatorAction>) {
  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      const { key } = event;
      if (key >= '0' && key <= '9') {
        dispatch({ type: ActionType.ADD_DIGIT, payload: key });
      } else if (key === '.') {
        dispatch({ type: ActionType.ADD_DIGIT, payload: key });
      } else if (key === '+' || key === '-' || key === '*' || key === '/') {
        dispatch({ type: ActionType.CHOOSE_OPERATION, payload: key });
      } else if (key === 'Enter' || key === '=') {
        event.preventDefault(); // Prevent form submission
        dispatch({ type: ActionType.EVALUATE });
      } else if (key === 'Backspace') {
        dispatch({ type: ActionType.DELETE_DIGIT });
      } else if (key === 'Escape') {
        dispatch({ type: ActionType.CLEAR });
      }
    };

    window.addEventListener('keydown', handler);
    return () => {
      window.removeEventListener('keydown', handler);
    };
  }, [dispatch]);
}
