import React, { useState } from 'react';
import { usePresentation } from '../contexts/PresentationContext';
import ThemeVariants from './ThemeVariants';

const DesignTabRibbon = () => {
  const { applyTheme, setSlideSize, customizeTheme, theme, changeFontFamily, selectedFont } = usePresentation();
  const [showColorDialog, setShowColorDialog] = useState(false);
  const [showFontDialog, setShowFontDialog] = useState(false);
  const [showThemeVariants, setShowThemeVariants] = useState(false);
  const [showEffectsDialog, setShowEffectsDialog] = useState(false);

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

  return (
    <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 py-2">
      <div className="flex items-stretch space-x-1">
        
        {/* Themes Group */}
        <div className="flex flex-col border-r border-gray-300 dark:border-gray-600 pr-4 mr-4">
          <div className="text-xs text-gray-600 dark:text-gray-400 mb-1 text-center">Themes</div>
          <div className="flex items-center space-x-2 overflow-x-auto max-w-md">
            {themes.map((themeItem, index) => (
              <button
                key={index}
                onClick={() => applyTheme(themeItem)}
                className="flex flex-col items-center space-y-1 p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded min-w-0"
                title={themeItem.name}
              >
                <div className={`w-16 h-12 rounded border-2 border-gray-300 ${themeItem.preview}`} />
                <span className="text-xs text-center truncate w-16">{themeItem.name}</span>
              </button>
            ))}
            <button
              onClick={() => setShowThemeVariants(true)}
              className="flex flex-col items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
            >
              <div className="w-16 h-12 rounded border-2 border-dashed border-gray-400 flex items-center justify-center">
                <span className="text-xs">More</span>
              </div>
              <span className="text-xs">Variants</span>
            </button>
          </div>
        </div>

        {/* Variants Group */}
        <div className="flex flex-col border-r border-gray-300 dark:border-gray-600 pr-4 mr-4">
          <div className="text-xs text-gray-600 dark:text-gray-400 mb-1 text-center">Variants</div>
          <div className="grid grid-cols-2 gap-1 max-w-32">
            {colorVariants.slice(0, 4).map((variant, index) => (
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

        {/* Customize Group */}
        <div className="flex flex-col border-r border-gray-300 dark:border-gray-600 pr-4 mr-4">
          <div className="text-xs text-gray-600 dark:text-gray-400 mb-1 text-center">Customize</div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setShowColorDialog(!showColorDialog)}
              className="flex flex-col items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
            >
              <div className="w-8 h-8 bg-red-100 dark:bg-red-900 rounded flex items-center justify-center mb-1">
                <span className="text-red-600 dark:text-red-400">🎨</span>
              </div>
              <span className="text-xs">Colors</span>
            </button>
            <button
              onClick={() => setShowFontDialog(!showFontDialog)}
              className="flex flex-col items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
            >
              <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded flex items-center justify-center mb-1">
                <span className="text-blue-600 dark:text-blue-400">🔤</span>
              </div>
              <span className="text-xs">Fonts</span>
            </button>
            <button
              onClick={() => setShowEffectsDialog(!showEffectsDialog)}
              className="flex flex-col items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
            >
              <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900 rounded flex items-center justify-center mb-1">
                <span className="text-purple-600 dark:text-purple-400">✨</span>
              </div>
              <span className="text-xs">Effects</span>
            </button>
          </div>
        </div>

        {/* Page Setup Group */}
        <div className="flex flex-col border-r border-gray-300 dark:border-gray-600 pr-4 mr-4">
          <div className="text-xs text-gray-600 dark:text-gray-400 mb-1 text-center">Page Setup</div>
          <div className="flex items-center space-x-2">
            <button className="flex flex-col items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded">
              <div className="w-8 h-8 bg-green-100 dark:bg-green-900 rounded flex items-center justify-center mb-1">
                <span className="text-green-600 dark:text-green-400">📐</span>
              </div>
              <span className="text-xs">Slide Size</span>
            </button>
            <button className="flex flex-col items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded">
              <div className="w-8 h-8 bg-green-100 dark:bg-green-900 rounded flex items-center justify-center mb-1">
                <span className="text-green-600 dark:text-green-400">📏</span>
              </div>
              <span className="text-xs">Slide Orientation</span>
            </button>
          </div>
        </div>

        {/* Designer Group */}
        <div className="flex flex-col">
          <div className="text-xs text-gray-600 dark:text-gray-400 mb-1 text-center">Designer</div>
          <button className="flex flex-col items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded">
            <div className="w-8 h-8 bg-indigo-100 dark:bg-indigo-900 rounded flex items-center justify-center mb-1">
              <span className="text-indigo-600 dark:text-indigo-400">🎭</span>
            </div>
            <span className="text-xs">Designer</span>
          </button>
        </div>

      </div>

      {/* Color Dialog */}
      {showColorDialog && (
        <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium">Theme Colors</h3>
            <button
              onClick={() => setShowColorDialog(false)}
              className="text-xs text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>
          </div>
          <div className="grid grid-cols-6 gap-2">
            {[
              '#1F4E79', '#0F2027', '#FFFFFF', '#D9E2F3', '#A5A5A5',
              '#E7E6E6', '#44546A', '#5B9BD5', '#70AD47', '#FFC000',
              '#264478', '#E7E6E6', '#44546A', '#5B9BD5', '#70AD47',
              '#636363', '#F2F2F2', '#5B9BD5', '#70AD47', '#FFC000',
              '#FF6B35', '#F7931E', '#FFD320', '#C5E063', '#6CBB3C',
              '#CA5010', '#DA3B01', '#EE1111', '#B4009E', '#5C2E91'
            ].map((color, index) => (
              <button
                key={index}
                onClick={() => {
                  customizeTheme({ colors: [color, color, color, color, color] });
                  setShowColorDialog(false);
                }}
                className="w-8 h-8 border border-gray-300 rounded hover:scale-110 transition-transform"
                style={{ backgroundColor: color }}
                title={`Color ${index + 1}`}
              />
            ))}
          </div>
        </div>
      )}

      {/* Font Dialog */}
      {showFontDialog && (
        <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium">Theme Fonts</h3>
            <button
              onClick={() => setShowFontDialog(false)}
              className="text-xs text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <h4 className="text-xs font-medium mb-2">Heading Font</h4>
              <select
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded text-sm"
                onChange={(e) => customizeTheme({ fonts: { ...theme.fonts, heading: e.target.value } })}
                defaultValue={theme.fonts?.heading || 'Calibri Light'}
              >
                <option>Calibri Light</option>
                <option>Arial</option>
                <option>Times New Roman</option>
                <option>Helvetica</option>
                <option>Georgia</option>
                <option>Verdana</option>
              </select>
            </div>
            <div>
              <h4 className="text-xs font-medium mb-2">Body Font</h4>
              <select
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded text-sm"
                onChange={(e) => customizeTheme({ fonts: { ...theme.fonts, body: e.target.value } })}
                defaultValue={theme.fonts?.body || 'Calibri'}
              >
                <option>Calibri</option>
                <option>Arial</option>
                <option>Times New Roman</option>
                <option>Helvetica</option>
                <option>Georgia</option>
                <option>Verdana</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {/* Effects Dialog */}
      {showEffectsDialog && (
        <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium">Theme Effects</h3>
            <button
              onClick={() => setShowEffectsDialog(false)}
              className="text-xs text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <button className="flex flex-col items-center p-4 hover:bg-gray-100 dark:hover:bg-gray-700 rounded border">
              <span className="text-2xl mb-2">✨</span>
              <span className="text-sm">Subtle</span>
            </button>
            <button className="flex flex-col items-center p-4 hover:bg-gray-100 dark:hover:bg-gray-700 rounded border">
              <span className="text-2xl mb-2">💎</span>
              <span className="text-sm">Moderate</span>
            </button>
            <button className="flex flex-col items-center p-4 hover:bg-gray-100 dark:hover:bg-gray-700 rounded border">
              <span className="text-2xl mb-2">🌟</span>
              <span className="text-sm">Intense</span>
            </button>
          </div>
        </div>
      )}

      {/* Theme Variants Modal */}
      {showThemeVariants && (
        <ThemeVariants onClose={() => setShowThemeVariants(false)} />
      )}

    </div>
  );
};

export default DesignTabRibbon;