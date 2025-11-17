import React, { useState } from 'react';
import { usePresentation } from '../contexts/PresentationContext';

const WordArtEditor = ({ onClose }) => {
  const { addElement, currentSlide } = usePresentation();
  const [selectedText, setSelectedText] = useState('Your Text Here');
  const [selectedStyle, setSelectedStyle] = useState('gradient-fill');
  const [selectedTransform, setSelectedTransform] = useState('none');
  const [selectedColor, setSelectedColor] = useState('#1F4E79');

  const wordArtStyles = [
    {
      id: 'gradient-fill',
      name: 'Gradient Fill',
      preview: 'linear-gradient(45deg, #1F4E79, #2E8B57)',
      colors: ['#1F4E79', '#2E8B57']
    },
    {
      id: 'pattern-fill',
      name: 'Pattern Fill',
      preview: 'repeating-linear-gradient(45deg, #FF6B35, #FF6B35 10px, #F7931E 10px, #F7931E 20px)',
      colors: ['#FF6B35', '#F7931E']
    },
    {
      id: 'texture-fill',
      name: 'Texture Fill',
      preview: 'linear-gradient(45deg, #8B4513, #D2691E)',
      colors: ['#8B4513', '#D2691E']
    },
    {
      id: 'outline',
      name: 'Outline',
      preview: 'transparent',
      colors: ['#1F4E79']
    },
    {
      id: 'glow',
      name: 'Glow Effect',
      preview: 'linear-gradient(45deg, #FFD700, #FFA500)',
      colors: ['#FFD700', '#FFA500']
    },
    {
      id: 'shadow',
      name: 'Shadow Effect',
      preview: 'linear-gradient(45deg, #4B0082, #8A2BE2)',
      colors: ['#4B0082', '#8A2BE2']
    },
    {
      id: 'reflection',
      name: 'Reflection',
      preview: 'linear-gradient(45deg, #20B2AA, #48D1CC)',
      colors: ['#20B2AA', '#48D1CC']
    },
    {
      id: 'metal',
      name: 'Metal Effect',
      preview: 'linear-gradient(45deg, #C0C0C0, #808080)',
      colors: ['#C0C0C0', '#808080']
    }
  ];

  const textTransforms = [
    { id: 'none', name: 'None', icon: '📝' },
    { id: 'arch-up', name: 'Arch Up', icon: '🌓' },
    { id: 'arch-down', name: 'Arch Down', icon: '🌘' },
    { id: 'circle', name: 'Circle', icon: '⭕' },
    { id: 'wave1', name: 'Wave 1', icon: '🌊' },
    { id: 'wave2', name: 'Wave 2', icon: '〰️' },
    { id: 'cascade-up', name: 'Cascade Up', icon: '📈' },
    { id: 'cascade-down', name: 'Cascade Down', icon: '📉' },
    { id: 'slant-up', name: 'Slant Up', icon: '↗️' },
    { id: 'slant-down', name: 'Slant Down', icon: '↘️' },
    { id: 'fade-right', name: 'Fade Right', icon: '🌅' },
    { id: 'fade-left', name: 'Fade Left', icon: '🌄' },
    { id: 'fade-up', name: 'Fade Up', icon: '⬆️' },
    { id: 'fade-down', name: 'Fade Down', icon: '⬇️' },
    { id: 'inflate', name: 'Inflate', icon: '💥' },
    { id: 'deflate', name: 'Deflate', icon: '🗜️' }
  ];

  const insertWordArt = () => {
    const wordArtData = {
      type: 'wordart',
      text: selectedText,
      style: selectedStyle,
      transform: selectedTransform,
      color: selectedColor,
      x: 100,
      y: 100,
      width: 300,
      height: 100,
      fontSize: 48,
      fontFamily: 'Arial Black',
      textAlign: 'center'
    };
    addElement(currentSlide, wordArtData);
    onClose();
  };

  const getPreviewStyle = (style) => {
    const styleData = wordArtStyles.find(s => s.id === style);
    if (!styleData) return {};

    switch (style) {
      case 'gradient-fill':
        return {
          background: `linear-gradient(45deg, ${styleData.colors[0]}, ${styleData.colors[1]})`,
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        };
      case 'pattern-fill':
        return {
          background: styleData.preview,
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        };
      case 'texture-fill':
        return {
          background: styleData.preview,
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        };
      case 'outline':
        return {
          color: 'transparent',
          WebkitTextStroke: `2px ${styleData.colors[0]}`
        };
      case 'glow':
        return {
          color: styleData.colors[0],
          textShadow: `0 0 10px ${styleData.colors[1]}, 0 0 20px ${styleData.colors[1]}, 0 0 30px ${styleData.colors[1]}`
        };
      case 'shadow':
        return {
          color: styleData.colors[0],
          textShadow: `2px 2px 4px ${styleData.colors[1]}`
        };
      case 'reflection':
        return {
          color: styleData.colors[0],
          background: `linear-gradient(45deg, ${styleData.colors[0]}, ${styleData.colors[1]})`,
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        };
      case 'metal':
        return {
          background: styleData.preview,
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        };
      default:
        return { color: selectedColor };
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-4xl w-full mx-4 max-h-[80vh] overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">WordArt</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
          >
            ✕
          </button>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-2 gap-6">
            {/* Text Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Your Text
              </label>
              <textarea
                value={selectedText}
                onChange={(e) => setSelectedText(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md resize-none h-24"
                placeholder="Enter your text here"
              />
            </div>

            {/* Preview */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Preview
              </label>
              <div className="border border-gray-300 dark:border-gray-600 rounded-md h-24 flex items-center justify-center bg-gray-50 dark:bg-gray-900">
                <div
                  className="text-2xl font-bold text-center select-none"
                  style={getPreviewStyle(selectedStyle)}
                >
                  {selectedText || 'Your Text Here'}
                </div>
              </div>
            </div>
          </div>

          {/* WordArt Styles */}
          <div className="mt-6">
            <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">WordArt Styles</h3>
            <div className="grid grid-cols-4 gap-3">
              {wordArtStyles.map(style => (
                <button
                  key={style.id}
                  onClick={() => setSelectedStyle(style.id)}
                  className={`p-3 border rounded-lg text-center hover:border-blue-300 dark:hover:border-blue-600 transition-colors ${
                    selectedStyle === style.id
                      ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                      : 'border-gray-300 dark:border-gray-600'
                  }`}
                >
                  <div
                    className="text-lg font-bold mb-2 h-8 flex items-center justify-center"
                    style={getPreviewStyle(style.id)}
                  >
                    Aa
                  </div>
                  <span className="text-xs text-gray-600 dark:text-gray-400">{style.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Text Effects */}
          <div className="mt-6">
            <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Text Effects</h3>
            <div className="grid grid-cols-4 gap-3">
              {textTransforms.map(transform => (
                <button
                  key={transform.id}
                  onClick={() => setSelectedTransform(transform.id)}
                  className={`p-3 border rounded-lg text-center hover:border-blue-300 dark:hover:border-blue-600 transition-colors ${
                    selectedTransform === transform.id
                      ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                      : 'border-gray-300 dark:border-gray-600'
                  }`}
                >
                  <span className="text-2xl mb-2">{transform.icon}</span>
                  <span className="text-xs text-gray-600 dark:text-gray-400">{transform.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Color Picker */}
          <div className="mt-6">
            <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Text Color</h3>
            <div className="flex items-center space-x-3">
              <input
                type="color"
                value={selectedColor}
                onChange={(e) => setSelectedColor(e.target.value)}
                className="w-12 h-8 border border-gray-300 dark:border-gray-600 rounded cursor-pointer"
              />
              <span className="text-sm text-gray-600 dark:text-gray-400">Choose a color</span>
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
            onClick={insertWordArt}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Insert
          </button>
        </div>
      </div>
    </div>
  );
};

export default WordArtEditor;
