import React, { useState } from 'react';
import { usePresentation } from '../contexts/PresentationContext';
import SmartArtEditor from './SmartArtEditor';
import WordArtEditor from './WordArtEditor';
import EquationEditor from './EquationEditor';
import HeaderFooterEditor from './HeaderFooterEditor';
import MediaPlayer from './MediaPlayer';

const InsertTab = () => {
  const { addElement, currentSlide } = usePresentation();
  const [showTableDialog, setShowTableDialog] = useState(false);
  const [showChartDialog, setShowChartDialog] = useState(false);
  const [showSmartArtEditor, setShowSmartArtEditor] = useState(false);
  const [showWordArtEditor, setShowWordArtEditor] = useState(false);
  const [showEquationEditor, setShowEquationEditor] = useState(false);
  const [showHeaderFooterEditor, setShowHeaderFooterEditor] = useState(false);
  const [showMediaPlayer, setShowMediaPlayer] = useState(false);
  const [selectedMediaElement, setSelectedMediaElement] = useState(null);

  const insertTextBox = () => {
    addElement(currentSlide, {
      type: 'textbox',
      content: 'Click to edit text',
      x: 100,
      y: 100,
      width: 200,
      height: 50
    });
  };

  const insertImage = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          addElement(currentSlide, {
            type: 'image',
            src: event.target.result,
            x: 100,
            y: 100,
            width: 300,
            height: 200
          });
        };
        reader.readAsDataURL(file);
      }
    };
    input.click();
  };

  const insertMedia = (mediaType) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = mediaType === 'video' ? 'video/*' : 'audio/*';
    input.onchange = (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          const mediaElement = {
            type: mediaType,
            src: event.target.result,
            x: 100,
            y: 100,
            width: mediaType === 'video' ? 400 : 200,
            height: mediaType === 'video' ? 300 : 50,
            autoPlay: false,
            loop: false,
            showControls: true,
            fullScreen: false
          };
          setSelectedMediaElement(mediaElement);
          setShowMediaPlayer(true);
        };
        reader.readAsDataURL(file);
      }
    };
    input.click();
  };

  const insertShape = (shapeType) => {
    addElement(currentSlide, {
      type: 'shape',
      shapeType: shapeType,
      x: 100,
      y: 100,
      width: 150,
      height: 100,
      fill: '#4F46E5',
      stroke: '#1E40AF'
    });
  };

  const insertTable = (rows, cols) => {
    addElement(currentSlide, {
      type: 'table',
      rows: rows,
      cols: cols,
      x: 100,
      y: 100,
      width: 400,
      height: 200,
      data: Array(rows).fill().map(() => Array(cols).fill(''))
    });
    setShowTableDialog(false);
  };

  const insertChart = (chartType) => {
    addElement(currentSlide, {
      type: 'chart',
      chartType: chartType,
      x: 100,
      y: 100,
      width: 400,
      height: 300,
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
        datasets: [{
          label: 'Sample Data',
          data: [12, 19, 3, 5, 2],
          backgroundColor: '#4F46E5'
        }]
      }
    });
    setShowChartDialog(false);
  };

  return (
    <>
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 py-3">
        <div className="flex items-center space-x-6 overflow-x-auto">

          {/* Tables Section */}
          <div className="flex flex-col items-center space-y-1 border-r border-gray-300 dark:border-gray-600 pr-6">
            <div className="relative">
              <button
                onClick={() => setShowTableDialog(!showTableDialog)}
                className="flex flex-col items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
              >
                <span className="text-lg">📊</span>
                <span className="text-xs">Table</span>
              </button>
              {showTableDialog && (
                <div className="absolute top-full left-0 mt-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg z-50 p-4">
                  <div className="mb-2 text-sm font-medium">Insert Table</div>
                  <div className="grid grid-cols-8 gap-1 mb-3">
                    {Array(64).fill().map((_, i) => {
                      const row = Math.floor(i / 8) + 1;
                      const col = (i % 8) + 1;
                      return (
                        <button
                          key={i}
                          onClick={() => insertTable(row, col)}
                          className="w-4 h-4 border border-gray-300 hover:bg-blue-200 dark:hover:bg-blue-800"
                          title={`${col} x ${row} Table`}
                        />
                      );
                    })}
                  </div>
                  <button
                    onClick={() => setShowTableDialog(false)}
                    className="text-xs text-gray-500 hover:text-gray-700"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          </div>

        {/* Images Section */}
        <div className="flex flex-col items-center space-y-1 border-r border-gray-300 dark:border-gray-600 pr-6">
          <button
            onClick={insertImage}
            className="flex flex-col items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
          >
            <span className="text-lg">🖼️</span>
            <span className="text-xs">Pictures</span>
          </button>
          <div className="flex items-center space-x-1">
            <button
              onClick={() => alert('Online Pictures feature coming soon')}
              className="text-xs px-2 py-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
            >
              Online Pictures
            </button>
            <button
              onClick={() => alert('Icons feature coming soon')}
              className="text-xs px-2 py-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
            >
              Icons
            </button>
          </div>
        </div>

        {/* Shapes Section */}
        <div className="flex flex-col items-center space-y-1 border-r border-gray-300 dark:border-gray-600 pr-6">
          <button className="flex flex-col items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded">
            <span className="text-lg">🔷</span>
            <span className="text-xs">Shapes</span>
          </button>
          <div className="flex items-center space-x-1">
            <button
              onClick={() => insertShape('rectangle')}
              className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
              title="Rectangle"
            >
              <span className="text-sm">⬜</span>
            </button>
            <button
              onClick={() => insertShape('circle')}
              className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
              title="Circle"
            >
              <span className="text-sm">⭕</span>
            </button>
            <button
              onClick={() => insertShape('triangle')}
              className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
              title="Triangle"
            >
              <span className="text-sm">🔺</span>
            </button>
            <button
              onClick={() => insertShape('arrow')}
              className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
              title="Arrow"
            >
              <span className="text-sm">➡️</span>
            </button>
          </div>
        </div>

        {/* Charts Section */}
        <div className="flex flex-col items-center space-y-1 border-r border-gray-300 dark:border-gray-600 pr-6">
          <div className="relative">
            <button
              onClick={() => setShowChartDialog(!showChartDialog)}
              className="flex flex-col items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
            >
              <span className="text-lg">📈</span>
              <span className="text-xs">Chart</span>
            </button>
            {showChartDialog && (
              <div className="absolute top-full left-0 mt-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg z-50 p-4 w-64">
                <div className="mb-2 text-sm font-medium">Insert Chart</div>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { type: 'bar', name: 'Column', icon: '📊' },
                    { type: 'line', name: 'Line', icon: '📈' },
                    { type: 'pie', name: 'Pie', icon: '🥧' },
                    { type: 'doughnut', name: 'Doughnut', icon: '🍩' },
                    { type: 'area', name: 'Area', icon: '📉' },
                    { type: 'scatter', name: 'Scatter', icon: '⚫' }
                  ].map(chart => (
                    <button
                      key={chart.type}
                      onClick={() => insertChart(chart.type)}
                      className="flex flex-col items-center p-3 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
                    >
                      <span className="text-lg mb-1">{chart.icon}</span>
                      <span className="text-xs">{chart.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Text Section */}
        <div className="flex flex-col items-center space-y-1 border-r border-gray-300 dark:border-gray-600 pr-6">
          <button
            onClick={insertTextBox}
            className="flex flex-col items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
          >
            <span className="text-lg">📝</span>
            <span className="text-xs">Text Box</span>
          </button>
          <div className="flex items-center space-x-1">
            <button
              onClick={() => setShowHeaderFooterEditor(true)}
              className="text-xs px-2 py-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
            >
              Header & Footer
            </button>
          </div>
        </div>

        {/* Illustrations Section */}
        <div className="flex flex-col items-center space-y-1 border-r border-gray-300 dark:border-gray-600 pr-6">
          <button
            onClick={() => setShowSmartArtEditor(true)}
            className="flex flex-col items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
          >
            <span className="text-lg">📊</span>
            <span className="text-xs">SmartArt</span>
          </button>
          <div className="flex items-center space-x-1">
            <button
              onClick={() => setShowWordArtEditor(true)}
              className="text-xs px-2 py-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
            >
              WordArt
            </button>
            <button
              onClick={() => setShowEquationEditor(true)}
              className="text-xs px-2 py-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
            >
              Equation
            </button>
          </div>
        </div>

        {/* Links Section */}
        <div className="flex flex-col items-center space-y-1 border-r border-gray-300 dark:border-gray-600 pr-6">
          <button
            onClick={() => alert('Link feature coming soon')}
            className="flex flex-col items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
          >
            <span className="text-lg">🔗</span>
            <span className="text-xs">Link</span>
          </button>
          <button
            onClick={() => alert('Action feature coming soon')}
            className="flex flex-col items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
          >
            <span className="text-lg">🎬</span>
            <span className="text-xs">Action</span>
          </button>
        </div>

        {/* Comments Section */}
        <div className="flex flex-col items-center space-y-1 border-r border-gray-300 dark:border-gray-600 pr-6">
          <button
            onClick={() => alert('Comment feature coming soon')}
            className="flex flex-col items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
          >
            <span className="text-lg">💬</span>
            <span className="text-xs">Comment</span>
          </button>
        </div>

        {/* Media Section */}
        <div className="flex flex-col items-center space-y-1">
          <button
            onClick={() => insertMedia('audio')}
            className="flex flex-col items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
          >
            <span className="text-lg">🎵</span>
            <span className="text-xs">Audio</span>
          </button>
          <button
            onClick={() => insertMedia('video')}
            className="flex flex-col items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
          >
            <span className="text-lg">🎥</span>
            <span className="text-xs">Video</span>
          </button>
        </div>

        </div>
      </div>

      {/* Modal Editors */}
      {showSmartArtEditor && (
        <SmartArtEditor onClose={() => setShowSmartArtEditor(false)} />
      )}
      {showWordArtEditor && (
        <WordArtEditor onClose={() => setShowWordArtEditor(false)} />
      )}
      {showEquationEditor && (
        <EquationEditor onClose={() => setShowEquationEditor(false)} />
      )}
      {showHeaderFooterEditor && (
        <HeaderFooterEditor onClose={() => setShowHeaderFooterEditor(false)} />
      )}
      {showMediaPlayer && selectedMediaElement && (
        <MediaPlayer
          element={selectedMediaElement}
          onUpdate={(updatedElement) => {
            addElement(currentSlide, updatedElement);
            setShowMediaPlayer(false);
            setSelectedMediaElement(null);
          }}
          onClose={() => {
            setShowMediaPlayer(false);
            setSelectedMediaElement(null);
          }}
        />
      )}
    </>
  );
};

export default InsertTab;