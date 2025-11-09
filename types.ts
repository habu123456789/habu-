
export interface CalculatorState {
  currentOperand: string | null;
  previousOperand: string | null;
  operation: string | null;
  overwrite: boolean;
}

export enum ActionType {
  ADD_DIGIT = 'ADD_DIGIT',
  CHOOSE_OPERATION = 'CHOOSE_OPERATION',
  CLEAR = 'CLEAR',
  DELETE_DIGIT = 'DELETE_DIGIT',
  EVALUATE = 'EVALUATE',
}

export type CalculatorAction =
  | { type: ActionType.ADD_DIGIT; payload: string }
  | { type: ActionType.CHOOSE_OPERATION; payload: string }
  | { type: ActionType.CLEAR }
  | { type: ActionType.DELETE_DIGIT }
  | { type: ActionType.EVALUATE };
