import React, { useState, useRef, useEffect } from 'react';
import { usePresentation } from '../contexts/PresentationContext';

const SlideEditor = () => {
  const { 
    slides, 
    currentSlide, 
    updateSlide, 
    selectedElement, 
    setSelectedElement,
    addElement,
    updateElement,
    removeElement,
    theme,
    slideSize
  } = usePresentation();
  
  const [isEditing, setIsEditing] = useState(false);
  const [editingElement, setEditingElement] = useState(null);
  const [draggedElement, setDraggedElement] = useState(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const slideRef = useRef(null);
  const [zoom, setZoom] = useState(1);

  const currentSlideData = slides[currentSlide] || {};
  const { title, content, background, textColor, elements = [], layout, border } = currentSlideData;
  
  const getBorderStyle = () => {
    switch (border) {
      case 'thin':
        return '1px solid #D1D5DB';
      case 'medium':
        return '2px solid #9CA3AF';
      case 'thick':
        return '4px solid #6B7280';
      default:
        return 'none';
    }
  };

  const handleSlideClick = (e) => {
    if (e.target === slideRef.current || e.target.classList.contains('slide-content')) {
      setSelectedElement(null);
      setIsEditing(false);
    }
  };

  const handleElementClick = (element, e) => {
    e.stopPropagation();
    setSelectedElement(element);
    setIsEditing(false);
  };

  const handleElementDoubleClick = (element, e) => {
    e.stopPropagation();
    setEditingElement(element);
    setIsEditing(true);
  };

  const handleTextChange = (value) => {
    if (editingElement) {
      updateElement(currentSlide, editingElement.id, { text: value });
    }
  };

  const handleMouseDown = (element, e) => {
    if (e.detail === 2) return; // Ignore double clicks
    
    const rect = slideRef.current.getBoundingClientRect();
    setDraggedElement(element);
    setDragOffset({
      x: e.clientX - rect.left - element.x,
      y: e.clientY - rect.top - element.y
    });
  };

  const handleMouseMove = (e) => {
    if (draggedElement) {
      const rect = slideRef.current.getBoundingClientRect();
      const newX = e.clientX - rect.left - dragOffset.x;
      const newY = e.clientY - rect.top - dragOffset.y;
      
      updateElement(currentSlide, draggedElement.id, {
        x: Math.max(0, Math.min(newX, 800 - draggedElement.width)),
        y: Math.max(0, Math.min(newY, 600 - draggedElement.height))
      });
    }
  };

  const handleMouseUp = () => {
    setDraggedElement(null);
  };

  const handleKeyDown = (e) => {
    if (selectedElement && e.key === 'Delete') {
      removeElement(currentSlide, selectedElement.id);
      setSelectedElement(null);
    }
  };

  const addTextBox = () => {
    addElement(currentSlide, {
      type: 'textbox',
      text: 'Click to edit text',
      x: 100,
      y: 100,
      width: 200,
      height: 50,
      fontSize: 16,
      fontFamily: theme.fonts.body,
      color: textColor,
      backgroundColor: 'transparent',
      bold: false,
      italic: false,
      underline: false,
      strikethrough: false,
      textAlign: 'left'
    });
  };

  const renderElement = (element) => {
    const isSelected = selectedElement && selectedElement.id === element.id;
    const isBeingEdited = editingElement && editingElement.id === element.id && isEditing;
    
    const elementStyle = {
      position: 'absolute',
      left: element.x,
      top: element.y,
      width: element.width,
      height: element.height,
      cursor: draggedElement ? 'grabbing' : 'grab',
      border: isSelected ? '2px solid #3B82F6' : '1px solid transparent',
      outline: 'none'
    };

    switch (element.type) {
      case 'textbox':
        return (
          <div
            key={element.id}
            style={elementStyle}
            onClick={(e) => handleElementClick(element, e)}
            onDoubleClick={(e) => handleElementDoubleClick(element, e)}
            onMouseDown={(e) => handleMouseDown(element, e)}
            className="flex items-center justify-center p-2"
          >
            {isBeingEdited ? (
              <textarea
                value={element.text || ''}
                onChange={(e) => handleTextChange(e.target.value)}
                onBlur={() => setIsEditing(false)}
                onKeyDown={(e) => e.key === 'Escape' && setIsEditing(false)}
                className="w-full h-full resize-none border-none outline-none bg-transparent"
                style={{
                  fontSize: element.fontSize,
                  fontFamily: element.fontFamily,
                  color: element.color,
                  fontWeight: element.bold ? 'bold' : 'normal',
                  fontStyle: element.italic ? 'italic' : 'normal',
                  textDecoration: element.underline ? 'underline' : (element.strikethrough ? 'line-through' : 'none'),
                  textAlign: element.textAlign || 'left'
                }}
                autoFocus
              />
            ) : (
              <div
                className="w-full h-full flex items-center justify-center text-center"
                style={{
                  fontSize: element.fontSize,
                  fontFamily: element.fontFamily,
                  color: element.color,
                  backgroundColor: element.backgroundColor,
                  fontWeight: element.bold ? 'bold' : 'normal',
                  fontStyle: element.italic ? 'italic' : 'normal',
                  textDecoration: element.underline ? 'underline' : (element.strikethrough ? 'line-through' : 'none'),
                  textAlign: element.textAlign || 'left'
                }}
              >
                {element.text || 'Click to edit'}
              </div>
            )}
          </div>
        );
      
      case 'image':
        return (
          <div
            key={element.id}
            style={elementStyle}
            onClick={(e) => handleElementClick(element, e)}
            onMouseDown={(e) => handleMouseDown(element, e)}
          >
            <img
              src={element.src}
              alt="Slide element"
              className="w-full h-full object-cover rounded"
              draggable={false}
            />
          </div>
        );
      
      case 'shape':
        return (
          <div
            key={element.id}
            style={{
              ...elementStyle,
              backgroundColor: element.fill,
              border: `2px solid ${element.stroke}`,
              borderRadius: element.shapeType === 'circle' ? '50%' : '0'
            }}
            onClick={(e) => handleElementClick(element, e)}
            onMouseDown={(e) => handleMouseDown(element, e)}
          />
        );

      case 'table':
        return (
          <div
            key={element.id}
            style={elementStyle}
            onClick={(e) => handleElementClick(element, e)}
            onMouseDown={(e) => handleMouseDown(element, e)}
          >
            <table className="w-full h-full border-collapse border border-gray-400">
              <tbody>
                {Array(element.rows).fill().map((_, rowIndex) => (
                  <tr key={rowIndex}>
                    {Array(element.cols).fill().map((_, colIndex) => (
                      <td
                        key={colIndex}
                        className="border border-gray-400 p-1 text-xs"
                        contentEditable
                        suppressContentEditableWarning
                      >
                        {element.data?.[rowIndex]?.[colIndex] || ''}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );

      case 'chart':
        return (
          <div
            key={element.id}
            style={elementStyle}
            onClick={(e) => handleElementClick(element, e)}
            onMouseDown={(e) => handleMouseDown(element, e)}
            className="flex items-center justify-center bg-gray-100 border-2 border-dashed border-gray-300"
          >
            <div className="text-center">
              <span className="text-2xl">{element.chartType === 'bar' ? '📊' : element.chartType === 'pie' ? '🥧' : '📈'}</span>
              <p className="text-xs mt-1">{element.chartType?.toUpperCase()} Chart</p>
            </div>
          </div>
        );

      case 'video':
        return (
          <div
            key={element.id}
            style={elementStyle}
            onClick={(e) => handleElementClick(element, e)}
            onMouseDown={(e) => handleMouseDown(element, e)}
          >
            <video
              src={element.src}
              controls={element.controls}
              autoPlay={element.autoplay}
              className="w-full h-full object-cover rounded"
            />
          </div>
        );

      case 'audio':
        return (
          <div
            key={element.id}
            style={elementStyle}
            onClick={(e) => handleElementClick(element, e)}
            onMouseDown={(e) => handleMouseDown(element, e)}
            className="flex items-center justify-center"
          >
            <audio
              src={element.src}
              controls={element.controls}
              autoPlay={element.autoplay}
              className="w-full"
            />
          </div>
        );

      case 'wordart':
        return (
          <div
            key={element.id}
            style={elementStyle}
            onClick={(e) => handleElementClick(element, e)}
            onMouseDown={(e) => handleMouseDown(element, e)}
            className="flex items-center justify-center"
          >
            <div
              style={{
                fontSize: element.fontSize,
                color: element.fill,
                fontWeight: element.style?.includes('bold') ? 'bold' : 'normal',
                fontStyle: element.style?.includes('italic') ? 'italic' : 'normal',
                textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
              }}
            >
              {element.text}
            </div>
          </div>
        );

      case 'equation':
        return (
          <div
            key={element.id}
            style={elementStyle}
            onClick={(e) => handleElementClick(element, e)}
            onMouseDown={(e) => handleMouseDown(element, e)}
            className="flex items-center justify-center"
          >
            <div
              style={{
                fontSize: element.fontSize,
                color: element.color,
                fontFamily: 'serif'
              }}
            >
              {element.equation}
            </div>
          </div>
        );

      case 'symbol':
        return (
          <div
            key={element.id}
            style={elementStyle}
            onClick={(e) => handleElementClick(element, e)}
            onMouseDown={(e) => handleMouseDown(element, e)}
            className="flex items-center justify-center"
          >
            <span
              style={{
                fontSize: element.fontSize,
                color: element.color
              }}
            >
              {element.symbol}
            </span>
          </div>
        );

      case 'icon':
        return (
          <div
            key={element.id}
            style={elementStyle}
            onClick={(e) => handleElementClick(element, e)}
            onMouseDown={(e) => handleMouseDown(element, e)}
            className="flex items-center justify-center"
          >
            <span
              style={{
                fontSize: element.size,
                color: element.color
              }}
            >
              {element.iconName === 'star' ? '⭐' :
               element.iconName === 'heart' ? '❤️' :
               element.iconName === 'check' ? '✅' :
               element.iconName === 'arrow' ? '➡️' : '⭐'}
            </span>
          </div>
        );

      case '3dmodel':
        return (
          <div
            key={element.id}
            style={elementStyle}
            onClick={(e) => handleElementClick(element, e)}
            onMouseDown={(e) => handleMouseDown(element, e)}
            className="flex items-center justify-center bg-gray-100 border-2 border-dashed border-gray-300"
          >
            <div className="text-center">
              <span className="text-2xl">✨</span>
              <p className="text-xs mt-1">3D Model</p>
            </div>
          </div>
        );

      case 'link':
        return (
          <div
            key={element.id}
            style={elementStyle}
            onClick={(e) => handleElementClick(element, e)}
            onMouseDown={(e) => handleMouseDown(element, e)}
            className="flex items-center justify-center cursor-pointer"
          >
            <a
              href={element.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontSize: element.fontSize,
                color: element.color,
                textDecoration: 'underline'
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {element.text}
            </a>
          </div>
        );

      case 'action':
        return (
          <div
            key={element.id}
            style={elementStyle}
            onClick={(e) => handleElementClick(element, e)}
            onMouseDown={(e) => handleMouseDown(element, e)}
            className="flex items-center justify-center cursor-pointer"
          >
            <button
              className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
              onClick={(e) => {
                e.stopPropagation();
                if (element.actionType === 'hyperlink') {
                  window.open(element.target, '_blank');
                } else if (element.actionType === 'jump') {
                  // Handle slide jump
                  console.log('Jump to slide:', element.target);
                }
              }}
            >
              Action
            </button>
          </div>
        );

      case 'datetime':
        return (
          <div
            key={element.id}
            style={elementStyle}
            onClick={(e) => handleElementClick(element, e)}
            onMouseDown={(e) => handleMouseDown(element, e)}
            className="flex items-center justify-center"
          >
            <div
              style={{
                fontSize: element.fontSize,
                color: element.color
              }}
            >
              {new Date().toLocaleDateString('en-US', {
                year: 'numeric',
                month: '2-digit',
                day: '2-digit'
              })}
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  const getLayoutContent = () => {
    switch (layout) {
      case 'Title Slide':
        return (
          <div className="h-full flex flex-col items-center justify-center text-center p-8">
            <h1 
              className="text-4xl font-bold mb-4 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 p-2 rounded"
              style={{ color: textColor, fontFamily: theme.fonts.heading }}
              onClick={() => addTextBox()}
            >
              {title || 'Click to add title'}
            </h1>
            <p 
              className="text-xl cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 p-2 rounded"
              style={{ color: textColor, fontFamily: theme.fonts.body }}
              onClick={() => addTextBox()}
            >
              {content || 'Click to add subtitle'}
            </p>
          </div>
        );
      
      case 'Title and Content':
        return (
          <div className="h-full p-8">
            <h2 
              className="text-3xl font-bold mb-6 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 p-2 rounded"
              style={{ color: textColor, fontFamily: theme.fonts.heading }}
              onClick={() => addTextBox()}
            >
              {title || 'Click to add title'}
            </h2>
            <div 
              className="flex-1 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 p-4 rounded border-2 border-dashed border-gray-300"
              onClick={() => addTextBox()}
            >
              <p style={{ color: textColor, fontFamily: theme.fonts.body }}>
                {content || 'Click to add content'}
              </p>
            </div>
          </div>
        );
      
      default:
        return (
          <div className="h-full flex items-center justify-center text-gray-400">
            <div className="text-center">
              <p className="mb-2">Click to add content</p>
              <button
                onClick={addTextBox}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                Add Text Box
              </button>
            </div>
          </div>
        );
    }
  };

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [selectedElement]);
  
  // Focus the slide editor to capture keyboard events
  useEffect(() => {
    if (slideRef.current) {
      slideRef.current.focus();
    }
  }, [currentSlide]);

  return (
    <div className="flex-1 bg-gray-50 dark:bg-gray-900 p-8 flex items-center justify-center">
      <div className="relative">
        {/* Controls */}
        <div className="absolute -top-12 right-0 flex items-center space-x-4">
          {/* Border Controls */}
          <div className="flex items-center space-x-2 bg-white dark:bg-gray-800 rounded px-3 py-1 shadow">
            <span className="text-xs text-gray-600 dark:text-gray-400">Border:</span>
            <button
              onClick={() => updateSlide(currentSlide, { border: 'none' })}
              className={`text-xs px-2 py-1 rounded ${
                currentSlideData.border === 'none' || !currentSlideData.border
                  ? 'bg-blue-600 text-white'
                  : 'hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              None
            </button>
            <button
              onClick={() => updateSlide(currentSlide, { border: 'thin' })}
              className={`text-xs px-2 py-1 rounded ${
                currentSlideData.border === 'thin'
                  ? 'bg-blue-600 text-white'
                  : 'hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              Thin
            </button>
            <button
              onClick={() => updateSlide(currentSlide, { border: 'medium' })}
              className={`text-xs px-2 py-1 rounded ${
                currentSlideData.border === 'medium'
                  ? 'bg-blue-600 text-white'
                  : 'hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              Medium
            </button>
            <button
              onClick={() => updateSlide(currentSlide, { border: 'thick' })}
              className={`text-xs px-2 py-1 rounded ${
                currentSlideData.border === 'thick'
                  ? 'bg-blue-600 text-white'
                  : 'hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              Thick
            </button>
          </div>
          
          {/* Zoom Controls */}
          <div className="flex items-center space-x-2 bg-white dark:bg-gray-800 rounded px-3 py-1 shadow">
            <button
              onClick={() => setZoom(Math.max(0.25, zoom - 0.25))}
              className="text-sm px-2 py-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
            >
              -
            </button>
            <span className="text-sm">{Math.round(zoom * 100)}%</span>
            <button
              onClick={() => setZoom(Math.min(2, zoom + 0.25))}
              className="text-sm px-2 py-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
            >
              +
            </button>
          </div>
        </div>
        
        {/* Slide Canvas */}
        <div
          ref={slideRef}
          className="bg-white dark:bg-gray-800 shadow-lg rounded-lg slide-content relative overflow-hidden"
          style={{ 
            width: 800 * zoom, 
            height: 600 * zoom,
            backgroundColor: background,
            border: getBorderStyle(),
            transform: `scale(${zoom})`,
            transformOrigin: 'top left'
          }}
          onClick={handleSlideClick}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
        >
          {/* Layout Content */}
          {elements.length === 0 && getLayoutContent()}
          
          {/* Elements */}
          {elements.map(renderElement)}
          
          {/* Selection Handles */}
          {selectedElement && (
            <div
              className="absolute pointer-events-none"
              style={{
                left: selectedElement.x - 4,
                top: selectedElement.y - 4,
                width: selectedElement.width + 8,
                height: selectedElement.height + 8,
                border: '2px solid #3B82F6'
              }}
            >
              {/* Resize handles */}
              <div className="absolute w-2 h-2 bg-blue-600 -top-1 -left-1" />
              <div className="absolute w-2 h-2 bg-blue-600 -top-1 -right-1" />
              <div className="absolute w-2 h-2 bg-blue-600 -bottom-1 -left-1" />
              <div className="absolute w-2 h-2 bg-blue-600 -bottom-1 -right-1" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SlideEditor;