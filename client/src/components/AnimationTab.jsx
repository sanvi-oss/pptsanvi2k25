import React, { useState } from 'react';
import { usePresentation } from '../contexts/PresentationContext';

const AnimationTab = () => {
  const { 
    addAnimation, 
    removeAnimation, 
    setAnimationTiming, 
    previewAnimation,
    selectedElement,
    animations 
  } = usePresentation();
  
  const [showAnimationPane, setShowAnimationPane] = useState(false);
  const [selectedAnimation, setSelectedAnimation] = useState(null);

  const entranceAnimations = [
    { name: 'Appear', type: 'entrance', effect: 'appear', icon: '✨' },
    { name: 'Fade In', type: 'entrance', effect: 'fadeIn', icon: '🌅' },
    { name: 'Fly In', type: 'entrance', effect: 'flyIn', icon: '✈️' },
    { name: 'Float In', type: 'entrance', effect: 'floatIn', icon: '🎈' },
    { name: 'Split', type: 'entrance', effect: 'split', icon: '⚡' },
    { name: 'Wipe', type: 'entrance', effect: 'wipe', icon: '🧽' },
    { name: 'Shape', type: 'entrance', effect: 'shape', icon: '🔷' },
    { name: 'Wheel', type: 'entrance', effect: 'wheel', icon: '🎡' },
    { name: 'Random Bars', type: 'entrance', effect: 'randomBars', icon: '📊' },
    { name: 'Grow & Turn', type: 'entrance', effect: 'growTurn', icon: '🌱' }
  ];

  const emphasisAnimations = [
    { name: 'Pulse', type: 'emphasis', effect: 'pulse', icon: '💓' },
    { name: 'Color Pulse', type: 'emphasis', effect: 'colorPulse', icon: '🌈' },
    { name: 'Teeter', type: 'emphasis', effect: 'teeter', icon: '⚖️' },
    { name: 'Spin', type: 'emphasis', effect: 'spin', icon: '🌀' },
    { name: 'Grow/Shrink', type: 'emphasis', effect: 'growShrink', icon: '🔄' },
    { name: 'Desaturate', type: 'emphasis', effect: 'desaturate', icon: '⚫' },
    { name: 'Darken', type: 'emphasis', effect: 'darken', icon: '🌑' },
    { name: 'Lighten', type: 'emphasis', effect: 'lighten', icon: '☀️' }
  ];

  const exitAnimations = [
    { name: 'Disappear', type: 'exit', effect: 'disappear', icon: '💨' },
    { name: 'Fade Out', type: 'exit', effect: 'fadeOut', icon: '🌇' },
    { name: 'Fly Out', type: 'exit', effect: 'flyOut', icon: '🚀' },
    { name: 'Float Out', type: 'exit', effect: 'floatOut', icon: '🎭' },
    { name: 'Split', type: 'exit', effect: 'splitOut', icon: '💥' },
    { name: 'Wipe', type: 'exit', effect: 'wipeOut', icon: '🧹' },
    { name: 'Shape', type: 'exit', effect: 'shapeOut', icon: '🔶' },
    { name: 'Random Bars', type: 'exit', effect: 'randomBarsOut', icon: '📉' }
  ];

  const motionPaths = [
    { name: 'Lines', paths: ['→', '↑', '↓', '←'], icon: '📏' },
    { name: 'Arcs', paths: ['↗️', '↖️', '↙️', '↘️'], icon: '🌙' },
    { name: 'Turns', paths: ['↩️', '↪️'], icon: '🔄' },
    { name: 'Shapes', paths: ['⭕', '⬜', '🔺', '⭐'], icon: '🎯' },
    { name: 'Loops', paths: ['🔄', '🌀'], icon: '♾️' }
  ];

  const timingOptions = [
    { label: 'Very Fast', duration: 0.5 },
    { label: 'Fast', duration: 1 },
    { label: 'Medium', duration: 2 },
    { label: 'Slow', duration: 3 },
    { label: 'Very Slow', duration: 5 }
  ];

  const applyAnimation = (animation) => {
    if (selectedElement) {
      addAnimation(selectedElement, animation);
      setSelectedAnimation(animation);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 py-3">
      <div className="flex items-center space-x-6">
        
        {/* Preview Section */}
        <div className="flex flex-col items-center space-y-1 border-r border-gray-300 dark:border-gray-600 pr-6">
          <button
            onClick={() => previewAnimation()}
            className="flex flex-col items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
          >
            <span className="text-lg">▶️</span>
            <span className="text-xs">Preview</span>
          </button>
        </div>

        {/* Animation Gallery */}
        <div className="flex flex-col space-y-2 border-r border-gray-300 dark:border-gray-600 pr-6">
          <div className="text-xs font-medium text-gray-600 dark:text-gray-400">Animation</div>
          <div className="flex items-center space-x-2 overflow-x-auto max-w-md">
            {/* Entrance Animations */}
            <div className="flex flex-col items-center space-y-1">
              <div className="text-xs text-green-600 font-medium">Entrance</div>
              <div className="flex space-x-1">
                {entranceAnimations.slice(0, 4).map((anim, index) => (
                  <button
                    key={index}
                    onClick={() => applyAnimation(anim)}
                    className="flex flex-col items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded border border-green-200"
                    title={anim.name}
                  >
                    <span className="text-sm">{anim.icon}</span>
                    <span className="text-xs truncate w-12">{anim.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Emphasis Animations */}
            <div className="flex flex-col items-center space-y-1">
              <div className="text-xs text-yellow-600 font-medium">Emphasis</div>
              <div className="flex space-x-1">
                {emphasisAnimations.slice(0, 4).map((anim, index) => (
                  <button
                    key={index}
                    onClick={() => applyAnimation(anim)}
                    className="flex flex-col items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded border border-yellow-200"
                    title={anim.name}
                  >
                    <span className="text-sm">{anim.icon}</span>
                    <span className="text-xs truncate w-12">{anim.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Exit Animations */}
            <div className="flex flex-col items-center space-y-1">
              <div className="text-xs text-red-600 font-medium">Exit</div>
              <div className="flex space-x-1">
                {exitAnimations.slice(0, 4).map((anim, index) => (
                  <button
                    key={index}
                    onClick={() => applyAnimation(anim)}
                    className="flex flex-col items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded border border-red-200"
                    title={anim.name}
                  >
                    <span className="text-sm">{anim.icon}</span>
                    <span className="text-xs truncate w-12">{anim.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Animation Options */}
        <div className="flex flex-col items-center space-y-1 border-r border-gray-300 dark:border-gray-600 pr-6">
          <button className="flex flex-col items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded">
            <span className="text-lg">⚙️</span>
            <span className="text-xs">Effect Options</span>
          </button>
          <div className="flex items-center space-x-1">
            <button className="text-xs px-2 py-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded">
              Sound
            </button>
            <button className="text-xs px-2 py-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded">
              After Animation
            </button>
          </div>
        </div>

        {/* Timing Section */}
        <div className="flex flex-col space-y-2 border-r border-gray-300 dark:border-gray-600 pr-6">
          <div className="text-xs font-medium text-gray-600 dark:text-gray-400">Timing</div>
          <div className="flex items-center space-x-2">
            <button className="flex flex-col items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded">
              <span className="text-lg">🎬</span>
              <span className="text-xs">Start</span>
            </button>
            <select 
              className="text-xs px-2 py-1 border border-gray-300 dark:border-gray-600 rounded"
              onChange={(e) => setAnimationTiming({ trigger: e.target.value })}
            >
              <option value="onClick">On Click</option>
              <option value="withPrevious">With Previous</option>
              <option value="afterPrevious">After Previous</option>
            </select>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-xs">Duration:</span>
            <select 
              className="text-xs px-2 py-1 border border-gray-300 dark:border-gray-600 rounded"
              onChange={(e) => setAnimationTiming({ duration: parseFloat(e.target.value) })}
            >
              {timingOptions.map((option, index) => (
                <option key={index} value={option.duration}>
                  {option.label} ({option.duration}s)
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Advanced Animation */}
        <div className="flex flex-col items-center space-y-1 border-r border-gray-300 dark:border-gray-600 pr-6">
          <button className="flex flex-col items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded">
            <span className="text-lg">🛤️</span>
            <span className="text-xs">Motion Paths</span>
          </button>
          <button className="flex flex-col items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded">
            <span className="text-lg">🎨</span>
            <span className="text-xs">Animation Painter</span>
          </button>
        </div>

        {/* Animation Pane */}
        <div className="flex flex-col items-center space-y-1">
          <button
            onClick={() => setShowAnimationPane(!showAnimationPane)}
            className="flex flex-col items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
          >
            <span className="text-lg">📋</span>
            <span className="text-xs">Animation Pane</span>
          </button>
          {selectedAnimation && (
            <button
              onClick={() => removeAnimation(selectedElement)}
              className="text-xs px-2 py-1 bg-red-100 text-red-600 hover:bg-red-200 rounded"
            >
              Remove Animation
            </button>
          )}
        </div>

      </div>

      {/* Animation Pane */}
      {showAnimationPane && (
        <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium">Animation Pane</h3>
            <button
              onClick={() => setShowAnimationPane(false)}
              className="text-xs text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>
          </div>
          <div className="space-y-2">
            {animations && animations.length > 0 ? (
              animations.map((anim, index) => (
                <div key={index} className="flex items-center justify-between p-2 bg-white dark:bg-gray-800 rounded border">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm">{anim.icon}</span>
                    <span className="text-sm">{anim.name}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs text-gray-500">{anim.duration}s</span>
                    <button
                      onClick={() => removeAnimation(anim.id)}
                      className="text-xs text-red-600 hover:text-red-700"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-sm text-gray-500 text-center py-4">
                No animations added. Select an object and choose an animation.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default AnimationTab;