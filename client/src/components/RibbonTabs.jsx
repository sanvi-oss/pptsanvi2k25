import React, { useState } from 'react';
import { usePresentation } from '../contexts/PresentationContext';
import DesignTabRibbon from './DesignTabRibbon';
import AnimationTabRibbon from './AnimationTabRibbon';
import SlideshowTabRibbon from './SlideshowTabRibbon';
import InsertTab from './InsertTab';

const RibbonTabs = ({ activeTab, setActiveTab, onStartSlideshow }) => {
  const {
    addSlide,
    deleteSlide,
    duplicateSlide,
    currentSlide,
    slides,
    undo,
    redo,
    cutElement,
    copyElement,
    pasteElement,
    formatPainter,
    isFormatPainterActive,
    addElement,
    applyTheme,
    customizeTheme,
    setSlideSize,
    addAnimation,
    setSlideTransition,
    setSlideTiming,
    savePresentation,
    saveAsPresentation,
    saveCopyPresentation,
    loadPresentation,
    exportPresentation,
    insertTextBox,
    insertShape,
    insertImage,
    insertChart,
    insertTable,
    insertVideo,
    insertAudio,
    insertWordArt,
    insertEquation,
    insertSymbol,
    insertHeader_Footer,
    insertOnlinePicture,
    insertIcon,
    insert3DModel,
    insertLink,
    insertAction,
    insertDateTime,
    changeFontFamily,
    changeFontSize,
    toggleBold,
    toggleItalic,
    toggleUnderline,
    toggleStrikethrough,
    changeTextColor,
    setAlignment,
    toggleBulletList,
    toggleNumberedList,
    increaseIndent,
    decreaseIndent,
    newPresentation,
    openPresentation,
    closePresentation,
    printPresentation,
    createPDF,
    createVideo,
    sharePresentation
  } = usePresentation();

  const [showDropdowns, setShowDropdowns] = useState({});

  const toggleDropdown = (key) => {
    setShowDropdowns(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const closeAllDropdowns = () => {
    setShowDropdowns({});
  };

  // File Tab Content
  const FileTab = () => (
    <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
      <div className="flex items-center h-14 overflow-x-auto">
        
        {/* New */}
        <button 
          onClick={() => newPresentation()}
          className="flex items-center justify-center h-full px-6 hover:bg-blue-50 dark:hover:bg-gray-700 border-r border-gray-200 dark:border-gray-600 flex-shrink-0 transition-colors"
          title="Create a new presentation"
        >
          <div className="flex items-center space-x-2">
            <span className="text-base">📄</span>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-200">New</span>
          </div>
        </button>
        
        {/* Open */}
        <button
          onClick={async () => {
            const input = document.createElement('input');
            input.type = 'file';
            input.accept = '.json,.pptx';
            input.style.display = 'none';
            document.body.appendChild(input);

            input.onchange = async (e) => {
              const file = e.target.files[0];
              if (file) {
                try {
                  const reader = new FileReader();
                  reader.onload = async (event) => {
                    try {
                      const data = JSON.parse(event.target.result);
                      if (data.slides && Array.isArray(data.slides) && data.slides.length > 0) {
                        // Load the presentation data
                        localStorage.setItem('presentation', JSON.stringify(data));
                        if (data.theme) localStorage.setItem('presentation_theme', JSON.stringify(data.theme));
                        if (data.slideSize) localStorage.setItem('presentation_slideSize', JSON.stringify(data.slideSize));

                        // Reload to apply changes
                        window.location.reload();
                      } else {
                        alert('Invalid presentation file: No slides found');
                      }
                    } catch (parseError) {
                      alert('Invalid file format. Please select a valid presentation file.');
                    }
                  };
                  reader.readAsText(file);
                } catch (error) {
                  alert('Failed to read file. Please try again.');
                }
              }
              document.body.removeChild(input);
            };

            input.click();
          }}
          className="flex items-center justify-center h-full px-6 hover:bg-green-50 dark:hover:bg-gray-700 border-r border-gray-200 dark:border-gray-600 flex-shrink-0 transition-colors"
          title="Open a presentation"
        >
          <div className="flex items-center space-x-2">
            <span className="text-base">📂</span>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-200">Open</span>
          </div>
        </button>
        
        {/* Save */}
        <button
          onClick={async () => {
            try {
              const success = await savePresentation();
              if (success) {
                // Show success message
                const notification = document.createElement('div');
                notification.className = 'fixed top-4 right-4 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg z-50';
                notification.textContent = '✓ Presentation saved successfully!';
                document.body.appendChild(notification);
                setTimeout(() => document.body.removeChild(notification), 3000);
              } else {
                // Show error message
                const notification = document.createElement('div');
                notification.className = 'fixed top-4 right-4 bg-red-500 text-white px-4 py-2 rounded-lg shadow-lg z-50';
                notification.textContent = '✗ Failed to save presentation';
                document.body.appendChild(notification);
                setTimeout(() => document.body.removeChild(notification), 3000);
              }
            } catch (error) {
              console.error('Save error:', error);
              const notification = document.createElement('div');
              notification.className = 'fixed top-4 right-4 bg-red-500 text-white px-4 py-2 rounded-lg shadow-lg z-50';
              notification.textContent = '✗ Error saving presentation';
              document.body.appendChild(notification);
              setTimeout(() => document.body.removeChild(notification), 3000);
            }
          }}
          className="flex items-center justify-center h-full px-6 hover:bg-purple-50 dark:hover:bg-gray-700 border-r border-gray-200 dark:border-gray-600 flex-shrink-0 transition-colors"
          title="Save the presentation"
        >
          <div className="flex items-center space-x-2">
            <span className="text-base">💾</span>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-200">Save</span>
          </div>
        </button>
        
        {/* Save As */}
        <button
          onClick={async () => {
            try {
              const success = await saveAsPresentation();
              if (success) {
                const notification = document.createElement('div');
                notification.className = 'fixed top-4 right-4 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg z-50';
                notification.textContent = '✓ Presentation saved as new file!';
                document.body.appendChild(notification);
                setTimeout(() => document.body.removeChild(notification), 3000);
              } else {
                const notification = document.createElement('div');
                notification.className = 'fixed top-4 right-4 bg-red-500 text-white px-4 py-2 rounded-lg shadow-lg z-50';
                notification.textContent = '✗ Failed to save as new file';
                document.body.appendChild(notification);
                setTimeout(() => document.body.removeChild(notification), 3000);
              }
            } catch (error) {
              console.error('Save As error:', error);
              const notification = document.createElement('div');
              notification.className = 'fixed top-4 right-4 bg-red-500 text-white px-4 py-2 rounded-lg shadow-lg z-50';
              notification.textContent = '✗ Error saving as new file';
              document.body.appendChild(notification);
              setTimeout(() => document.body.removeChild(notification), 3000);
            }
          }}
          className="flex items-center justify-center h-full px-6 hover:bg-indigo-50 dark:hover:bg-gray-700 border-r border-gray-200 dark:border-gray-600 flex-shrink-0 transition-colors"
          title="Save as a new file"
        >
          <span className="text-sm font-medium text-gray-700 dark:text-gray-200">Save As</span>
        </button>
        
        {/* Save a Copy */}
        <button
          onClick={async () => {
            try {
              const success = await saveCopyPresentation();
              if (success) {
                const notification = document.createElement('div');
                notification.className = 'fixed top-4 right-4 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg z-50';
                notification.textContent = '✓ Copy saved successfully!';
                document.body.appendChild(notification);
                setTimeout(() => document.body.removeChild(notification), 3000);
              } else {
                const notification = document.createElement('div');
                notification.className = 'fixed top-4 right-4 bg-red-500 text-white px-4 py-2 rounded-lg shadow-lg z-50';
                notification.textContent = '✗ Failed to save copy';
                document.body.appendChild(notification);
                setTimeout(() => document.body.removeChild(notification), 3000);
              }
            } catch (error) {
              console.error('Save Copy error:', error);
              const notification = document.createElement('div');
              notification.className = 'fixed top-4 right-4 bg-red-500 text-white px-4 py-2 rounded-lg shadow-lg z-50';
              notification.textContent = '✗ Error saving copy';
              document.body.appendChild(notification);
              setTimeout(() => document.body.removeChild(notification), 3000);
            }
          }}
          className="flex items-center justify-center h-full px-6 hover:bg-teal-50 dark:hover:bg-gray-700 border-r border-gray-200 dark:border-gray-600 flex-shrink-0 transition-colors"
          title="Save a copy of the presentation"
        >
          <span className="text-sm font-medium text-gray-700 dark:text-gray-200">Save a Copy</span>
        </button>
        
        {/* Print */}
        <button
          onClick={() => {
            try {
              printPresentation('full');
              const notification = document.createElement('div');
              notification.className = 'fixed top-4 right-4 bg-blue-500 text-white px-4 py-2 rounded-lg shadow-lg z-50';
              notification.textContent = '🖨️ Print dialog opened';
              document.body.appendChild(notification);
              setTimeout(() => document.body.removeChild(notification), 3000);
            } catch (error) {
              console.error('Print error:', error);
              const notification = document.createElement('div');
              notification.className = 'fixed top-4 right-4 bg-red-500 text-white px-4 py-2 rounded-lg shadow-lg z-50';
              notification.textContent = '✗ Failed to open print dialog';
              document.body.appendChild(notification);
              setTimeout(() => document.body.removeChild(notification), 3000);
            }
          }}
          className="flex items-center justify-center h-full px-6 hover:bg-orange-50 dark:hover:bg-gray-700 border-r border-gray-200 dark:border-gray-600 flex-shrink-0 transition-colors"
          title="Print the presentation"
        >
          <div className="flex items-center space-x-2">
            <span className="text-base">🖨️</span>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-200">Print</span>
          </div>
        </button>
        
        {/* Create PDF */}
        <button 
          onClick={() => createPDF()}
          className="flex items-center justify-center h-full px-6 hover:bg-red-50 dark:hover:bg-gray-700 border-r border-gray-200 dark:border-gray-600 flex-shrink-0 transition-colors"
          title="Export as PDF"
        >
          <span className="text-sm font-medium text-gray-700 dark:text-gray-200">Export PDF</span>
        </button>
        
        {/* Share */}
        <button 
          onClick={() => sharePresentation('link')}
          className="flex items-center justify-center h-full px-6 hover:bg-emerald-50 dark:hover:bg-gray-700 border-r border-gray-200 dark:border-gray-600 flex-shrink-0 transition-colors"
          title="Share the presentation"
        >
          <div className="flex items-center space-x-2">
            <span className="text-base">🔗</span>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-200">Share</span>
          </div>
        </button>
        
        {/* Email */}
        <button 
          onClick={() => sharePresentation('email')}
          className="flex items-center justify-center h-full px-6 hover:bg-cyan-50 dark:hover:bg-gray-700 border-r border-gray-200 dark:border-gray-600 flex-shrink-0 transition-colors"
          title="Email the presentation"
        >
          <span className="text-sm font-medium text-gray-700 dark:text-gray-200">Email</span>
        </button>
        
        {/* Export */}
        <button
          onClick={() => {
            try {
              exportPresentation('json');
              const notification = document.createElement('div');
              notification.className = 'fixed top-4 right-4 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg z-50';
              notification.textContent = '✓ Presentation exported successfully!';
              document.body.appendChild(notification);
              setTimeout(() => document.body.removeChild(notification), 3000);
            } catch (error) {
              console.error('Export error:', error);
              const notification = document.createElement('div');
              notification.className = 'fixed top-4 right-4 bg-red-500 text-white px-4 py-2 rounded-lg shadow-lg z-50';
              notification.textContent = '✗ Failed to export presentation';
              document.body.appendChild(notification);
              setTimeout(() => document.body.removeChild(notification), 3000);
            }
          }}
          className="flex items-center justify-center h-full px-6 hover:bg-violet-50 dark:hover:bg-gray-700 border-r border-gray-200 dark:border-gray-600 flex-shrink-0 transition-colors"
          title="Export the presentation"
        >
          <div className="flex items-center space-x-2">
            <span className="text-base">📤</span>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-200">Export</span>
          </div>
        </button>
        
        {/* Close */}
        <button
          onClick={() => {
            if (window.confirm('Are you sure you want to close this presentation? Make sure to save your work first.')) {
              closePresentation();
            }
          }}
          className="flex items-center justify-center h-full px-6 hover:bg-gray-100 dark:hover:bg-gray-700 flex-shrink-0 transition-colors"
          title="Close the presentation"
        >
          <span className="text-sm font-medium text-gray-700 dark:text-gray-200">Close</span>
        </button>
      </div>
    </div>
  );

  // Home Tab Content
  const HomeTab = () => (
    <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 py-3">
      <div className="flex items-stretch space-x-4 overflow-x-auto">
        <div className="flex items-stretch space-x-4 min-w-max">
        
        {/* Clipboard Group */}
        <div className="flex flex-col border-r border-gray-200 dark:border-gray-600 pr-4">
          <div className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-2 text-center">Clipboard</div>
          <div className="flex items-center space-x-1">
            <div className="flex flex-col items-center">
              <button
                onClick={pasteElement}
                className="flex flex-col items-center p-2 hover:bg-blue-50 dark:hover:bg-gray-700 rounded transition-colors"
              >
                <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded flex items-center justify-center mb-1">
                  <span className="text-blue-600 dark:text-blue-400">📋</span>
                </div>
                <span className="text-xs font-medium text-gray-700 dark:text-gray-200">Paste</span>
              </button>
            </div>
            <div className="flex flex-col space-y-1">
              <button
                onClick={cutElement}
                className="flex items-center space-x-1 px-2 py-1 hover:bg-red-50 dark:hover:bg-gray-700 rounded text-xs font-medium transition-colors"
              >
                <span>✂️</span>
                <span className="text-gray-700 dark:text-gray-200">Cut</span>
              </button>
              <button
                onClick={copyElement}
                className="flex items-center space-x-1 px-2 py-1 hover:bg-green-50 dark:hover:bg-gray-700 rounded text-xs font-medium transition-colors"
              >
                <span>📄</span>
                <span className="text-gray-700 dark:text-gray-200">Copy</span>
              </button>
              <button
                onClick={formatPainter}
                className={`flex items-center space-x-1 px-2 py-1 rounded text-xs font-medium transition-colors ${
                  isFormatPainterActive 
                    ? 'bg-yellow-200 dark:bg-yellow-800 text-yellow-800 dark:text-yellow-200' 
                    : 'hover:bg-yellow-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200'
                }`}
              >
                <span>🖌️</span>
                <span>Format Painter</span>
              </button>
            </div>
          </div>
        </div>

        {/* Slides Group */}
        <div className="flex flex-col border-r border-gray-300 dark:border-gray-600 pr-4 mr-4">
          <div className="text-xs text-gray-600 dark:text-gray-400 mb-1 text-center">Slides</div>
          <div className="flex items-center space-x-2">
            <div className="relative">
              <button
                onClick={() => toggleDropdown('newSlide')}
                className="flex flex-col items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
              >
                <div className="w-8 h-8 bg-green-100 dark:bg-green-900 rounded flex items-center justify-center mb-1">
                  <span className="text-green-600 dark:text-green-400">📄</span>
                </div>
                <div className="flex items-center space-x-1">
                  <span className="text-xs">New Slide</span>
                  <span className="text-xs">▼</span>
                </div>
              </button>
              {showDropdowns.newSlide && (
                <div className="absolute top-full left-0 mt-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg z-50 w-64">
                  <div className="p-3">
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { name: 'Title Slide', icon: '📄' },
                        { name: 'Title and Content', icon: '📝' },
                        { name: 'Section Header', icon: '📋' },
                        { name: 'Two Content', icon: '📊' },
                        { name: 'Comparison', icon: '⚖️' },
                        { name: 'Title Only', icon: '📌' },
                        { name: 'Blank', icon: '⬜' },
                        { name: 'Content with Caption', icon: '🖼️' }
                      ].map((layout, index) => (
                        <button
                          key={index}
                          onClick={() => {
                            addSlide(layout.name);
                            closeAllDropdowns();
                          }}
                          className="flex flex-col items-center p-3 hover:bg-gray-100 dark:hover:bg-gray-700 rounded border"
                        >
                          <span className="text-2xl mb-1">{layout.icon}</span>
                          <span className="text-xs text-center">{layout.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
            <div className="flex flex-col space-y-1">
              <button className="text-xs px-2 py-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded">Layout</button>
              <button className="text-xs px-2 py-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded">Reset</button>
              <button 
                onClick={() => deleteSlide(currentSlide)}
                className="text-xs px-2 py-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded text-red-600"
              >
                Delete
              </button>
            </div>
          </div>
        </div>

        {/* Font Group */}
        <div className="flex flex-col border-r border-gray-300 dark:border-gray-600 pr-4 mr-4">
          <div className="text-xs text-gray-600 dark:text-gray-400 mb-1 text-center">Font</div>
          <div className="flex items-center space-x-2">
            <div className="flex flex-col space-y-1">
              <div className="flex items-center space-x-1">
                <select
                  className="text-sm px-2 py-1 border border-gray-300 dark:border-gray-600 rounded w-24"
                  onChange={(e) => changeFontFamily(e.target.value)}
                >
                  <option>Calibri</option>
                  <option>Arial</option>
                  <option>Times New Roman</option>
                  <option>Helvetica</option>
                  <option>Georgia</option>
                </select>
                <input
                  type="number"
                  className="w-12 px-1 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded"
                  defaultValue="18"
                  min="8"
                  max="72"
                  onChange={(e) => changeFontSize(parseInt(e.target.value))}
                />
              </div>
              <div className="flex items-center space-x-1">
                <button
                  onClick={toggleBold}
                  className="px-2 py-1 hover:bg-blue-100 dark:hover:bg-blue-800 rounded font-bold text-sm transition-colors"
                >
                  B
                </button>
                <button
                  onClick={toggleItalic}
                  className="px-2 py-1 hover:bg-blue-100 dark:hover:bg-blue-800 rounded italic text-sm transition-colors"
                >
                  I
                </button>
                <button
                  onClick={toggleUnderline}
                  className="px-2 py-1 hover:bg-blue-100 dark:hover:bg-blue-800 rounded underline text-sm transition-colors"
                >
                  U
                </button>
                <button
                  onClick={toggleStrikethrough}
                  className="px-2 py-1 hover:bg-blue-100 dark:hover:bg-blue-800 rounded line-through text-sm transition-colors"
                >
                  S
                </button>
                <input
                  type="color"
                  onChange={(e) => changeTextColor(e.target.value)}
                  className="w-6 h-6 rounded border cursor-pointer"
                  title="Text Color"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Paragraph Group */}
        <div className="flex flex-col border-r border-gray-300 dark:border-gray-600 pr-4 mr-4">
          <div className="text-xs text-gray-600 dark:text-gray-400 mb-1 text-center">Paragraph</div>
          <div className="flex items-center space-x-2">
            <div className="flex flex-col space-y-1">
              <div className="flex items-center space-x-1">
                <button
                  onClick={toggleBulletList}
                  className="px-2 py-1 hover:bg-blue-100 dark:hover:bg-blue-800 rounded text-sm transition-colors"
                  title="Bullet List"
                >
                  •
                </button>
                <button
                  onClick={toggleNumberedList}
                  className="px-2 py-1 hover:bg-blue-100 dark:hover:bg-blue-800 rounded text-sm transition-colors"
                  title="Numbered List"
                >
                  1.
                </button>
                <button
                  onClick={decreaseIndent}
                  className="px-2 py-1 hover:bg-blue-100 dark:hover:bg-blue-800 rounded text-sm transition-colors"
                  title="Decrease Indent"
                >
                  ⬅
                </button>
                <button
                  onClick={increaseIndent}
                  className="px-2 py-1 hover:bg-blue-100 dark:hover:bg-blue-800 rounded text-sm transition-colors"
                  title="Increase Indent"
                >
                  ➡
                </button>
              </div>
              <div className="flex items-center space-x-1">
                <button
                  onClick={() => setAlignment('left')}
                  className="px-2 py-1 hover:bg-blue-100 dark:hover:bg-blue-800 rounded text-sm transition-colors"
                  title="Align Left"
                >
                  ⬅
                </button>
                <button
                  onClick={() => setAlignment('center')}
                  className="px-2 py-1 hover:bg-blue-100 dark:hover:bg-blue-800 rounded text-sm transition-colors"
                  title="Center"
                >
                  ⬌
                </button>
                <button
                  onClick={() => setAlignment('right')}
                  className="px-2 py-1 hover:bg-blue-100 dark:hover:bg-blue-800 rounded text-sm transition-colors"
                  title="Align Right"
                >
                  ➡
                </button>
                <button
                  onClick={() => setAlignment('justify')}
                  className="px-2 py-1 hover:bg-blue-100 dark:hover:bg-blue-800 rounded text-sm transition-colors"
                  title="Justify"
                >
                  ⬍
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Drawing Group */}
        <div className="flex flex-col border-r border-gray-300 dark:border-gray-600 pr-4 mr-4">
          <div className="text-xs text-gray-600 dark:text-gray-400 mb-1 text-center">Drawing</div>
          <button className="flex flex-col items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded">
            <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900 rounded flex items-center justify-center mb-1">
              <span className="text-purple-600 dark:text-purple-400">🖊️</span>
            </div>
            <span className="text-xs">Draw</span>
          </button>
        </div>

        {/* Editing Group */}
        <div className="flex flex-col">
          <div className="text-xs text-gray-600 dark:text-gray-400 mb-1 text-center">Editing</div>
          <div className="flex items-center space-x-2">
            <button className="flex flex-col items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded">
              <span className="text-lg">🔍</span>
              <span className="text-xs">Find</span>
            </button>
            <button className="flex flex-col items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded">
              <span className="text-lg">🔄</span>
              <span className="text-xs">Replace</span>
            </button>
            <button className="flex flex-col items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded">
              <span className="text-lg">📝</span>
              <span className="text-xs">Select</span>
            </button>
          </div>
        </div>

        </div>
      </div>
    </div>
  );



  const renderTabContent = () => {
    switch (activeTab) {
      case 'file':
        return <FileTab />;
      case 'home':
        return <HomeTab />;
      case 'insert':
        return <InsertTab />;
      case 'design':
        return <DesignTabRibbon />;
      case 'animations':
        return <AnimationTabRibbon />;
      case 'slideshow':
        return <SlideshowTabRibbon onStartSlideshow={onStartSlideshow} />;
      default:
        return <HomeTab />;
    }
  };

  return (
    <div onClick={closeAllDropdowns}>
      {renderTabContent()}
    </div>
  );
};

export default RibbonTabs;