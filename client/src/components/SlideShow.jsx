import React, { useState, useEffect } from 'react';
import { usePresentation } from '../contexts/PresentationContext';

const SlideShow = ({ isActive, onExit }) => {
  const { slides, currentSlide, setCurrentSlide } = usePresentation();
  const [currentIndex, setCurrentIndex] = useState(currentSlide);

  useEffect(() => {
    if (isActive) {
      setCurrentIndex(currentSlide);
    }
  }, [isActive, currentSlide]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isActive) return;

      switch (e.key) {
        case 'ArrowRight':
        case ' ':
        case 'Enter':
          e.preventDefault();
          nextSlide();
          break;
        case 'ArrowLeft':
          e.preventDefault();
          prevSlide();
          break;
        case 'Escape':
          e.preventDefault();
          onExit();
          break;
        case 'Home':
          e.preventDefault();
          setCurrentIndex(0);
          break;
        case 'End':
          e.preventDefault();
          setCurrentIndex(slides.length - 1);
          break;
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isActive, currentIndex, slides.length]);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  if (!isActive) return null;

  const currentSlideData = slides[currentIndex] || {};

  return (
    <div className="fixed inset-0 bg-black z-50">
      {/* Slide Content */}
      <div className="w-full h-full flex items-center justify-center relative">
        <div
          className="relative"
          style={{
            width: '1920px',
            height: '1080px',
            backgroundColor: currentSlideData.background || '#ffffff',
            transform: 'scale(0.8)',
            transformOrigin: 'center'
          }}
        >
          {/* Render slide content */}
          {currentSlideData.elements?.map((element) => {
            switch (element.type) {
              case 'textbox':
                return (
                  <div
                    key={element.id}
                    style={{
                      position: 'absolute',
                      left: element.x,
                      top: element.y,
                      width: element.width,
                      height: element.height,
                      fontSize: element.fontSize,
                      fontFamily: element.fontFamily,
                      color: element.color,
                      backgroundColor: element.backgroundColor,
                      fontWeight: element.bold ? 'bold' : 'normal',
                      fontStyle: element.italic ? 'italic' : 'normal',
                      textDecoration: element.underline ? 'underline' : (element.strikethrough ? 'line-through' : 'none'),
                      textAlign: element.textAlign || 'center',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    {element.text}
                  </div>
                );
              case 'image':
                return (
                  <img
                    key={element.id}
                    src={element.src}
                    alt="Slide element"
                    style={{
                      position: 'absolute',
                      left: element.x,
                      top: element.y,
                      width: element.width,
                      height: element.height,
                      objectFit: 'cover'
                    }}
                  />
                );
              case 'shape':
                return (
                  <div
                    key={element.id}
                    style={{
                      position: 'absolute',
                      left: element.x,
                      top: element.y,
                      width: element.width,
                      height: element.height,
                      backgroundColor: element.fill,
                      border: `2px solid ${element.stroke}`,
                      borderRadius: element.shapeType === 'circle' ? '50%' : '0'
                    }}
                  />
                );
              default:
                return null;
            }
          })}

          {/* If no elements, show basic layout */}
          {(!currentSlideData.elements || currentSlideData.elements.length === 0) && (
            <div className="w-full h-full flex flex-col items-center justify-center text-center p-16">
              <h1
                style={{
                  fontSize: '48px',
                  fontWeight: 'bold',
                  color: currentSlideData.textColor || '#000000',
                  marginBottom: '32px'
                }}
              >
                {currentSlideData.title || 'Slide Title'}
              </h1>
              <p
                style={{
                  fontSize: '24px',
                  color: currentSlideData.textColor || '#000000'
                }}
              >
                {currentSlideData.content || 'Slide content'}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Navigation Controls */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex items-center space-x-4 bg-black bg-opacity-50 rounded-full px-6 py-3">
        <button
          onClick={prevSlide}
          className="text-white hover:text-gray-300 text-2xl"
          disabled={currentIndex === 0}
        >
          ‹
        </button>
        <span className="text-white text-sm">
          {currentIndex + 1} / {slides.length}
        </span>
        <button
          onClick={nextSlide}
          className="text-white hover:text-gray-300 text-2xl"
          disabled={currentIndex === slides.length - 1}
        >
          ›
        </button>
      </div>

      {/* Slide Thumbnails */}
      <div className="absolute right-8 top-1/2 transform -translate-y-1/2 flex flex-col space-y-2 max-h-96 overflow-y-auto">
        {slides.map((slide, index) => (
          <button
            key={slide.id}
            onClick={() => goToSlide(index)}
            className={`w-20 h-12 rounded border-2 ${
              index === currentIndex
                ? 'border-white'
                : 'border-gray-600 hover:border-gray-400'
            }`}
            style={{
              backgroundColor: slide.background || '#ffffff'
            }}
          >
            <span className="text-xs text-gray-800">{index + 1}</span>
          </button>
        ))}
      </div>

      {/* Exit Button */}
      <button
        onClick={onExit}
        className="absolute top-8 right-8 text-white hover:text-gray-300 text-xl"
      >
        ✕
      </button>
    </div>
  );
};

export default SlideShow;