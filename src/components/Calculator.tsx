import React, { useState } from 'react';
import { Calculator, Delete } from 'lucide-react';

const CalculatorApp: React.FC = () => {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [operation, setOperation] = useState<string | null>(null);
  const [waitingForNewValue, setWaitingForNewValue] = useState(false);

  const inputNumber = (num: string) => {
    if (waitingForNewValue) {
      setDisplay(num);
      setWaitingForNewValue(false);
    } else {
      setDisplay(display === '0' ? num : display + num);
    }
  };

  const inputDecimal = () => {
    if (waitingForNewValue) {
      setDisplay('0.');
      setWaitingForNewValue(false);
    } else if (display.indexOf('.') === -1) {
      setDisplay(display + '.');
    }
  };

  const clear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setWaitingForNewValue(false);
  };

  const performOperation = (nextOperation: string) => {
    const inputValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(inputValue);
    } else if (operation) {
      const currentValue = previousValue || 0;
      const newValue = calculate(currentValue, inputValue, operation);

      setDisplay(String(newValue));
      setPreviousValue(newValue);
    }

    setWaitingForNewValue(true);
    setOperation(nextOperation);
  };

  const calculate = (firstValue: number, secondValue: number, operation: string): number => {
    switch (operation) {
      case '+':
        return firstValue + secondValue;
      case '-':
        return firstValue - secondValue;
      case '×':
        return firstValue * secondValue;
      case '÷':
        return firstValue / secondValue;
      case '=':
        return secondValue;
      default:
        return secondValue;
    }
  };

  const performEquals = () => {
    if (operation && previousValue !== null) {
      const inputValue = parseFloat(display);
      const newValue = calculate(previousValue, inputValue, operation);

      setDisplay(String(newValue));
      setPreviousValue(null);
      setOperation(null);
      setWaitingForNewValue(true);
    }
  };

  const performSpecialOperation = (op: string) => {
    const inputValue = parseFloat(display);
    let result: number;

    switch (op) {
      case '√':
        result = Math.sqrt(inputValue);
        break;
      case 'x²':
        result = inputValue * inputValue;
        break;
      case '1/x':
        result = 1 / inputValue;
        break;
      case '%':
        result = inputValue / 100;
        break;
      case '+/-':
        result = inputValue * -1;
        break;
      default:
        return;
    }

    setDisplay(String(result));
    setWaitingForNewValue(true);
  };

  const buttons = [
    { label: 'C', type: 'clear', className: 'bg-red-500 hover:bg-red-600' },
    { label: '+/-', type: 'special', className: 'bg-white/20 hover:bg-white/30' },
    { label: '%', type: 'special', className: 'bg-white/20 hover:bg-white/30' },
    { label: '÷', type: 'operation', className: 'bg-blue-500 hover:bg-blue-600' },
    
    { label: '7', type: 'number', className: 'bg-white/10 hover:bg-white/20' },
    { label: '8', type: 'number', className: 'bg-white/10 hover:bg-white/20' },
    { label: '9', type: 'number', className: 'bg-white/10 hover:bg-white/20' },
    { label: '×', type: 'operation', className: 'bg-blue-500 hover:bg-blue-600' },
    
    { label: '4', type: 'number', className: 'bg-white/10 hover:bg-white/20' },
    { label: '5', type: 'number', className: 'bg-white/10 hover:bg-white/20' },
    { label: '6', type: 'number', className: 'bg-white/10 hover:bg-white/20' },
    { label: '-', type: 'operation', className: 'bg-blue-500 hover:bg-blue-600' },
    
    { label: '1', type: 'number', className: 'bg-white/10 hover:bg-white/20' },
    { label: '2', type: 'number', className: 'bg-white/10 hover:bg-white/20' },
    { label: '3', type: 'number', className: 'bg-white/10 hover:bg-white/20' },
    { label: '+', type: 'operation', className: 'bg-blue-500 hover:bg-blue-600' },
    
    { label: '0', type: 'number', className: 'bg-white/10 hover:bg-white/20 col-span-2' },
    { label: '.', type: 'decimal', className: 'bg-white/10 hover:bg-white/20' },
    { label: '=', type: 'equals', className: 'bg-green-500 hover:bg-green-600' },
  ];

  const scientificButtons = [
    { label: '√', type: 'special', className: 'bg-purple-500 hover:bg-purple-600' },
    { label: 'x²', type: 'special', className: 'bg-purple-500 hover:bg-purple-600' },
    { label: '1/x', type: 'special', className: 'bg-purple-500 hover:bg-purple-600' },
  ];

  const handleButtonClick = (button: any) => {
    switch (button.type) {
      case 'number':
        inputNumber(button.label);
        break;
      case 'decimal':
        inputDecimal();
        break;
      case 'operation':
        performOperation(button.label);
        break;
      case 'equals':
        performEquals();
        break;
      case 'clear':
        clear();
        break;
      case 'special':
        performSpecialOperation(button.label);
        break;
    }
  };

  return (
    <div className="backdrop-blur-md bg-white/10 rounded-2xl p-8 border border-white/20 shadow-2xl max-w-md mx-auto">
      <div className="flex items-center justify-center mb-6">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2">
          <Calculator size={24} />
          Calculator
        </h2>
      </div>

      {/* Display */}
      <div className="bg-black/30 rounded-xl p-6 mb-6">
        <div className="text-right">
          <div className="text-white/60 text-sm mb-1">
            {operation && previousValue !== null && `${previousValue} ${operation}`}
          </div>
          <div className="text-white text-4xl font-mono font-bold truncate">
            {display}
          </div>
        </div>
      </div>

      {/* Scientific Functions */}
      <div className="grid grid-cols-3 gap-3 mb-4">
        {scientificButtons.map((button) => (
          <button
            key={button.label}
            onClick={() => handleButtonClick(button)}
            className={`${button.className} text-white font-semibold py-3 px-4 rounded-xl transition-all duration-200 transform hover:scale-105 active:scale-95`}
          >
            {button.label}
          </button>
        ))}
      </div>

      {/* Main Calculator Buttons */}
      <div className="grid grid-cols-4 gap-3">
        {buttons.map((button) => (
          <button
            key={button.label}
            onClick={() => handleButtonClick(button)}
            className={`${button.className} ${button.className.includes('col-span-2') ? 'col-span-2' : ''} text-white font-semibold py-4 px-4 rounded-xl transition-all duration-200 transform hover:scale-105 active:scale-95`}
          >
            {button.label}
          </button>
        ))}
      </div>

      <div className="mt-6 text-center">
        <button
          onClick={clear}
          className="text-white/60 hover:text-white/80 text-sm flex items-center gap-1 mx-auto transition-colors duration-200"
        >
          <Delete size={16} />
          Clear All
        </button>
      </div>
    </div>
  );
};

export default CalculatorApp;