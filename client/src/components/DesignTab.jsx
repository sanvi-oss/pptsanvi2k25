import React, { useState } from 'react';
import { usePresentation } from '../contexts/PresentationContext';

const DesignTab = () => {
  const { applyTheme, setSlideSize, customizeTheme } = usePresentation();
  const [showColorDialog, setShowColorDialog] = useState(false);
  const [showFontDialog, setShowFontDialog] = useState(false);

  const themes = [
    { name: 'Office', colors: ['#FFFFFF', '#1F4E79', '#0F2027'], preview: 'bg-gradient-to-r from-blue-900 to-blue-700' },
    { name: 'Facet', colors: ['#FFFFFF', '#2E8B57', '#228B22'], preview: 'bg-gradient-to-r from-green-700 to-green-500' },
    { name: 'Integral', colors: ['#FFFFFF', '#8B4513', '#A0522D'], preview: 'bg-gradient-to-r from-orange-700 to-orange-500' },
    { name: 'Ion', colors: ['#FFFFFF', '#4B0082', '#8A2BE2'], preview: 'bg-gradient-to-r from-purple-700 to-purple-500' },
    { name: 'Retrospect', colors: ['#FFFFFF', '#DC143C', '#B22222'], preview: 'bg-gradient-to-r from-red-700 to-red-500' },
    { name: 'Slice', colors: ['#FFFFFF', '#FF6347', '#FF4500'], preview: 'bg-gradient-to-r from-orange-600 to-red-500' },
    { name: 'Wisp', colors: ['#FFFFFF', '#20B2AA', '#48D1CC'], preview: 'bg-gradient-to-r from-teal-600 to-teal-400' },
    { name: 'Wood Type', colors: ['#FFFFFF', '#8B4513', '#D2691E'], preview: 'bg-gradient-to-r from-yellow-700 to-orange-600' }
  ];

  const colorVariants = [
    ['#1F4E79', '#0F2027', '#FFFFFF', '#D9E2F3', '#A5A5A5'],
    ['#E7E6E6', '#44546A', '#5B9BD5', '#70AD47', '#FFC000'],
    ['#264478', '#E7E6E6', '#44546A', '#5B9BD5', '#70AD47'],
    ['#636363', '#F2F2F2', '#5B9BD5', '#70AD47', '#FFC000'],
    ['#FF6B35', '#F7931E', '#FFD320', '#C5E063', '#6CBB3C'],
    ['#CA5010', '#DA3B01', '#EE1111', '#B4009E', '#5C2E91']
  ];

  const fontPairs = [
    { heading: 'Calibri Light', body: 'Calibri' },
    { heading: 'Arial', body: 'Arial' },
    { heading: 'Georgia', body: 'Georgia' },
    { heading: 'Times New Roman', body: 'Times New Roman' },
    { heading: 'Trebuchet MS', body: 'Trebuchet MS' },
    { heading: 'Verdana', body: 'Verdana' }
  ];

  const slideSizes = [
    { name: 'Standard (4:3)', width: 1024, height: 768 },
    { name: 'Widescreen (16:9)', width: 1920, height: 1080 },
    { name: 'Widescreen (16:10)', width: 1440, height: 900 },
    { name: 'Letter Paper (8.5 x 11 in)', width: 816, height: 1056 },
    { name: 'Ledger Paper (11 x 17 in)', width: 1056, height: 1632 },
    { name: 'A3 Paper (297 x 420 mm)', width: 1123, height: 1587 },
    { name: 'A4 Paper (210 x 297 mm)', width: 794, height: 1123 },
    { name: 'B4 (JIS) Paper', width: 971, height: 1372 },
    { name: 'B5 (JIS) Paper', width: 729, height: 1032 }
  ];

  return (
    <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 py-3">
      <div className="flex items-center space-x-6">
        
        {/* Themes Section */}
        <div className="flex flex-col space-y-2 border-r border-gray-300 dark:border-gray-600 pr-6">
          <div className="text-xs font-medium text-gray-600 dark:text-gray-400">Themes</div>
          <div className="flex items-center space-x-2 overflow-x-auto">
            {themes.map((theme, index) => (
              <button
                key={index}
                onClick={() => applyTheme(theme)}
                className="flex flex-col items-center space-y-1 p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded min-w-0"
                title={theme.name}
              >
                <div className={`w-16 h-12 rounded border-2 border-gray-300 ${theme.preview}`} />
                <span className="text-xs text-center truncate w-16">{theme.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Variants Section */}
        <div className="flex flex-col space-y-2 border-r border-gray-300 dark:border-gray-600 pr-6">
          <div className="text-xs font-medium text-gray-600 dark:text-gray-400">Variants</div>
          <div className="grid grid-cols-2 gap-1">
            {colorVariants.map((variant, index) => (
              <button
                key={index}
                onClick={() => customizeTheme({ colors: variant })}
                className="flex space-x-1 p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
                title={`Color Variant ${index + 1}`}
              >
                {variant.slice(0, 4).map((color, colorIndex) => (
                  <div
                    key={colorIndex}
                    className="w-3 h-8 border border-gray-300"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </button>
            ))}
          </div>
        </div>

        {/* Customize Section */}
        <div className="flex flex-col items-center space-y-1 border-r border-gray-300 dark:border-gray-600 pr-6">
          <div className="flex items-center space-x-2">
            <div className="relative">
              <button
                onClick={() => setShowColorDialog(!showColorDialog)}
                className="flex flex-col items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
              >
                <span className="text-lg">🎨</span>
                <span className="text-xs">Colors</span>
              </button>
              {showColorDialog && (
                <div className="absolute top-full left-0 mt-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg z-50 p-4 w-64">
                  <div className="mb-2 text-sm font-medium">Theme Colors</div>
                  <div className="grid grid-cols-5 gap-2 mb-4">
                    {['#1F4E79', '#0F2027', '#FFFFFF', '#D9E2F3', '#A5A5A5', 
                      '#E7E6E6', '#44546A', '#5B9BD5', '#70AD47', '#FFC000'].map((color, index) => (
                      <button
                        key={index}
                        className="w-8 h-8 rounded border-2 border-gray-300 hover:border-gray-500"
                        style={{ backgroundColor: color }}
                        onClick={() => customizeTheme({ primaryColor: color })}
                      />
                    ))}
                  </div>
                  <button
                    onClick={() => setShowColorDialog(false)}
                    className="text-xs text-gray-500 hover:text-gray-700"
                  >
                    Close
                  </button>
                </div>
              )}
            </div>
            
            <div className="relative">
              <button
                onClick={() => setShowFontDialog(!showFontDialog)}
                className="flex flex-col items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
              >
                <span className="text-lg">🔤</span>
                <span className="text-xs">Fonts</span>
              </button>
              {showFontDialog && (
                <div className="absolute top-full left-0 mt-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg z-50 p-4 w-64">
                  <div className="mb-2 text-sm font-medium">Font Pairs</div>
                  <div className="space-y-2">
                    {fontPairs.map((pair, index) => (
                      <button
                        key={index}
                        onClick={() => customizeTheme({ fonts: pair })}
                        className="block w-full text-left p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
                      >
                        <div className="text-sm font-medium" style={{ fontFamily: pair.heading }}>
                          {pair.heading}
                        </div>
                        <div className="text-xs text-gray-600" style={{ fontFamily: pair.body }}>
                          {pair.body}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button className="flex flex-col items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded">
              <span className="text-lg">🎭</span>
              <span className="text-xs">Effects</span>
            </button>
          </div>
        </div>

        {/* Page Setup Section */}
        <div className="flex flex-col items-center space-y-1 border-r border-gray-300 dark:border-gray-600 pr-6">
          <button className="flex flex-col items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded">
            <span className="text-lg">📐</span>
            <span className="text-xs">Slide Size</span>
          </button>
          <div className="flex items-center space-x-1">
            <button
              onClick={() => setSlideSize(slideSizes[0])}
              className="text-xs px-2 py-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
            >
              4:3
            </button>
            <button
              onClick={() => setSlideSize(slideSizes[1])}
              className="text-xs px-2 py-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
            >
              16:9
            </button>
          </div>
        </div>

        {/* Format Background Section */}
        <div className="flex flex-col items-center space-y-1">
          <button className="flex flex-col items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded">
            <span className="text-lg">🖼️</span>
            <span className="text-xs">Format Background</span>
          </button>
          <div className="flex items-center space-x-1">
            <button className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded" title="Solid Fill">
              <div className="w-4 h-4 bg-blue-500 rounded"></div>
            </button>
            <button className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded" title="Gradient">
              <div className="w-4 h-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded"></div>
            </button>
            <button className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded" title="Picture">
              <span className="text-xs">🖼️</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default DesignTab;