import React, { useState } from 'react';
import { usePresentation } from '../contexts/PresentationContext';

const QuickAccessToolbar = () => {
  const { 
    undo, 
    redo, 
    addSlide, 
    slides,
    currentSlide 
  } = usePresentation();
  
  const [showCustomizeMenu, setShowCustomizeMenu] = useState(false);
  const [customButtons, setCustomButtons] = useState([
    'save', 'undo', 'redo', 'newSlide', 'startSlideshow'
  ]);

  const availableButtons = [
    { id: 'save', name: 'Save', icon: '💾', action: () => console.log('Save') },
    { id: 'undo', name: 'Undo', icon: '↶', action: undo },
    { id: 'redo', name: 'Redo', icon: '↷', action: redo },
    { id: 'newSlide', name: 'New Slide', icon: '📄', action: () => addSlide() },
    { id: 'startSlideshow', name: 'Start Slideshow', icon: '▶️', action: () => window.dispatchEvent(new Event('startSlideshow')) },
    { id: 'print', name: 'Print', icon: '🖨️', action: () => console.log('Print') },
    { id: 'cut', name: 'Cut', icon: '✂️', action: () => console.log('Cut') },
    { id: 'copy', name: 'Copy', icon: '📄', action: () => console.log('Copy') },
    { id: 'paste', name: 'Paste', icon: '📋', action: () => console.log('Paste') },
    { id: 'formatPainter', name: 'Format Painter', icon: '🖌️', action: () => console.log('Format Painter') },
    { id: 'find', name: 'Find', icon: '🔍', action: () => console.log('Find') },
    { id: 'replace', name: 'Replace', icon: '🔄', action: () => console.log('Replace') }
  ];

  const handleButtonClick = (buttonId) => {
    const button = availableButtons.find(b => b.id === buttonId);
    if (button && button.action) {
      button.action();
    }
  };

  const toggleButton = (buttonId) => {
    if (customButtons.includes(buttonId)) {
      setCustomButtons(customButtons.filter(id => id !== buttonId));
    } else {
      setCustomButtons([...customButtons, buttonId]);
    }
  };

  const resetToDefault = () => {
    setCustomButtons(['save', 'undo', 'redo', 'newSlide', 'startSlideshow']);
    setShowCustomizeMenu(false);
  };

  return (
    <div className="flex items-center space-x-1 bg-gray-50 dark:bg-gray-900 px-2 py-1 border-b border-gray-200 dark:border-gray-700">
      
      {/* Quick Access Buttons */}
      {customButtons.map((buttonId) => {
        const button = availableButtons.find(b => b.id === buttonId);
        if (!button) return null;
        
        return (
          <button
            key={buttonId}
            onClick={() => handleButtonClick(buttonId)}
            className="w-6 h-6 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-700 rounded text-sm"
            title={button.name}
          >
            {button.icon}
          </button>
        );
      })}
      
      {/* Separator */}
      <div className="w-px h-4 bg-gray-300 dark:bg-gray-600 mx-1" />
      
      {/* Customize dropdown */}
      <div className="relative">
        <button
          onClick={() => setShowCustomizeMenu(!showCustomizeMenu)}
          className="w-6 h-6 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-700 rounded text-xs"
          title="Customize Quick Access Toolbar"
        >
          ▼
        </button>
        
        {showCustomizeMenu && (
          <div className="absolute top-full left-0 mt-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg z-50 w-64">
            <div className="p-3">
              <div className="text-sm font-medium mb-2">Customize Quick Access Toolbar</div>
              
              <div className="space-y-1 mb-3 max-h-48 overflow-y-auto">
                {availableButtons.map((button) => (
                  <label key={button.id} className="flex items-center space-x-2 hover:bg-gray-100 dark:hover:bg-gray-700 p-1 rounded">
                    <input
                      type="checkbox"
                      checked={customButtons.includes(button.id)}
                      onChange={() => toggleButton(button.id)}
                      className="text-blue-600"
                    />
                    <span className="text-sm">{button.icon}</span>
                    <span className="text-sm">{button.name}</span>
                  </label>
                ))}
              </div>
              
              <div className="border-t border-gray-200 dark:border-gray-600 pt-2 space-y-1">
                <button
                  onClick={resetToDefault}
                  className="block w-full text-left px-2 py-1 text-sm hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
                >
                  Reset to Default
                </button>
                <button
                  onClick={() => setShowCustomizeMenu(false)}
                  className="block w-full text-left px-2 py-1 text-sm hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
                >
                  More Commands...
                </button>
                <button
                  onClick={() => setShowCustomizeMenu(false)}
                  className="block w-full text-left px-2 py-1 text-sm hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
                >
                  Show Below the Ribbon
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
      
      {/* File name and controls */}
      <div className="flex-1 flex items-center justify-center">
        <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
          <span>Presentation{slides.length > 1 ? ` - ${slides.length} slides` : ''}</span>
          <span>•</span>
          <span className="text-green-600 dark:text-green-400">Saved</span>
        </div>
      </div>
      
      {/* Window controls (minimize, maximize, close) */}
      <div className="flex items-center space-x-1">
        <button
          className="w-6 h-6 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-700 rounded text-xs"
          title="Minimize"
        >
          −
        </button>
        <button
          className="w-6 h-6 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-700 rounded text-xs"
          title="Maximize"
        >
          ⬜
        </button>
        <button
          className="w-6 h-6 flex items-center justify-center hover:bg-red-500 hover:text-white rounded text-xs"
          title="Close"
        >
          ✕
        </button>
      </div>
    </div>
  );
};

export default QuickAccessToolbar;