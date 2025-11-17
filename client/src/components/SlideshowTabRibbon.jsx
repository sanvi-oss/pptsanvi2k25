import React, { useState } from 'react';
import { usePresentation } from '../contexts/PresentationContext';

const SlideshowTabRibbon = ({ onStartSlideshow }) => {
  const {
    slides,
    currentSlide,
    setSlideTransition,
    setSlideTiming,
    recordSlideshow,
    setupSlideshow,
    isRecording,
    updateSlide
  } = usePresentation();

  const [showTransitionDialog, setShowTransitionDialog] = useState(false);
  const [showSetupDialog, setShowSetupDialog] = useState(false);
  const [showDisplaySettings, setShowDisplaySettings] = useState(false);
  const [showRehearseDialog, setShowRehearseDialog] = useState(false);
  const [rehearseStartTime, setRehearseStartTime] = useState(null);
  const [rehearseTimings, setRehearseTimings] = useState({});

  const transitions = [
    { name: 'None', type: 'none', icon: '⬜', duration: 0 },
    { name: 'Fade', type: 'fade', icon: '🌅', duration: 1 },
    { name: 'Push', type: 'push', icon: '➡️', duration: 0.8 },
    { name: 'Wipe', type: 'wipe', icon: '🧽', duration: 1 },
    { name: 'Split', type: 'split', icon: '⚡', duration: 0.8 },
    { name: 'Reveal', type: 'reveal', icon: '👁️', duration: 1 }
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

  const hideSlide = () => {
    updateSlide(currentSlide, { hidden: true });
  };

  const showSlide = () => {
    updateSlide(currentSlide, { hidden: false });
  };

  const startRehearseTimings = () => {
    setRehearseStartTime(Date.now());
    setShowRehearseDialog(true);
    setRehearseTimings({});
  };

  const recordTiming = (slideIndex) => {
    if (rehearseStartTime) {
      const duration = (Date.now() - rehearseStartTime) / 1000;
      setRehearseTimings(prev => ({
        ...prev,
        [slideIndex]: duration
      }));
      setSlideTiming(slideIndex, { duration });
      setRehearseStartTime(Date.now());
    }
  };

  const endRehearseTimings = () => {
    setShowRehearseDialog(false);
    setRehearseStartTime(null);
    alert('Rehearsal timings recorded successfully!');
  };

  return (
    <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 py-2">
      <div className="flex items-stretch space-x-1">
        
        {/* Start Slideshow Group */}
        <div className="flex flex-col border-r border-gray-300 dark:border-gray-600 pr-4 mr-4">
          <div className="text-xs text-gray-600 dark:text-gray-400 mb-1 text-center">Start Slideshow</div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => startSlideshow('full')}
              className="flex flex-col items-center p-2 bg-green-600 text-white hover:bg-green-700 rounded"
            >
              <div className="w-8 h-8 rounded flex items-center justify-center mb-1">
                <span className="text-xl">▶️</span>
              </div>
              <span className="text-xs font-medium">From Start</span>
            </button>
            <div className="flex flex-col space-y-1">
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
                Custom Slideshow
              </button>
              <button className="text-xs px-2 py-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded">
                Present Online
              </button>
            </div>
          </div>
        </div>

        {/* Set Up Group */}
        <div className="flex flex-col border-r border-gray-300 dark:border-gray-600 pr-4 mr-4">
          <div className="text-xs text-gray-600 dark:text-gray-400 mb-1 text-center">Set Up</div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setShowSetupDialog(!showSetupDialog)}
              className="flex flex-col items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
            >
              <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded flex items-center justify-center mb-1">
                <span className="text-blue-600 dark:text-blue-400">⚙️</span>
              </div>
              <span className="text-xs">Set Up Slideshow</span>
            </button>
            <div className="flex flex-col space-y-1">
              <button
                onClick={hideSlide}
                className="text-xs px-2 py-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
              >
                Hide Slide
              </button>
              <button
                onClick={() => recordSlideshow()}
                className={`text-xs px-2 py-1 rounded ${
                  isRecording
                    ? 'bg-red-600 text-white'
                    : 'hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                {isRecording ? 'Stop Recording' : 'Record Slideshow'}
              </button>
              <button
                onClick={startRehearseTimings}
                className="text-xs px-2 py-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
              >
                Rehearse Timings
              </button>
            </div>
          </div>
        </div>

        {/* Monitors Group */}
        <div className="flex flex-col border-r border-gray-300 dark:border-gray-600 pr-4 mr-4">
          <div className="text-xs text-gray-600 dark:text-gray-400 mb-1 text-center">Monitors</div>
          <div className="flex items-center space-x-2">
            <button className="flex flex-col items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded">
              <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900 rounded flex items-center justify-center mb-1">
                <span className="text-purple-600 dark:text-purple-400">🖥️</span>
              </div>
              <span className="text-xs">Use Presenter View</span>
            </button>
            <div className="flex flex-col space-y-1">
              <button
                onClick={() => setShowDisplaySettings(!showDisplaySettings)}
                className="text-xs px-2 py-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
              >
                Display Settings
              </button>
              <button className="text-xs px-2 py-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded">
                Resolution
              </button>
              <button className="text-xs px-2 py-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded">
                Show Media Controls
              </button>
            </div>
          </div>
        </div>

        {/* Transition to This Slide Group */}
        <div className="flex flex-col border-r border-gray-300 dark:border-gray-600 pr-4 mr-4">
          <div className="text-xs text-gray-600 dark:text-gray-400 mb-1 text-center">Transition to This Slide</div>
          <div className="flex items-center space-x-1">
            {transitions.slice(0, 4).map((transition, index) => (
              <button
                key={index}
                onClick={() => setSlideTransition(currentSlide, transition)}
                className="flex flex-col items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
                title={transition.name}
              >
                <div className="w-8 h-8 bg-orange-100 dark:bg-orange-900 rounded flex items-center justify-center mb-1">
                  <span className="text-orange-600 dark:text-orange-400">{transition.icon}</span>
                </div>
                <span className="text-xs truncate w-12">{transition.name}</span>
              </button>
            ))}
            <button
              onClick={() => setShowTransitionDialog(!showTransitionDialog)}
              className="flex flex-col items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
            >
              <div className="w-8 h-8 bg-orange-100 dark:bg-orange-900 rounded flex items-center justify-center mb-1">
                <span className="text-orange-600 dark:text-orange-400">⋯</span>
              </div>
              <span className="text-xs">More</span>
            </button>
          </div>
        </div>

        {/* Timing Group */}
        <div className="flex flex-col">
          <div className="text-xs text-gray-600 dark:text-gray-400 mb-1 text-center">Timing</div>
          <div className="flex items-center space-x-2">
            <button className="flex flex-col items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded">
              <div className="w-8 h-8 bg-teal-100 dark:bg-teal-900 rounded flex items-center justify-center mb-1">
                <span className="text-teal-600 dark:text-teal-400">🔊</span>
              </div>
              <span className="text-xs">Sound</span>
            </button>
            <div className="flex flex-col space-y-1">
              <div className="flex items-center space-x-1">
                <span className="text-xs">Duration:</span>
                <input
                  type="number"
                  className="w-16 px-2 py-1 text-xs border border-gray-300 dark:border-gray-600 rounded"
                  placeholder="00:00"
                  step="0.1"
                  min="0"
                  onChange={(e) => setSlideTiming(currentSlide, { duration: parseFloat(e.target.value) })}
                />
              </div>
              <label className="flex items-center space-x-1">
                <input type="checkbox" className="text-xs" />
                <span className="text-xs">On Mouse Click</span>
              </label>
              <label className="flex items-center space-x-1">
                <input type="checkbox" className="text-xs" />
                <span className="text-xs">After</span>
                <input
                  type="number"
                  className="w-12 px-1 py-1 text-xs border border-gray-300 dark:border-gray-600 rounded"
                  placeholder="5"
                  min="1"
                />
                <span className="text-xs">sec</span>
              </label>
            </div>
          </div>
        </div>

      </div>

      {/* Transition Gallery Dialog */}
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
          <div className="grid grid-cols-6 gap-3">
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

      {/* Display Settings Dialog */}
      {showDisplaySettings && (
        <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium">Display Settings</h3>
            <button
              onClick={() => setShowDisplaySettings(false)}
              className="text-xs text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>
          </div>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <h4 className="text-xs font-medium mb-2">Monitor Settings</h4>
              <div className="space-y-2">
                <label className="flex items-center space-x-2">
                  <input type="radio" name="monitor" defaultChecked />
                  <span className="text-sm">Primary monitor</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input type="radio" name="monitor" />
                  <span className="text-sm">Secondary monitor</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input type="radio" name="monitor" />
                  <span className="text-sm">Extended display</span>
                </label>
              </div>
            </div>
            <div>
              <h4 className="text-xs font-medium mb-2">Resolution</h4>
              <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded text-sm">
                <option>1920 x 1080 (Full HD)</option>
                <option>1366 x 768 (HD)</option>
                <option>1280 x 720 (HD)</option>
                <option>1024 x 768</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {/* Rehearse Timings Dialog */}
      {showRehearseDialog && (
        <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium">Rehearse Timings</h3>
            <button
              onClick={endRehearseTimings}
              className="text-xs text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>
          </div>
          <div className="space-y-4">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Practice your presentation and record timings for each slide. Click "Next" when ready to advance.
            </p>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => recordTiming(currentSlide)}
                className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
              >
                Record Timing
              </button>
              <span className="text-sm text-gray-500">
                Current slide: {currentSlide + 1} | Recorded timings: {Object.keys(rehearseTimings).length}
              </span>
            </div>
            <div className="max-h-32 overflow-y-auto">
              <h4 className="text-xs font-medium mb-2">Recorded Timings:</h4>
              {Object.entries(rehearseTimings).map(([slideIndex, timing]) => (
                <div key={slideIndex} className="text-xs text-gray-600 dark:text-gray-400">
                  Slide {parseInt(slideIndex) + 1}: {timing.toFixed(1)}s
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default SlideshowTabRibbon;