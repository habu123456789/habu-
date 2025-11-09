
import React, { useState, useCallback } from 'react';
// FIX: Import ActionType from './types' as it is not exported from useCalculator.
import { useCalculator } from './hooks/useCalculator';
import { ActionType } from './types';
import { useKeyboardInput } from './hooks/useKeyboardInput';
import { getCalculationExplanation } from './services/geminiService';
import CalculatorButton from './components/CalculatorButton';
import ExplanationModal from './components/ExplanationModal';
import { SparklesIcon } from './components/Icons';

const App: React.FC = () => {
  const { state, dispatch } = useCalculator();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [explanation, setExplanation] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useKeyboardInput(dispatch);

  const handleExplain = useCallback(async () => {
    if (!state.previousOperand || !state.operation || !state.currentOperand) {
      setError("Please complete a calculation first (e.g., 5 * 10) before asking for an explanation.");
      setIsModalOpen(true);
      return;
    }
    
    const expression = `${state.previousOperand} ${state.operation} ${state.currentOperand}`;
    
    setIsModalOpen(true);
    setIsLoading(true);
    setError(null);
    setExplanation('');

    try {
      const result = await getCalculationExplanation(expression);
      setExplanation(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [state]);

  const closeModal = () => {
    setIsModalOpen(false);
    setError(null); // Clear error when closing modal
  }

  return (
    <div className="min-h-screen bg-gray-900 bg-gradient-to-br from-[#0a0a2a] to-[#1a0a1a] flex items-center justify-center font-sans p-4">
      <div className="relative w-full max-w-sm mx-auto bg-black/20 backdrop-blur-xl rounded-3xl shadow-2xl shadow-purple-500/10 border border-white/10 overflow-hidden">
        
        {/* Display */}
        <div className="p-6 text-white text-right break-words">
          <div className="h-8 text-2xl text-gray-400 opacity-75">
            {state.previousOperand} {state.operation}
          </div>
          <div className="h-16 text-6xl font-light tracking-tighter" data-testid="display">
            {state.currentOperand || '0'}
          </div>
        </div>

        {/* Buttons */}
        <div className="grid grid-cols-4 gap-2 p-4">
          <CalculatorButton onClick={() => dispatch({ type: ActionType.CLEAR })} className="col-span-2 bg-red-500/20 hover:bg-red-500/40 hover:shadow-red-500/50">AC</CalculatorButton>
          <CalculatorButton onClick={() => dispatch({ type: ActionType.DELETE_DIGIT })} className="bg-gray-400/20 hover:bg-gray-400/40 hover:shadow-gray-400/50">DEL</CalculatorButton>
          <CalculatorButton onClick={() => dispatch({ type: ActionType.CHOOSE_OPERATION, payload: '/' })} className="bg-teal-500/20 hover:bg-teal-500/40 hover:shadow-teal-500/50">÷</CalculatorButton>
          
          <CalculatorButton onClick={() => dispatch({ type: ActionType.ADD_DIGIT, payload: '7' })}>7</CalculatorButton>
          <CalculatorButton onClick={() => dispatch({ type: ActionType.ADD_DIGIT, payload: '8' })}>8</CalculatorButton>
          <CalculatorButton onClick={() => dispatch({ type: ActionType.ADD_DIGIT, payload: '9' })}>9</CalculatorButton>
          <CalculatorButton onClick={() => dispatch({ type: ActionType.CHOOSE_OPERATION, payload: '*' })} className="bg-teal-500/20 hover:bg-teal-500/40 hover:shadow-teal-500/50">×</CalculatorButton>

          <CalculatorButton onClick={() => dispatch({ type: ActionType.ADD_DIGIT, payload: '4' })}>4</CalculatorButton>
          <CalculatorButton onClick={() => dispatch({ type: ActionType.ADD_DIGIT, payload: '5' })}>5</CalculatorButton>
          <CalculatorButton onClick={() => dispatch({ type: ActionType.ADD_DIGIT, payload: '6' })}>6</CalculatorButton>
          <CalculatorButton onClick={() => dispatch({ type: ActionType.CHOOSE_OPERATION, payload: '-' })} className="bg-teal-500/20 hover:bg-teal-500/40 hover:shadow-teal-500/50">-</CalculatorButton>
          
          <CalculatorButton onClick={() => dispatch({ type: ActionType.ADD_DIGIT, payload: '1' })}>1</CalculatorButton>
          <CalculatorButton onClick={() => dispatch({ type: ActionType.ADD_DIGIT, payload: '2' })}>2</CalculatorButton>
          <CalculatorButton onClick={() => dispatch({ type: ActionType.ADD_DIGIT, payload: '3' })}>3</CalculatorButton>
          <CalculatorButton onClick={() => dispatch({ type: ActionType.CHOOSE_OPERATION, payload: '+' })} className="bg-teal-500/20 hover:bg-teal-500/40 hover:shadow-teal-500/50">+</CalculatorButton>

          <CalculatorButton onClick={() => dispatch({ type: ActionType.ADD_DIGIT, payload: '0' })} className="col-span-2">0</CalculatorButton>
          <CalculatorButton onClick={() => dispatch({ type: ActionType.ADD_DIGIT, payload: '.' })}>.</CalculatorButton>
          <CalculatorButton onClick={() => dispatch({ type: ActionType.EVALUATE })} className="bg-purple-500/20 hover:bg-purple-500/40 hover:shadow-purple-500/50">=</CalculatorButton>
        </div>

        <div className="p-4 pt-0">
          <button 
            onClick={handleExplain}
            className="w-full flex items-center justify-center gap-2 text-lg text-white font-semibold bg-indigo-500/20 hover:bg-indigo-500/40 rounded-2xl h-16 transition-all duration-300 ease-in-out transform hover:-translate-y-1 hover:shadow-[0_0_15px_rgba(132,102,246,0.6)] focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-opacity-75"
          >
            Explain Calculation <SparklesIcon />
          </button>
        </div>
      </div>
      
      <ExplanationModal 
        isOpen={isModalOpen} 
        onClose={closeModal} 
        explanation={explanation} 
        isLoading={isLoading}
        error={error}
      />
    </div>
  );
};

export default App;