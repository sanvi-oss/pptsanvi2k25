import React, { useState, useRef, useEffect } from 'react';

const MediaPlayer = ({ element, onUpdate, onClose }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [trimStart, setTrimStart] = useState(0);
  const [trimEnd, setTrimEnd] = useState(100);
  const mediaRef = useRef(null);

  useEffect(() => {
    const media = mediaRef.current;
    if (media) {
      const updateTime = () => setCurrentTime(media.currentTime);
      const updateDuration = () => setDuration(media.duration);

      media.addEventListener('timeupdate', updateTime);
      media.addEventListener('loadedmetadata', updateDuration);
      media.addEventListener('ended', () => setIsPlaying(false));

      return () => {
        media.removeEventListener('timeupdate', updateTime);
        media.removeEventListener('loadedmetadata', updateDuration);
        media.removeEventListener('ended', () => setIsPlaying(false));
      };
    }
  }, []);

  const togglePlay = () => {
    const media = mediaRef.current;
    if (media) {
      if (isPlaying) {
        media.pause();
      } else {
        media.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleSeek = (e) => {
    const media = mediaRef.current;
    if (media) {
      const newTime = (e.target.value / 100) * duration;
      media.currentTime = newTime;
      setCurrentTime(newTime);
    }
  };

  const handleVolumeChange = (e) => {
    const newVolume = e.target.value / 100;
    setVolume(newVolume);
    if (mediaRef.current) {
      mediaRef.current.volume = newVolume;
    }
    setIsMuted(newVolume === 0);
  };

  const toggleMute = () => {
    const media = mediaRef.current;
    if (media) {
      media.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const applyTrim = () => {
    const startTime = (trimStart / 100) * duration;
    const endTime = (trimEnd / 100) * duration;

    onUpdate({
      ...element,
      trimStart: startTime,
      trimEnd: endTime,
      duration: endTime - startTime
    });
  };

  const insertMedia = () => {
    onUpdate(element);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-2xl w-full mx-4">
        <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            {element.type === 'audio' ? 'Audio Player' : 'Video Player'}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
          >
            ✕
          </button>
        </div>

        <div className="p-6">
          {/* Media Element */}
          <div className="mb-6 bg-black rounded-lg overflow-hidden">
            {element.type === 'video' ? (
              <video
                ref={mediaRef}
                src={element.src}
                className="w-full h-64 object-contain"
                controls={false}
              />
            ) : (
              <div className="h-32 flex items-center justify-center">
                <div className="text-center text-white">
                  <div className="text-6xl mb-2">🎵</div>
                  <div className="text-sm">Audio File</div>
                  <audio ref={mediaRef} src={element.src} />
                </div>
              </div>
            )}
          </div>

          {/* Playback Controls */}
          <div className="mb-6">
            <div className="flex items-center space-x-4 mb-4">
              <button
                onClick={togglePlay}
                className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center hover:bg-blue-700"
              >
                {isPlaying ? '⏸️' : '▶️'}
              </button>

              <div className="flex-1">
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={(currentTime / duration) * 100 || 0}
                  onChange={handleSeek}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
                />
              </div>

              <div className="text-sm text-gray-600 dark:text-gray-400 min-w-[80px]">
                {formatTime(currentTime)} / {formatTime(duration)}
              </div>
            </div>

            {/* Volume Control */}
            <div className="flex items-center space-x-2">
              <button
                onClick={toggleMute}
                className="text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200"
              >
                {isMuted ? '🔇' : '🔊'}
              </button>
              <input
                type="range"
                min="0"
                max="100"
                value={volume * 100}
                onChange={handleVolumeChange}
                className="w-24 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
              />
            </div>
          </div>

          {/* Trimming Controls */}
          <div className="mb-6">
            <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Trim Media</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">
                  Start Time: {formatTime((trimStart / 100) * duration)}
                </label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={trimStart}
                  onChange={(e) => setTrimStart(Number(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">
                  End Time: {formatTime((trimEnd / 100) * duration)}
                </label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={trimEnd}
                  onChange={(e) => setTrimEnd(Number(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
                />
              </div>
              <button
                onClick={applyTrim}
                className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 text-sm"
              >
                Apply Trim
              </button>
            </div>
          </div>

          {/* Media Properties */}
          <div className="mb-6">
            <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Properties</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">
                  Start Automatically
                </label>
                <input
                  type="checkbox"
                  checked={element.autoPlay || false}
                  onChange={(e) => onUpdate({...element, autoPlay: e.target.checked})}
                  className="w-4 h-4"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">
                  Loop
                </label>
                <input
                  type="checkbox"
                  checked={element.loop || false}
                  onChange={(e) => onUpdate({...element, loop: e.target.checked})}
                  className="w-4 h-4"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">
                  Show Controls
                </label>
                <input
                  type="checkbox"
                  checked={element.showControls !== false}
                  onChange={(e) => onUpdate({...element, showControls: e.target.checked})}
                  className="w-4 h-4"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">
                  Full Screen
                </label>
                <input
                  type="checkbox"
                  checked={element.fullScreen || false}
                  onChange={(e) => onUpdate({...element, fullScreen: e.target.checked})}
                  className="w-4 h-4"
                />
              </div>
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
            onClick={insertMedia}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Insert Media
          </button>
        </div>
      </div>
    </div>
  );
};

export default MediaPlayer;
