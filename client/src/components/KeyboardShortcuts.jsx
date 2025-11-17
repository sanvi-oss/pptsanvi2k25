import React, { useEffect, useState } from 'react';
import { usePresentation } from '../contexts/PresentationContext';

const KeyboardShortcuts = () => {
  const [showHelp, setShowHelp] = useState(false);
  const { undo, redo, copy, paste, cutElement, copyElement, pasteElement } = usePresentation();

  useEffect(() => {
    const handleKeyDown = (e) => {
      // Slideshow controls
      if (e.key === 'Escape') {
        window.dispatchEvent(new Event('exitSlideshow'));
      }
      if (e.key === 'F5') {
        e.preventDefault();
        window.dispatchEvent(new Event('startSlideshow'));
      }
      
      // Help dialog
      if (e.key === 'F1' || (e.ctrlKey && e.key === '/')) {
        e.preventDefault();
        setShowHelp(!showHelp);
      }
      
      // Close help dialog
      if (showHelp && e.key === 'Escape') {
        setShowHelp(false);
      }
      
      // Edit operations (only when not in input fields)
      if (!e.target.matches('input, textarea, [contenteditable]')) {
        if (e.ctrlKey && e.key === 'z') {
          e.preventDefault();
          undo();
        }
        if (e.ctrlKey && e.key === 'y') {
          e.preventDefault();
          redo();
        }
        if (e.ctrlKey && e.key === 'c') {
          e.preventDefault();
          copyElement();
        }
        if (e.ctrlKey && e.key === 'v') {
          e.preventDefault();
          pasteElement();
        }
        if (e.ctrlKey && e.key === 'x') {
          e.preventDefault();
          cutElement();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showHelp, undo, redo, copy, paste, cutElement, copyElement, pasteElement]);

  const shortcuts = [
    { category: 'Slide Management', items: [
      { keys: 'Enter', description: 'Create new slide' },
      { keys: 'Ctrl+N', description: 'New slide' },
      { keys: 'Ctrl+D', description: 'Duplicate slide' },
      { keys: 'Delete', description: 'Delete slide' }
    ]},
    { category: 'Edit Operations', items: [
      { keys: 'Ctrl+Z', description: 'Undo' },
      { keys: 'Ctrl+Y', description: 'Redo' },
      { keys: 'Ctrl+C', description: 'Copy element' },
      { keys: 'Ctrl+V', description: 'Paste element' },
      { keys: 'Ctrl+X', description: 'Cut element' }
    ]},
    { category: 'Slideshow', items: [
      { keys: 'F5', description: 'Start slideshow' },
      { keys: 'Escape', description: 'Exit slideshow' },
      { keys: 'Space/→', description: 'Next slide' },
      { keys: '←', description: 'Previous slide' }
    ]},
    { category: 'Help', items: [
      { keys: 'F1', description: 'Show keyboard shortcuts' },
      { keys: 'Ctrl+/', description: 'Toggle help' }
    ]}
  ];

  return (
    <>
      {showHelp && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 max-w-2xl w-full mx-4 max-h-96 overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">Keyboard Shortcuts</h2>
              <button
                onClick={() => setShowHelp(false)}
                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
              >
                ✕
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {shortcuts.map((category, index) => (
                <div key={index}>
                  <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">
                    {category.category}
                  </h3>
                  <div className="space-y-2">
                    {category.items.map((shortcut, itemIndex) => (
                      <div key={itemIndex} className="flex items-center justify-between">
                        <span className="text-sm text-gray-600 dark:text-gray-400">
                          {shortcut.description}
                        </span>
                        <kbd className="px-2 py-1 text-xs font-mono bg-gray-100 dark:bg-gray-700 rounded border">
                          {shortcut.keys}
                        </kbd>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-6 text-center">
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Press <kbd className="px-1 py-0.5 text-xs bg-gray-100 dark:bg-gray-700 rounded">Esc</kbd> or click outside to close
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default KeyboardShortcuts;