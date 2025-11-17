import React from 'react';
import { usePresentation } from '../contexts/PresentationContext';

const Sidebar = () => {
  const { slides, currentSlide, setCurrentSlide, addSlide, deleteSlide, duplicateSlide } = usePresentation();

  const getBorderStyle = (border) => {
    switch (border) {
      case 'thin':
        return '1px solid #D1D5DB';
      case 'medium':
        return '2px solid #9CA3AF';
      case 'thick':
        return '3px solid #6B7280';
      default:
        return 'none';
    }
  };

  const handleSlideClick = (index) => {
    setCurrentSlide(index);
  };

  const handleSlideRightClick = (e, index) => {
    e.preventDefault();
    // You can add context menu here
  };

  return (
    <div className="w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300">Slides</h3>
        <button
          onClick={() => addSlide('Title and Content')}
          className="text-xs px-2 py-1 bg-blue-600 text-white rounded hover:bg-blue-700"
          title="Add New Slide (Enter)"
        >
          + New
        </button>
      </div>
      
      <div className="space-y-2 max-h-96 overflow-y-auto">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            onClick={() => handleSlideClick(index)}
            onContextMenu={(e) => handleSlideRightClick(e, index)}
            className={`cursor-pointer rounded p-2 transition-colors ${
              currentSlide === index
                ? 'bg-blue-50 dark:bg-blue-900 border-2 border-blue-500'
                : 'bg-gray-50 dark:bg-gray-700 border-2 border-transparent hover:border-gray-300 dark:hover:border-gray-600'
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <div className="text-xs text-gray-600 dark:text-gray-300">
                Slide {index + 1}
              </div>
              <div className="flex items-center space-x-1">
                {slide.border && slide.border !== 'none' && (
                  <div 
                    className="w-2 h-2 rounded-full" 
                    style={{ border: getBorderStyle(slide.border) }}
                    title={`Border: ${slide.border}`}
                  />
                )}
                {slide.animations && slide.animations.length > 0 && (
                  <span className="text-xs text-purple-600" title="Has animations">
                    ✨
                  </span>
                )}
                {slide.transition && slide.transition.type !== 'none' && (
                  <span className="text-xs text-green-600" title="Has transition">
                    🔄
                  </span>
                )}
              </div>
            </div>
            
            <div 
              className="h-16 rounded mt-1 relative overflow-hidden"
              style={{ 
                backgroundColor: slide.background || '#ffffff',
                border: getBorderStyle(slide.border)
              }}
            >
              {/* Slide thumbnail content */}
              <div className="p-1 h-full">
                {slide.layout === 'Title Slide' ? (
                  <div className="text-center h-full flex flex-col justify-center">
                    <div className="text-xs font-bold truncate" style={{ color: slide.textColor }}>
                      {slide.title || 'Title'}
                    </div>
                    <div className="text-xs truncate" style={{ color: slide.textColor }}>
                      {slide.content || 'Subtitle'}
                    </div>
                  </div>
                ) : slide.layout === 'Title and Content' ? (
                  <div className="h-full">
                    <div className="text-xs font-bold truncate mb-1" style={{ color: slide.textColor }}>
                      {slide.title || 'Title'}
                    </div>
                    <div className="text-xs truncate" style={{ color: slide.textColor }}>
                      {slide.content || 'Content'}
                    </div>
                  </div>
                ) : (
                  <div className="h-full flex items-center justify-center">
                    <div className="text-xs text-gray-400">Blank</div>
                  </div>
                )}
                
                {/* Show elements count */}
                {slide.elements && slide.elements.length > 0 && (
                  <div className="absolute bottom-0 right-0 text-xs bg-gray-800 text-white px-1 rounded-tl">
                    {slide.elements.length}
                  </div>
                )}
              </div>
            </div>
            
            {/* Slide actions (show on hover) */}
            <div className="mt-1 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center space-x-1">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  duplicateSlide(index);
                }}
                className="text-xs px-1 py-0.5 bg-gray-200 dark:bg-gray-600 rounded hover:bg-gray-300 dark:hover:bg-gray-500"
                title="Duplicate"
              >
                📄
              </button>
              {slides.length > 1 && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteSlide(index);
                  }}
                  className="text-xs px-1 py-0.5 bg-red-200 dark:bg-red-800 text-red-800 dark:text-red-200 rounded hover:bg-red-300 dark:hover:bg-red-700"
                  title="Delete"
                >
                  🗑️
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
      
      {/* Quick tips */}
      <div className="mt-4 p-2 bg-gray-50 dark:bg-gray-700 rounded text-xs text-gray-600 dark:text-gray-400">
        <div className="font-medium mb-1">Quick Tips:</div>
        <div>• Press Enter for new slide</div>
        <div>• Right-click for options</div>
        <div>• Drag to reorder slides</div>
      </div>
    </div>
  );
};

export default Sidebar;