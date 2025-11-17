import React, { useState } from 'react';
import { usePresentation } from '../contexts/PresentationContext';

const EquationEditor = ({ onClose }) => {
  const { addElement, currentSlide } = usePresentation();
  const [selectedCategory, setSelectedCategory] = useState('basic-math');
  const [equationText, setEquationText] = useState('');
  const [previewEquation, setPreviewEquation] = useState('');

  const equationCategories = [
    {
      id: 'basic-math',
      name: 'Basic Math',
      symbols: [
        { latex: '+', display: '+', name: 'Plus' },
        { latex: '-', display: '−', name: 'Minus' },
        { latex: '\\times', display: '×', name: 'Multiply' },
        { latex: '\\div', display: '÷', name: 'Divide' },
        { latex: '=', display: '=', name: 'Equals' },
        { latex: '\\neq', display: '≠', name: 'Not Equal' },
        { latex: '<', display: '<', name: 'Less Than' },
        { latex: '>', display: '>', name: 'Greater Than' },
        { latex: '\\leq', display: '≤', name: 'Less or Equal' },
        { latex: '\\geq', display: '≥', name: 'Greater or Equal' }
      ]
    },
    {
      id: 'fractions',
      name: 'Fractions',
      symbols: [
        { latex: '\\frac{a}{b}', display: 'a/b', name: 'Fraction' },
        { latex: '\\dfrac{a}{b}', display: 'a/b', name: 'Large Fraction' },
        { latex: 'a\\over b', display: 'a/b', name: 'Over' },
        { latex: '\\sqrt{x}', display: '√x', name: 'Square Root' },
        { latex: '\\sqrt[n]{x}', display: 'ⁿ√x', name: 'nth Root' },
        { latex: 'x^{2}', display: 'x²', name: 'Superscript' },
        { latex: 'x_{2}', display: 'x₂', name: 'Subscript' },
        { latex: '\\binom{n}{k}', display: 'C(n,k)', name: 'Binomial' }
      ]
    },
    {
      id: 'operators',
      name: 'Operators',
      symbols: [
        { latex: '\\sum', display: '∑', name: 'Sum' },
        { latex: '\\prod', display: '∏', name: 'Product' },
        { latex: '\\int', display: '∫', name: 'Integral' },
        { latex: '\\oint', display: '∮', name: 'Contour Integral' },
        { latex: '\\bigcup', display: '⋃', name: 'Union' },
        { latex: '\\bigcap', display: '⋂', name: 'Intersection' },
        { latex: '\\lim', display: 'lim', name: 'Limit' },
        { latex: '\\infty', display: '∞', name: 'Infinity' }
      ]
    },
    {
      id: 'greek-letters',
      name: 'Greek Letters',
      symbols: [
        { latex: '\\alpha', display: 'α', name: 'Alpha' },
        { latex: '\\beta', display: 'β', name: 'Beta' },
        { latex: '\\gamma', display: 'γ', name: 'Gamma' },
        { latex: '\\delta', display: 'δ', name: 'Delta' },
        { latex: '\\epsilon', display: 'ε', name: 'Epsilon' },
        { latex: '\\theta', display: 'θ', name: 'Theta' },
        { latex: '\\lambda', display: 'λ', name: 'Lambda' },
        { latex: '\\mu', display: 'μ', name: 'Mu' },
        { latex: '\\pi', display: 'π', name: 'Pi' },
        { latex: '\\sigma', display: 'σ', name: 'Sigma' }
      ]
    },
    {
      id: 'arrows',
      name: 'Arrows',
      symbols: [
        { latex: '\\rightarrow', display: '→', name: 'Right Arrow' },
        { latex: '\\leftarrow', display: '←', name: 'Left Arrow' },
        { latex: '\\uparrow', display: '↑', name: 'Up Arrow' },
        { latex: '\\downarrow', display: '↓', name: 'Down Arrow' },
        { latex: '\\leftrightarrow', display: '↔', name: 'Left Right Arrow' },
        { latex: '\\Rightarrow', display: '⇒', name: 'Implies' },
        { latex: '\\Leftarrow', display: '⇐', name: 'Implied By' },
        { latex: '\\iff', display: '⇔', name: 'If and Only If' }
      ]
    },
    {
      id: 'structures',
      name: 'Structures',
      symbols: [
        { latex: '\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}', display: '[a b; c d]', name: 'Matrix' },
        { latex: '\\begin{cases} a & \\text{if } x > 0 \\\\ b & \\text{if } x < 0 \\end{cases}', display: '{a if x>0, b if x<0}', name: 'Cases' },
        { latex: '\\begin{array}{cc} a & b \\\\ c & d \\end{array}', display: 'a b; c d', name: 'Array' },
        { latex: '\\left( \\frac{a}{b} \\right)', display: '(a/b)', name: 'Parentheses' },
        { latex: '\\left[ \\frac{a}{b} \\right]', display: '[a/b]', name: 'Brackets' },
        { latex: '\\left\\{ \\frac{a}{b} \\right\\}', display: '{a/b}', name: 'Braces' }
      ]
    }
  ];

  const commonEquations = [
    { name: 'Quadratic Formula', latex: 'x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}' },
    { name: 'Pythagorean Theorem', latex: 'a^2 + b^2 = c^2' },
    { name: 'Area of Circle', latex: 'A = \\pi r^2' },
    { name: 'Volume of Sphere', latex: 'V = \\frac{4}{3}\\pi r^3' },
    { name: 'Einstein\'s E=mc²', latex: 'E = mc^2' },
    { name: 'Newton\'s Second Law', latex: 'F = ma' },
    { name: 'Ohm\'s Law', latex: 'V = IR' },
    { name: 'Coulomb\'s Law', latex: 'F = k\\frac{q_1 q_2}{r^2}' }
  ];

  const insertSymbol = (latex) => {
    setEquationText(prev => prev + latex);
    updatePreview();
  };

  const insertEquation = (latex) => {
    setEquationText(latex);
    updatePreview();
  };

  const updatePreview = () => {
    // In a real implementation, this would render LaTeX
    // For now, we'll show a simplified preview
    setPreviewEquation(equationText);
  };

  const handleInsert = () => {
    const equationData = {
      type: 'equation',
      equation: equationText,
      latex: equationText,
      x: 100,
      y: 100,
      width: 200,
      height: 60,
      fontSize: 24,
      color: '#000000'
    };
    addElement(currentSlide, equationData);
    onClose();
  };

  const currentCategory = equationCategories.find(cat => cat.id === selectedCategory);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-5xl w-full mx-4 max-h-[85vh] overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Equation</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
          >
            ✕
          </button>
        </div>

        <div className="flex h-[600px]">
          {/* Categories Sidebar */}
          <div className="w-48 border-r border-gray-200 dark:border-gray-700 p-4">
            <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Symbols</h3>
            <div className="space-y-1">
              {equationCategories.map(category => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`w-full flex items-center space-x-2 px-3 py-2 rounded text-left ${
                    selectedCategory === category.id
                      ? 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300'
                      : 'hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300'
                  }`}
                >
                  <span className="text-sm">{category.name}</span>
                </button>
              ))}
            </div>

            <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3 mt-6">Common Equations</h3>
            <div className="space-y-1 max-h-48 overflow-y-auto">
              {commonEquations.map((eq, index) => (
                <button
                  key={index}
                  onClick={() => insertEquation(eq.latex)}
                  className="w-full text-left px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded text-xs text-gray-600 dark:text-gray-400"
                  title={eq.name}
                >
                  {eq.name}
                </button>
              ))}
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 flex flex-col">
            {/* Equation Input */}
            <div className="p-4 border-b border-gray-200 dark:border-gray-700">
              <div className="mb-3">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Equation
                </label>
                <textarea
                  value={equationText}
                  onChange={(e) => {
                    setEquationText(e.target.value);
                    updatePreview();
                  }}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md font-mono text-sm"
                  placeholder="Enter LaTeX equation or use symbols below"
                  rows={3}
                />
              </div>

              {/* Preview */}
              <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded-md">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Preview
                </label>
                <div className="text-lg font-mono text-center min-h-[40px] flex items-center justify-center">
                  {previewEquation || 'Your equation will appear here'}
                </div>
              </div>
            </div>

            {/* Symbols Grid */}
            <div className="flex-1 p-4 overflow-y-auto">
              <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                {currentCategory?.name} Symbols
              </h3>
              <div className="grid grid-cols-5 gap-2">
                {currentCategory?.symbols.map((symbol, index) => (
                  <button
                    key={index}
                    onClick={() => insertSymbol(symbol.latex)}
                    className="flex flex-col items-center p-3 border border-gray-200 dark:border-gray-600 rounded-lg hover:border-blue-300 dark:hover:border-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
                    title={symbol.name}
                  >
                    <span className="text-lg mb-1">{symbol.display}</span>
                    <span className="text-xs text-gray-600 dark:text-gray-400 text-center">
                      {symbol.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 dark:border-gray-700 p-4 flex justify-end space-x-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200"
          >
            Cancel
          </button>
          <button
            onClick={handleInsert}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            disabled={!equationText.trim()}
          >
            Insert
          </button>
        </div>
      </div>
    </div>
  );
};

export default EquationEditor;
