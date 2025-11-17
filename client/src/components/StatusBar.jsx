import React, { useState } from 'react';
import { usePresentation } from '../contexts/PresentationContext';

const StatusBar = () => {
  const { slides, currentSlide, theme } = usePresentation();
  const [zoom, setZoom] = useState(100);
  const [view, setView] = useState('Normal');
  const [showViewMenu, setShowViewMenu] = useState(false);
  const [showZoomMenu, setShowZoomMenu] = useState(false);

  const views = [
    { name: 'Normal', icon: '📄' },
    { name: 'Outline View', icon: '📋' },
    { name: 'Slide Sorter', icon: '🗂️' },
    { name: 'Notes Page', icon: '📝' },
    { name: 'Reading View', icon: '👁️' }
  ];

  const zoomLevels = [25, 50, 75, 100, 125, 150, 200, 300, 400];

  const handleZoomChange = (newZoom) => {
    setZoom(newZoom);
    setShowZoomMenu(false);
    // Implement zoom functionality
  };

  const handleViewChange = (newView) => {
    setView(newView);
    setShowViewMenu(false);
    // Implement view change functionality
  };

  return (
    <div className="bg-white/95 dark:bg-slate-800/95 backdrop-blur-sm border-t border-slate-200/60 dark:border-slate-700/60 shadow-sm px-6 py-3">
      <div className="flex items-center justify-between text-sm text-slate-600 dark:text-slate-400">
        
        {/* Left side - Status and info */}
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-3 bg-green-50 dark:bg-green-900/20 px-3 py-1.5 rounded-full">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-sm" />
            <span className="font-medium text-green-700 dark:text-green-400">Ready</span>
          </div>
          
          <span>•</span>
          
          <div className="flex items-center space-x-2 bg-blue-50 dark:bg-blue-900/20 px-3 py-1.5 rounded-full">
            <span className="text-slate-600 dark:text-slate-400">Auto-save:</span>
            <span className="font-semibold text-blue-600 dark:text-blue-400">On</span>
          </div>
          
          <span>•</span>
          
          <div className="flex items-center space-x-2 bg-purple-50 dark:bg-purple-900/20 px-3 py-1.5 rounded-full">
            <span className="text-slate-600 dark:text-slate-400">Theme:</span>
            <span className="font-semibold text-purple-600 dark:text-purple-400">{theme.name}</span>
          </div>
          
          <span>•</span>
          
          <div className="flex items-center space-x-2 bg-amber-50 dark:bg-amber-900/20 px-3 py-1.5 rounded-full">
            <span className="text-lg">💡</span>
            <span className="font-medium text-amber-700 dark:text-amber-400">Press Enter for new slide</span>
          </div>
        </div>

        {/* Center - Slide info */}
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-3 bg-gradient-to-r from-indigo-50 to-blue-50 dark:from-indigo-900/20 dark:to-blue-900/20 px-4 py-2 rounded-xl shadow-sm">
            <span className="text-slate-600 dark:text-slate-400">Slide</span>
            <span className="font-bold text-xl text-indigo-600 dark:text-indigo-400">
              {currentSlide + 1}
            </span>
            <span className="text-slate-500 dark:text-slate-500">of</span>
            <span className="font-bold text-xl text-blue-600 dark:text-blue-400">
              {slides.length}
            </span>
          </div>
          
          <span>•</span>
          
          <div className="flex items-center space-x-2 bg-emerald-50 dark:bg-emerald-900/20 px-3 py-1.5 rounded-full">
            <span className="text-slate-600 dark:text-slate-400">Words:</span>
            <span className="font-bold text-emerald-600 dark:text-emerald-400">
              {slides.reduce((total, slide) => {
                const wordCount = (slide.title || '').split(' ').length + 
                                (slide.content || '').split(' ').length +
                                (slide.elements || []).reduce((elemTotal, elem) => 
                                  elemTotal + (elem.content || '').split(' ').length, 0);
                return total + wordCount;
              }, 0)}
            </span>
          </div>
        </div>

        {/* Right side - View and zoom controls */}
        <div className="flex items-center space-x-4">
          
          {/* View selector */}
          <div className="relative">
            <button
              onClick={() => setShowViewMenu(!showViewMenu)}
              className="flex items-center space-x-2 px-4 py-2 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 rounded-xl transition-all duration-200 shadow-sm hover:shadow-md"
            >
              <span className="text-slate-600 dark:text-slate-400">View:</span>
              <span className="font-semibold text-slate-800 dark:text-slate-200">{view}</span>
              <span className="text-xs text-slate-500">▼</span>
            </button>
            
            {showViewMenu && (
              <div className="absolute bottom-full right-0 mb-2 bg-white/95 dark:bg-slate-800/95 backdrop-blur-sm border border-slate-200/60 dark:border-slate-700/60 rounded-xl shadow-xl z-50 min-w-48">
                {views.map((viewOption, index) => (
                  <button
                    key={index}
                    onClick={() => handleViewChange(viewOption.name)}
                    className={`flex items-center space-x-3 w-full text-left px-4 py-3 hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 dark:hover:from-slate-700 dark:hover:to-slate-600 rounded-lg transition-all duration-200 ${
                      view === viewOption.name ? 'bg-gradient-to-r from-blue-100 to-indigo-100 dark:from-blue-900/50 dark:to-indigo-900/50 text-blue-600 dark:text-blue-400 font-semibold' : 'text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    <span>{viewOption.icon}</span>
                    <span>{viewOption.name}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
          
          <span>•</span>
          
          {/* Zoom controls */}
          <div className="flex items-center space-x-2">
            <button
              onClick={() => handleZoomChange(Math.max(25, zoom - 25))}
              className="w-6 h-6 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
              disabled={zoom <= 25}
            >
              −
            </button>
            
            <div className="relative">
              <button
                onClick={() => setShowZoomMenu(!showZoomMenu)}
                className="flex items-center space-x-1 px-2 py-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded min-w-16"
              >
                <span className="text-gray-800 dark:text-gray-200">{zoom}%</span>
                <span className="text-xs">▼</span>
              </button>
              
              {showZoomMenu && (
                <div className="absolute bottom-full right-0 mb-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg z-50">
                  <div className="p-2">
                    <div className="grid grid-cols-3 gap-1 mb-2">
                      {zoomLevels.map((level) => (
                        <button
                          key={level}
                          onClick={() => handleZoomChange(level)}
                          className={`px-2 py-1 text-xs rounded hover:bg-gray-100 dark:hover:bg-gray-700 ${
                            zoom === level ? 'bg-blue-50 dark:bg-blue-900 text-blue-600 dark:text-blue-400' : ''
                          }`}
                        >
                          {level}%
                        </button>
                      ))}
                    </div>
                    <div className="border-t border-gray-200 dark:border-gray-600 pt-2">
                      <button
                        onClick={() => handleZoomChange(100)}
                        className="w-full text-left px-2 py-1 text-xs hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
                      >
                        Fit to Window
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            <button
              onClick={() => handleZoomChange(Math.min(400, zoom + 25))}
              className="w-6 h-6 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
              disabled={zoom >= 400}
            >
              +
            </button>
          </div>
          
          <span>•</span>
          
          {/* Language and proofing */}
          <div className="flex items-center space-x-2">
            <button className="flex items-center space-x-1 px-2 py-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded">
              <span>🌐</span>
              <span>English (US)</span>
            </button>
          </div>
          
          <span>•</span>
          
          {/* Connection status */}
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-green-500 rounded-full" />
            <span>Connected</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatusBar;