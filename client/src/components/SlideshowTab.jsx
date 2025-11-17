import React, { useState } from 'react';
import { usePresentation } from '../contexts/PresentationContext';

const SlideshowTab = ({ onStartSlideshow }) => {
  const { 
    slides, 
    currentSlide, 
    setSlideTransition, 
    setSlideTiming, 
    recordSlideshow,
    setupSlideshow,
    isRecording 
  } = usePresentation();
  
  const [showTransitionDialog, setShowTransitionDialog] = useState(false);
  const [showTimingDialog, setShowTimingDialog] = useState(false);
  const [showSetupDialog, setShowSetupDialog] = useState(false);

  const transitions = [
    { name: 'None', type: 'none', icon: '⬜', duration: 0 },
    { name: 'Fade', type: 'fade', icon: '🌅', duration: 1 },
    { name: 'Push', type: 'push', icon: '➡️', duration: 0.8 },
    { name: 'Wipe', type: 'wipe', icon: '🧽', duration: 1 },
    { name: 'Split', type: 'split', icon: '⚡', duration: 0.8 },
    { name: 'Reveal', type: 'reveal', icon: '👁️', duration: 1 },
    { name: 'Random Bars', type: 'randomBars', icon: '📊', duration: 1.2 },
    { name: 'Shape', type: 'shape', icon: '🔷', duration: 1 },
    { name: 'Uncover', type: 'uncover', icon: '🎭', duration: 0.8 },
    { name: 'Cover', type: 'cover', icon: '📄', duration: 0.8 },
    { name: 'Flash', type: 'flash', icon: '⚡', duration: 0.5 },
    { name: 'Dissolve', type: 'dissolve', icon: '💫', duration: 1.5 }
  ];

  const transitionSounds = [
    'None', 'Applause', 'Arrow', 'Bomb', 'Breeze', 'Camera', 'Cash Register',
    'Chime', 'Click', 'Coin', 'Drum Roll', 'Explosion', 'Hammer', 'Laser',
    'Push', 'Suction', 'Swoosh', 'Typewriter', 'Voltage', 'Whoosh', 'Wind'
  ];

  const advanceOptions = [
    { label: 'On mouse click', value: 'click' },
    { label: 'Automatically after', value: 'auto' },
    { label: 'Both', value: 'both' }
  ];

  const startSlideshow = (mode = 'full') => {
    setupSlideshow({
      mode: mode,
      startSlide: mode === 'current' ? currentSlide : 0,
      loop: false,
      showControls: true
    });
    onStartSlideshow();
  };

  return (
    <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 py-3">
      <div className="flex items-center space-x-6">
        
        {/* Start Slideshow Section */}
        <div className="flex flex-col items-center space-y-1 border-r border-gray-300 dark:border-gray-600 pr-6">
          <button
            onClick={() => startSlideshow('full')}
            className="flex flex-col items-center p-3 bg-green-600 text-white hover:bg-green-700 rounded"
          >
            <span className="text-xl">▶️</span>
            <span className="text-sm font-medium">Start Slideshow</span>
          </button>
          <div className="flex items-center space-x-1">
            <button
              onClick={() => startSlideshow('current')}
              className="text-xs px-2 py-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
            >
              From Current Slide
            </button>
            <button
              onClick={() => startSlideshow('custom')}
              className="text-xs px-2 py-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
            >
              Custom Show
            </button>
          </div>
        </div>

        {/* Setup Section */}
        <div className="flex flex-col items-center space-y-1 border-r border-gray-300 dark:border-gray-600 pr-6">
          <button
            onClick={() => setShowSetupDialog(!showSetupDialog)}
            className="flex flex-col items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
          >
            <span className="text-lg">⚙️</span>
            <span className="text-xs">Set Up Show</span>
          </button>
          <button className="flex flex-col items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded">
            <span className="text-lg">🖥️</span>
            <span className="text-xs">Presenter View</span>
          </button>
        </div>

        {/* Transitions Section */}
        <div className="flex flex-col space-y-2 border-r border-gray-300 dark:border-gray-600 pr-6">
          <div className="text-xs font-medium text-gray-600 dark:text-gray-400">Transition to This Slide</div>
          <div className="flex items-center space-x-2 overflow-x-auto">
            {transitions.slice(0, 6).map((transition, index) => (
              <button
                key={index}
                onClick={() => setSlideTransition(currentSlide, transition)}
                className="flex flex-col items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded min-w-0"
                title={transition.name}
              >
                <span className="text-lg">{transition.icon}</span>
                <span className="text-xs truncate w-12">{transition.name}</span>
              </button>
            ))}
            <button
              onClick={() => setShowTransitionDialog(!showTransitionDialog)}
              className="flex flex-col items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
            >
              <span className="text-lg">⋯</span>
              <span className="text-xs">More</span>
            </button>
          </div>
        </div>

        {/* Timing Section */}
        <div className="flex flex-col space-y-2 border-r border-gray-300 dark:border-gray-600 pr-6">
          <div className="text-xs font-medium text-gray-600 dark:text-gray-400">Timing</div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setShowTimingDialog(!showTimingDialog)}
              className="flex items-center space-x-1 px-3 py-1 border border-gray-300 dark:border-gray-600 rounded hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              <span className="text-sm">⏱️</span>
              <span className="text-xs">Advance Slide</span>
            </button>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-xs">Duration:</span>
            <input
              type="number"
              className="w-16 px-2 py-1 text-xs border border-gray-300 dark:border-gray-600 rounded"
              placeholder="00:00"
              step="0.1"
              min="0"
              onChange={(e) => setSlideTiming(currentSlide, { duration: parseFloat(e.target.value) })}
            />
            <span className="text-xs">seconds</span>
          </div>
        </div>

        {/* Record Section */}
        <div className="flex flex-col items-center space-y-1 border-r border-gray-300 dark:border-gray-600 pr-6">
          <button
            onClick={() => recordSlideshow()}
            className={`flex flex-col items-center p-2 rounded ${
              isRecording 
                ? 'bg-red-600 text-white' 
                : 'hover:bg-gray-100 dark:hover:bg-gray-700'
            }`}
          >
            <span className="text-lg">{isRecording ? '⏹️' : '🎙️'}</span>
            <span className="text-xs">{isRecording ? 'Stop Recording' : 'Record Slideshow'}</span>
          </button>
        </div>

        {/* Monitors Section */}
        <div className="flex flex-col items-center space-y-1">
          <button className="flex flex-col items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded">
            <span className="text-lg">🖥️</span>
            <span className="text-xs">Use Presenter View</span>
          </button>
          <button className="flex flex-col items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded">
            <span className="text-lg">📺</span>
            <span className="text-xs">Resolution</span>
          </button>
        </div>

      </div>

      {/* Transition Dialog */}
      {showTransitionDialog && (
        <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium">Transition Gallery</h3>
            <button
              onClick={() => setShowTransitionDialog(false)}
              className="text-xs text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>
          </div>
          <div className="grid grid-cols-6 gap-3 mb-4">
            {transitions.map((transition, index) => (
              <button
                key={index}
                onClick={() => {
                  setSlideTransition(currentSlide, transition);
                  setShowTransitionDialog(false);
                }}
                className="flex flex-col items-center p-3 hover:bg-gray-100 dark:hover:bg-gray-700 rounded border"
              >
                <span className="text-2xl mb-1">{transition.icon}</span>
                <span className="text-xs text-center">{transition.name}</span>
              </button>
            ))}
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <span className="text-xs">Sound:</span>
              <select className="text-xs px-2 py-1 border border-gray-300 dark:border-gray-600 rounded">
                {transitionSounds.map(sound => (
                  <option key={sound} value={sound}>{sound}</option>
                ))}
              </select>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-xs">Duration:</span>
              <input
                type="range"
                min="0.1"
                max="3"
                step="0.1"
                className="w-20"
              />
              <span className="text-xs">1.0s</span>
            </div>
          </div>
        </div>
      )}

      {/* Timing Dialog */}
      {showTimingDialog && (
        <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium">Advance Slide</h3>
            <button
              onClick={() => setShowTimingDialog(false)}
              className="text-xs text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>
          </div>
          <div className="space-y-3">
            {advanceOptions.map((option, index) => (
              <label key={index} className="flex items-center space-x-2">
                <input
                  type="radio"
                  name="advance"
                  value={option.value}
                  className="text-blue-600"
                />
                <span className="text-sm">{option.label}</span>
                {option.value === 'auto' && (
                  <input
                    type="number"
                    className="w-16 px-2 py-1 text-xs border border-gray-300 dark:border-gray-600 rounded ml-2"
                    placeholder="5"
                    min="1"
                  />
                )}
                {option.value === 'auto' && <span className="text-xs">seconds</span>}
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Setup Dialog */}
      {showSetupDialog && (
        <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium">Set Up Show</h3>
            <button
              onClick={() => setShowSetupDialog(false)}
              className="text-xs text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>
          </div>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <h4 className="text-xs font-medium mb-2">Show type</h4>
              <div className="space-y-2">
                <label className="flex items-center space-x-2">
                  <input type="radio" name="showType" value="speaker" defaultChecked />
                  <span className="text-sm">Presented by a speaker (full screen)</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input type="radio" name="showType" value="individual" />
                  <span className="text-sm">Browsed by an individual (window)</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input type="radio" name="showType" value="kiosk" />
                  <span className="text-sm">Browsed at a kiosk (full screen)</span>
                </label>
              </div>
            </div>
            <div>
              <h4 className="text-xs font-medium mb-2">Show options</h4>
              <div className="space-y-2">
                <label className="flex items-center space-x-2">
                  <input type="checkbox" />
                  <span className="text-sm">Loop continuously until 'Esc'</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input type="checkbox" />
                  <span className="text-sm">Show without narration</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input type="checkbox" />
                  <span className="text-sm">Show without animation</span>
                </label>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SlideshowTab;