import React, { useState } from 'react';
import { usePresentation } from '../contexts/PresentationContext';

const HomeTab = () => {
  const {
    addSlide,
    deleteSlide,
    duplicateSlide,
    currentSlide,
    undo,
    redo,
    cutElement,
    copyElement,
    pasteElement,
    formatPainter,
    isFormatPainterActive,
    changeFontFamily,
    changeFontSize,
    toggleBold,
    toggleItalic,
    toggleUnderline,
    changeTextColor,
    setAlignment,
    toggleBulletList,
    toggleNumberedList,
    increaseIndent,
    decreaseIndent,
    selectedFont,
    fontSize,
    slides,
    updateSlide
  } = usePresentation();

  const [showLayoutDropdown, setShowLayoutDropdown] = useState(false);
  const [showFontDropdown, setShowFontDropdown] = useState(false);
  const [showFindDialog, setShowFindDialog] = useState(false);
  const [showReplaceDialog, setShowReplaceDialog] = useState(false);
  const [findText, setFindText] = useState('');
  const [replaceText, setReplaceText] = useState('');
  const [showSelectDialog, setShowSelectDialog] = useState(false);

  const layouts = [
    { name: 'Title Slide', icon: '📄' },
    { name: 'Title and Content', icon: '📝' },
    { name: 'Section Header', icon: '📋' },
    { name: 'Two Content', icon: '📊' },
    { name: 'Comparison', icon: '⚖️' },
    { name: 'Title Only', icon: '📌' },
    { name: 'Blank', icon: '⬜' },
    { name: 'Content with Caption', icon: '🖼️' },
    { name: 'Picture with Caption', icon: '🖼️' }
  ];

  const fonts = [
    'Calibri', 'Arial', 'Times New Roman', 'Helvetica', 'Georgia',
    'Verdana', 'Tahoma', 'Comic Sans MS', 'Impact', 'Trebuchet MS'
  ];

  const findTextInSlides = () => {
    if (!findText.trim()) return;

    let found = false;
    for (let i = 0; i < slides.length; i++) {
      const slide = slides[i];
      if (slide.title.toLowerCase().includes(findText.toLowerCase()) ||
          slide.content.toLowerCase().includes(findText.toLowerCase())) {
        // In a real implementation, you'd highlight the found text
        alert(`Found "${findText}" in slide ${i + 1}`);
        found = true;
        break;
      }
    }
    if (!found) {
      alert(`"${findText}" not found in presentation`);
    }
  };

  const replaceTextInSlides = () => {
    if (!findText.trim()) return;

    let replaced = false;
    const newSlides = slides.map(slide => {
      let newTitle = slide.title;
      let newContent = slide.content;

      if (findText.toLowerCase() !== replaceText.toLowerCase()) {
        newTitle = newTitle.replace(new RegExp(findText, 'gi'), replaceText);
        newContent = newContent.replace(new RegExp(findText, 'gi'), replaceText);
        if (newTitle !== slide.title || newContent !== slide.content) {
          replaced = true;
        }
      }

      return { ...slide, title: newTitle, content: newContent };
    });

    if (replaced) {
      // In a real implementation, you'd update the slides in context
      alert(`Replaced "${findText}" with "${replaceText}"`);
    } else {
      alert(`"${findText}" not found in presentation`);
    }
  };

  const selectAll = () => {
    // In a real implementation, this would select all elements on current slide
    alert('Select All function - would select all elements on current slide');
  };

  const selectObjects = () => {
    alert('Select Objects function - would allow selection of specific object types');
  };

  const selectText = () => {
    alert('Select Text function - would select all text elements');
  };

  return (
    <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 py-3">
      <div className="flex items-center space-x-6">
        
        {/* Clipboard Section */}
        <div className="flex flex-col items-center space-y-1 border-r border-gray-300 dark:border-gray-600 pr-6">
          <div className="flex items-center space-x-1">
            <button
              onClick={pasteElement}
              className="flex flex-col items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
              title="Paste (Ctrl+V)"
            >
              <span className="text-lg">📋</span>
              <span className="text-xs">Paste</span>
            </button>
          </div>
          <div className="flex items-center space-x-1">
            <button
              onClick={undo}
              className="flex flex-col items-center p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
              title="Undo (Ctrl+Z)"
            >
              <span className="text-sm">↶</span>
              <span className="text-xs">Undo</span>
            </button>
            <button
              onClick={redo}
              className="flex flex-col items-center p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
              title="Redo (Ctrl+Y)"
            >
              <span className="text-sm">↷</span>
              <span className="text-xs">Redo</span>
            </button>
          </div>
          <div className="flex items-center space-x-1">
            <button
              onClick={cutElement}
              className="flex flex-col items-center p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
              title="Cut (Ctrl+X)"
            >
              <span className="text-sm">✂️</span>
              <span className="text-xs">Cut</span>
            </button>
            <button
              onClick={copyElement}
              className="flex flex-col items-center p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
              title="Copy (Ctrl+C)"
            >
              <span className="text-sm">📄</span>
              <span className="text-xs">Copy</span>
            </button>
            <button
              onClick={formatPainter}
              className={`flex flex-col items-center p-1 rounded ${
                isFormatPainterActive
                  ? 'bg-blue-200 dark:bg-blue-800'
                  : 'hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
              title="Format Painter"
            >
              <span className="text-sm">🖌️</span>
              <span className="text-xs">Format</span>
            </button>
          </div>
        </div>

        {/* Slides Section */}
        <div className="flex flex-col items-center space-y-1 border-r border-gray-300 dark:border-gray-600 pr-6">
          <div className="relative">
            <button
              onClick={() => setShowLayoutDropdown(!showLayoutDropdown)}
              className="flex items-center space-x-1 px-3 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              <span>📄</span>
              <span>New Slide</span>
              <span>▼</span>
            </button>
            {showLayoutDropdown && (
              <div className="absolute top-full left-0 mt-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg z-50 w-64">
                <div className="p-2">
                  <div className="grid grid-cols-2 gap-2">
                    {layouts.map((layout, index) => (
                      <button
                        key={index}
                        onClick={() => {
                          addSlide(layout.name);
                          setShowLayoutDropdown(false);
                        }}
                        className="flex flex-col items-center p-3 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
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
          <div className="flex items-center space-x-1">
            <button
              onClick={() => addSlide()}
              className="text-xs px-2 py-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
            >
              New Slide
            </button>
            <button
              onClick={() => duplicateSlide(currentSlide)}
              className="text-xs px-2 py-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
            >
              Duplicate
            </button>
            <button
              onClick={() => deleteSlide(currentSlide)}
              className="text-xs px-2 py-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded text-red-600"
            >
              Delete
            </button>
          </div>
        </div>

        {/* Font Section */}
        <div className="flex flex-col space-y-2 border-r border-gray-300 dark:border-gray-600 pr-6">
          <div className="flex items-center space-x-2">
            <div className="relative">
              <button
                onClick={() => setShowFontDropdown(!showFontDropdown)}
                className="flex items-center space-x-1 px-3 py-1 border border-gray-300 dark:border-gray-600 rounded"
              >
                <span className="text-sm">{selectedFont}</span>
                <span className="text-xs">▼</span>
              </button>
              {showFontDropdown && (
                <div className="absolute top-full left-0 mt-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded shadow-lg z-50 max-h-48 overflow-y-auto">
                  {fonts.map(font => (
                    <button
                      key={font}
                      onClick={() => {
                        setSelectedFont(font);
                        changeFontFamily(font);
                        setShowFontDropdown(false);
                      }}
                      className="block w-full text-left px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 text-sm"
                      style={{ fontFamily: font }}
                    >
                      {font}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <input
              type="number"
              value={fontSize}
              onChange={(e) => changeFontSize(parseInt(e.target.value))}
              className="w-12 px-2 py-1 border border-gray-300 dark:border-gray-600 rounded text-sm"
              min="8"
              max="72"
            />
          </div>
          <div className="flex items-center space-x-1">
            <button
              onClick={toggleBold}
              className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
              title="Bold"
            >
              <span className="font-bold text-sm">B</span>
            </button>
            <button
              onClick={toggleItalic}
              className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
              title="Italic"
            >
              <span className="italic text-sm">I</span>
            </button>
            <button
              onClick={toggleUnderline}
              className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
              title="Underline"
            >
              <span className="underline text-sm">U</span>
            </button>
            <button
              onClick={() => changeTextColor('#000000')}
              className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
              title="Text Color"
            >
              <span className="text-sm">🎨</span>
            </button>
          </div>
        </div>

        {/* Paragraph Section */}
        <div className="flex flex-col space-y-2 border-r border-gray-300 dark:border-gray-600 pr-6">
          <div className="flex items-center space-x-1">
            <button
              onClick={toggleBulletList}
              className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
              title="Bullets"
            >
              <span className="text-sm">•</span>
            </button>
            <button
              onClick={toggleNumberedList}
              className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
              title="Numbering"
            >
              <span className="text-sm">1.</span>
            </button>
            <button
              onClick={decreaseIndent}
              className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
              title="Decrease Indent"
            >
              <span className="text-sm">⬅</span>
            </button>
            <button
              onClick={increaseIndent}
              className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
              title="Increase Indent"
            >
              <span className="text-sm">➡</span>
            </button>
          </div>
          <div className="flex items-center space-x-1">
            <button
              onClick={() => setAlignment('left')}
              className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
              title="Align Left"
            >
              <span className="text-sm">⬅</span>
            </button>
            <button
              onClick={() => setAlignment('center')}
              className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
              title="Center"
            >
              <span className="text-sm">⬌</span>
            </button>
            <button
              onClick={() => setAlignment('right')}
              className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
              title="Align Right"
            >
              <span className="text-sm">➡</span>
            </button>
            <button
              onClick={() => setAlignment('justify')}
              className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
              title="Justify"
            >
              <span className="text-sm">⬍</span>
            </button>
          </div>
        </div>

        {/* Drawing Section */}
        <div className="flex flex-col items-center space-y-1 border-r border-gray-300 dark:border-gray-600 pr-6">
          <button className="flex flex-col items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded">
            <span className="text-lg">🖊️</span>
            <span className="text-xs">Draw</span>
          </button>
        </div>

        {/* Editing Section */}
        <div className="flex flex-col items-center space-y-1">
          <button
            onClick={() => setShowFindDialog(!showFindDialog)}
            className="flex flex-col items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
          >
            <span className="text-lg">🔍</span>
            <span className="text-xs">Find</span>
          </button>
          <button
            onClick={() => setShowReplaceDialog(!showReplaceDialog)}
            className="flex flex-col items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
          >
            <span className="text-lg">🔄</span>
            <span className="text-xs">Replace</span>
          </button>
          <button
            onClick={() => setShowSelectDialog(!showSelectDialog)}
            className="flex flex-col items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
          >
            <span className="text-lg">📝</span>
            <span className="text-xs">Select</span>
          </button>
        </div>

      </div>

      {/* Find Dialog */}
      {showFindDialog && (
        <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium">Find</h3>
            <button
              onClick={() => setShowFindDialog(false)}
              className="text-xs text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>
          </div>
          <div className="flex items-center space-x-2">
            <input
              type="text"
              value={findText}
              onChange={(e) => setFindText(e.target.value)}
              placeholder="Enter text to find"
              className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded text-sm"
            />
            <button
              onClick={findTextInSlides}
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Find
            </button>
          </div>
        </div>
      )}

      {/* Replace Dialog */}
      {showReplaceDialog && (
        <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium">Find and Replace</h3>
            <button
              onClick={() => setShowReplaceDialog(false)}
              className="text-xs text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>
          </div>
          <div className="space-y-3">
            <div>
              <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">Find what:</label>
              <input
                type="text"
                value={findText}
                onChange={(e) => setFindText(e.target.value)}
                placeholder="Enter text to find"
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded text-sm"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">Replace with:</label>
              <input
                type="text"
                value={replaceText}
                onChange={(e) => setReplaceText(e.target.value)}
                placeholder="Enter replacement text"
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded text-sm"
              />
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={findTextInSlides}
                className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700"
              >
                Find Next
              </button>
              <button
                onClick={replaceTextInSlides}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                Replace All
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Select Dialog */}
      {showSelectDialog && (
        <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium">Select</h3>
            <button
              onClick={() => setShowSelectDialog(false)}
              className="text-xs text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>
          </div>
          <div className="grid grid-cols-1 gap-2">
            <button
              onClick={selectAll}
              className="flex items-center space-x-2 px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded text-left"
            >
              <span>📄</span>
              <span className="text-sm">Select All</span>
            </button>
            <button
              onClick={selectObjects}
              className="flex items-center space-x-2 px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded text-left"
            >
              <span>🔲</span>
              <span className="text-sm">Select Objects</span>
            </button>
            <button
              onClick={selectText}
              className="flex items-center space-x-2 px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded text-left"
            >
              <span>📝</span>
              <span className="text-sm">Select Text</span>
            </button>
          </div>
        </div>
      )}

    </div>
  );
};

export default HomeTab;