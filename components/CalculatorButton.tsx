
import React from 'react';

interface CalculatorButtonProps {
  onClick: () => void;
  children: React.ReactNode;
  className?: string;
}

const CalculatorButton: React.FC<CalculatorButtonProps> = ({ onClick, children, className = '' }) => {
  return (
    <button
      onClick={onClick}
      className={`
        text-3xl text-white font-light
        bg-white/10 hover:bg-white/20
        rounded-2xl h-20 
        transition-all duration-300 ease-in-out
        transform hover:-translate-y-1
        focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-opacity-75
        hover:shadow-[0_0_15px_rgba(255,255,255,0.2)]
        ${className}
      `}
    >
      {children}
    </button>
  );
};

export default CalculatorButton;
