import React, { useState } from 'react';
import { usePresentation } from '../contexts/PresentationContext';

const AnimationTabRibbon = () => {
  const {
    addAnimation,
    removeAnimation,
    setAnimationTiming,
    previewAnimation,
    selectedElement,
    animations
  } = usePresentation();

  const [showAnimationPane, setShowAnimationPane] = useState(false);
  const [showMotionPaths, setShowMotionPaths] = useState(false);
  const [showAnimationPainter, setShowAnimationPainter] = useState(false);

  const entranceAnimations = [
    { name: 'Appear', type: 'entrance', effect: 'appear', icon: '✨' },
    { name: 'Fade In', type: 'entrance', effect: 'fadeIn', icon: '🌅' },
    { name: 'Fly In', type: 'entrance', effect: 'flyIn', icon: '✈️' },
    { name: 'Float In', type: 'entrance', effect: 'floatIn', icon: '🎈' },
    { name: 'Split', type: 'entrance', effect: 'split', icon: '⚡' },
    { name: 'Wipe', type: 'entrance', effect: 'wipe', icon: '🧽' }
  ];

  const emphasisAnimations = [
    { name: 'Pulse', type: 'emphasis', effect: 'pulse', icon: '💓' },
    { name: 'Color Pulse', type: 'emphasis', effect: 'colorPulse', icon: '🌈' },
    { name: 'Teeter', type: 'emphasis', effect: 'teeter', icon: '⚖️' },
    { name: 'Spin', type: 'emphasis', effect: 'spin', icon: '🌀' }
  ];

  const exitAnimations = [
    { name: 'Disappear', type: 'exit', effect: 'disappear', icon: '💨' },
    { name: 'Fade Out', type: 'exit', effect: 'fadeOut', icon: '🌇' },
    { name: 'Fly Out', type: 'exit', effect: 'flyOut', icon: '🚀' },
    { name: 'Float Out', type: 'exit', effect: 'floatOut', icon: '🎭' }
  ];

  return (
    <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 py-2">
      <div className="flex items-stretch space-x-1">
        
        {/* Preview Group */}
        <div className="flex flex-col border-r border-gray-300 dark:border-gray-600 pr-4 mr-4">
          <div className="text-xs text-gray-600 dark:text-gray-400 mb-1 text-center">Preview</div>
          <button
            onClick={() => previewAnimation()}
            className="flex flex-col items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
          >
            <div className="w-8 h-8 bg-green-100 dark:bg-green-900 rounded flex items-center justify-center mb-1">
              <span className="text-green-600 dark:text-green-400">▶️</span>
            </div>
            <span className="text-xs">Preview</span>
          </button>
        </div>

        {/* Animation Group */}
        <div className="flex flex-col border-r border-gray-300 dark:border-gray-600 pr-4 mr-4">
          <div className="text-xs text-gray-600 dark:text-gray-400 mb-1 text-center">Animation</div>
          <div className="flex items-center space-x-1">
            {/* Entrance Animations */}
            <div className="flex flex-col items-center">
              <div className="text-xs text-green-600 font-medium mb-1">Entrance</div>
              <div className="flex space-x-1">
                {entranceAnimations.slice(0, 3).map((anim, index) => (
                  <button
                    key={index}
                    onClick={() => selectedElement && addAnimation(selectedElement.id, anim)}
                    className="flex flex-col items-center p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded border border-green-200"
                    title={anim.name}
                  >
                    <span className="text-sm">{anim.icon}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Emphasis Animations */}
            <div className="flex flex-col items-center">
              <div className="text-xs text-yellow-600 font-medium mb-1">Emphasis</div>
              <div className="flex space-x-1">
                {emphasisAnimations.slice(0, 3).map((anim, index) => (
                  <button
                    key={index}
                    onClick={() => selectedElement && addAnimation(selectedElement.id, anim)}
                    className="flex flex-col items-center p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded border border-yellow-200"
                    title={anim.name}
                  >
                    <span className="text-sm">{anim.icon}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Exit Animations */}
            <div className="flex flex-col items-center">
              <div className="text-xs text-red-600 font-medium mb-1">Exit</div>
              <div className="flex space-x-1">
                {exitAnimations.slice(0, 3).map((anim, index) => (
                  <button
                    key={index}
                    onClick={() => selectedElement && addAnimation(selectedElement.id, anim)}
                    className="flex flex-col items-center p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded border border-red-200"
                    title={anim.name}
                  >
                    <span className="text-sm">{anim.icon}</span>
                  </button>
                ))}
              </div>
            </div>

            <button className="flex flex-col items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded">
              <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded flex items-center justify-center mb-1">
                <span className="text-blue-600 dark:text-blue-400">⋯</span>
              </div>
              <span className="text-xs">More</span>
            </button>
          </div>
        </div>

        {/* Advanced Animation Group */}
        <div className="flex flex-col border-r border-gray-300 dark:border-gray-600 pr-4 mr-4">
          <div className="text-xs text-gray-600 dark:text-gray-400 mb-1 text-center">Advanced Animation</div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setShowMotionPaths(!showMotionPaths)}
              className="flex flex-col items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
            >
              <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900 rounded flex items-center justify-center mb-1">
                <span className="text-purple-600 dark:text-purple-400">🛤️</span>
              </div>
              <span className="text-xs">Motion Paths</span>
            </button>
            <button
              onClick={() => setShowAnimationPainter(!showAnimationPainter)}
              className="flex flex-col items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
            >
              <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900 rounded flex items-center justify-center mb-1">
                <span className="text-purple-600 dark:text-purple-400">🎨</span>
              </div>
              <span className="text-xs">Animation Painter</span>
            </button>
          </div>
        </div>

        {/* Timing Group */}
        <div className="flex flex-col border-r border-gray-300 dark:border-gray-600 pr-4 mr-4">
          <div className="text-xs text-gray-600 dark:text-gray-400 mb-1 text-center">Timing</div>
          <div className="flex items-center space-x-2">
            <button className="flex flex-col items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded">
              <div className="w-8 h-8 bg-orange-100 dark:bg-orange-900 rounded flex items-center justify-center mb-1">
                <span className="text-orange-600 dark:text-orange-400">🎬</span>
              </div>
              <span className="text-xs">Start</span>
            </button>
            <div className="flex flex-col space-y-1">
              <select 
                className="text-xs px-2 py-1 border border-gray-300 dark:border-gray-600 rounded"
                onChange={(e) => setAnimationTiming({ trigger: e.target.value })}
              >
                <option value="onClick">On Click</option>
                <option value="withPrevious">With Previous</option>
                <option value="afterPrevious">After Previous</option>
              </select>
              <div className="flex items-center space-x-1">
                <span className="text-xs">Duration:</span>
                <input
                  type="number"
                  className="w-12 px-1 py-1 text-xs border border-gray-300 dark:border-gray-600 rounded"
                  placeholder="1.0"
                  step="0.1"
                  min="0"
                  onChange={(e) => setAnimationTiming({ duration: parseFloat(e.target.value) })}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Animation Pane Group */}
        <div className="flex flex-col">
          <div className="text-xs text-gray-600 dark:text-gray-400 mb-1 text-center">Animation Pane</div>
          <button
            onClick={() => setShowAnimationPane(!showAnimationPane)}
            className="flex flex-col items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
          >
            <div className="w-8 h-8 bg-teal-100 dark:bg-teal-900 rounded flex items-center justify-center mb-1">
              <span className="text-teal-600 dark:text-teal-400">📋</span>
            </div>
            <span className="text-xs">Animation Pane</span>
          </button>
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

      {/* Motion Paths Dialog */}
      {showMotionPaths && (
        <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium">Motion Paths</h3>
            <button
              onClick={() => setShowMotionPaths(false)}
              className="text-xs text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>
          </div>
          <div className="grid grid-cols-4 gap-3">
            {[
              { name: 'Line', icon: '➡️' },
              { name: 'Arc', icon: '🌀' },
              { name: 'Turn', icon: '↩️' },
              { name: 'Shape', icon: '🔷' },
              { name: 'Loop', icon: '🔄' },
              { name: 'Peanut', icon: '🥜' },
              { name: 'Figure 8', icon: '∞' },
              { name: 'Heart', icon: '❤️' }
            ].map((path, index) => (
              <button
                key={index}
                onClick={() => {
                  if (selectedElement) {
                    addAnimation(selectedElement.id, {
                      type: 'motion',
                      effect: path.name.toLowerCase(),
                      icon: path.icon
                    });
                  }
                  setShowMotionPaths(false);
                }}
                className="flex flex-col items-center p-3 hover:bg-gray-100 dark:hover:bg-gray-700 rounded border"
              >
                <span className="text-lg mb-1">{path.icon}</span>
                <span className="text-xs text-center">{path.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Animation Painter Dialog */}
      {showAnimationPainter && (
        <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium">Animation Painter</h3>
            <button
              onClick={() => setShowAnimationPainter(false)}
              className="text-xs text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>
          </div>
          <div className="space-y-4">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Copy animation effects from one object to another. Click an animated object to copy its animation, then click another object to apply it.
            </p>
            <div className="flex items-center space-x-4">
              <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
                <span>🎨</span>
                <span>Copy Animation</span>
              </button>
              <span className="text-sm text-gray-500">Click on an animated object first</span>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default AnimationTabRibbon;