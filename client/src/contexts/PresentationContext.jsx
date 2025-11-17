import React, { createContext, useContext, useState, useEffect } from 'react';
import presentationService from '../services/presentationService';

const PresentationContext = createContext();

export const usePresentation = () => {
  const context = useContext(PresentationContext);
  if (!context) {
    throw new Error('usePresentation must be used within a PresentationProvider');
  }
  return context;
};

export const PresentationProvider = ({ children }) => {
  const [slides, setSlides] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedElement, setSelectedElement] = useState(null);
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [clipboard, setClipboard] = useState(null);
  const [elementClipboard, setElementClipboard] = useState(null);
  const [isFormatPainterActive, setIsFormatPainterActive] = useState(false);
  const [formatPainterFormat, setFormatPainterFormat] = useState(null);
  const [theme, setTheme] = useState({
    name: 'Office',
    colors: ['#FFFFFF', '#1F4E79', '#0F2027'],
    fonts: { heading: 'Calibri Light', body: 'Calibri' }
  });
  const [slideSize, setSlideSize] = useState({ width: 1920, height: 1080 });
  const [animations, setAnimations] = useState([]);
  const [isRecording, setIsRecording] = useState(false);
  const [selectedFont, setSelectedFont] = useState('Calibri');
  const [fontSize, setFontSize] = useState(18);
  const [fontStyle, setFontStyle] = useState({
    bold: false,
    italic: false,
    underline: false,
    strikethrough: false
  });
  const [textAlignment, setTextAlignment] = useState('left');
  const [listType, setListType] = useState('none');
  const [indentLevel, setIndentLevel] = useState(0);
  const [textColor, setTextColor] = useState('#000000');

  const addSlide = (layout = 'Title and Content') => {
    const newSlide = {
      id: Date.now(),
      title: `Slide ${slides.length + 1}`,
      content: 'Click to add content',
      background: theme.colors[0] || '#ffffff',
      textColor: theme.colors[1] || '#000000',
      layout: layout || 'Title and Content',
      elements: [],
      animations: [],
      transition: { type: 'none', duration: 0 },
      timing: { advance: 'click', duration: null }
    };
    const updatedSlides = [...slides, newSlide];
    setSlides(updatedSlides);
    setCurrentSlide(updatedSlides.length - 1);
    saveToHistory();

    // Save immediately to localStorage
    if (typeof window !== 'undefined') {
      const presentationId = localStorage.getItem('currentPresentationId') || 'default';
      const presentationData = {
        title: 'My Presentation',
        slides: updatedSlides,
        theme,
        slideSize
      };
      localStorage.setItem(`presentation_${presentationId}`, JSON.stringify(presentationData));
    }

    // Force re-render by triggering state update
    setTimeout(() => {
      setCurrentSlide(updatedSlides.length - 1);
    }, 0);
  };

  const deleteSlide = (index) => {
    if (slides.length > 1) {
      const newSlides = slides.filter((_, i) => i !== index);
      setSlides(newSlides);
      if (currentSlide >= newSlides.length) {
        setCurrentSlide(newSlides.length - 1);
      }
      // Save immediately to localStorage
      if (typeof window !== 'undefined') {
        const presentationId = localStorage.getItem('currentPresentationId') || 'default';
        const presentationData = {
          title: 'My Presentation',
          slides: newSlides,
          theme,
          slideSize
        };
        localStorage.setItem(`presentation_${presentationId}`, JSON.stringify(presentationData));
      }
    }
  };

  const duplicateSlide = (index) => {
    const slide = slides[index];
    const newSlide = { ...slide, id: Date.now(), title: `${slide.title} Copy` };
    const newSlides = [...slides];
    newSlides.splice(index + 1, 0, newSlide);
    setSlides(newSlides);
    setCurrentSlide(index + 1);
    // Save immediately to localStorage
    if (typeof window !== 'undefined') {
      const presentationId = localStorage.getItem('currentPresentationId') || 'default';
      const presentationData = {
        title: 'My Presentation',
        slides: newSlides,
        theme,
        slideSize
      };
      localStorage.setItem(`presentation_${presentationId}`, JSON.stringify(presentationData));
    }
  };

  const resetSlide = (index) => {
    const newSlides = [...slides];
    newSlides[index] = {
      ...newSlides[index],
      content: 'Click to add content',
      elements: []
    };
    setSlides(newSlides);
  };

  const updateSlide = (index, updates) => {
    const newSlides = [...slides];
    newSlides[index] = { ...newSlides[index], ...updates };
    setSlides(newSlides);
    // Save immediately to localStorage
    if (typeof window !== 'undefined') {
      const presentationId = localStorage.getItem('currentPresentationId') || 'default';
      const presentationData = {
        title: 'My Presentation',
        slides: newSlides,
        theme,
        slideSize
      };
      localStorage.setItem(`presentation_${presentationId}`, JSON.stringify(presentationData));
    }
  };

  const applyLayout = (index, layout) => {
    updateSlide(index, { layout });
  };

  const undo = () => {
    if (historyIndex > 0) {
      setHistoryIndex(historyIndex - 1);
      setSlides(history[historyIndex - 1]);
    }
  };

  const redo = () => {
    if (historyIndex < history.length - 1) {
      setHistoryIndex(historyIndex + 1);
      setSlides(history[historyIndex + 1]);
    }
  };

  // Enhanced clipboard operations
  const copy = () => {
    setClipboard(slides[currentSlide]);
    navigator.clipboard.writeText(JSON.stringify(slides[currentSlide]));
  };

  const paste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      const slideData = JSON.parse(text);
      const newSlide = { ...slideData, id: Date.now() };
      setSlides([...slides, newSlide]);
      saveToHistory();
    } catch (error) {
      if (clipboard) {
        const newSlide = { ...clipboard, id: Date.now() };
        setSlides([...slides, newSlide]);
        saveToHistory();
      }
    }
  };

  const cutElement = () => {
    if (selectedElement) {
      setElementClipboard(selectedElement);
      removeElement(currentSlide, selectedElement.id);
      navigator.clipboard.writeText(JSON.stringify(selectedElement));
    }
  };

  const copyElement = () => {
    if (selectedElement) {
      setElementClipboard(selectedElement);
      navigator.clipboard.writeText(JSON.stringify(selectedElement));
    }
  };

  const pasteElement = async () => {
    try {
      const text = await navigator.clipboard.readText();
      const elementData = JSON.parse(text);
      const newElement = { ...elementData, id: Date.now(), x: elementData.x + 20, y: elementData.y + 20 };
      addElement(currentSlide, newElement);
    } catch (error) {
      if (elementClipboard) {
        const newElement = { ...elementClipboard, id: Date.now(), x: elementClipboard.x + 20, y: elementClipboard.y + 20 };
        addElement(currentSlide, newElement);
      }
    }
  };

  // Format Painter
  const formatPainter = () => {
    if (selectedElement && !isFormatPainterActive) {
      setFormatPainterFormat({
        fontSize: selectedElement.fontSize,
        fontFamily: selectedElement.fontFamily,
        color: selectedElement.color,
        backgroundColor: selectedElement.backgroundColor,
        bold: selectedElement.bold,
        italic: selectedElement.italic,
        underline: selectedElement.underline
      });
      setIsFormatPainterActive(true);
    } else {
      setIsFormatPainterActive(false);
      setFormatPainterFormat(null);
    }
  };

  // Font and Style Functions
  const changeFontFamily = (fontFamily) => {
    setSelectedFont(fontFamily);
    if (selectedElement) {
      updateElement(currentSlide, selectedElement.id, { fontFamily });
    }
  };

  const changeFontSize = (size) => {
    setFontSize(size);
    if (selectedElement) {
      updateElement(currentSlide, selectedElement.id, { fontSize: size });
    }
  };

  const toggleBold = () => {
    const newBold = !fontStyle.bold;
    setFontStyle(prev => ({ ...prev, bold: newBold }));
    if (selectedElement) {
      updateElement(currentSlide, selectedElement.id, { bold: newBold });
    }
  };

  const toggleItalic = () => {
    const newItalic = !fontStyle.italic;
    setFontStyle(prev => ({ ...prev, italic: newItalic }));
    if (selectedElement) {
      updateElement(currentSlide, selectedElement.id, { italic: newItalic });
    }
  };

  const toggleUnderline = () => {
    const newUnderline = !fontStyle.underline;
    setFontStyle(prev => ({ ...prev, underline: newUnderline }));
    if (selectedElement) {
      updateElement(currentSlide, selectedElement.id, { underline: newUnderline });
    }
  };

  const toggleStrikethrough = () => {
    const newStrikethrough = !fontStyle.strikethrough;
    setFontStyle(prev => ({ ...prev, strikethrough: newStrikethrough }));
    if (selectedElement) {
      updateElement(currentSlide, selectedElement.id, { strikethrough: newStrikethrough });
    }
  };

  const changeTextColor = (color) => {
    if (selectedElement) {
      updateElement(currentSlide, selectedElement.id, { color });
    }
  };

  // Paragraph Functions
  const setAlignment = (alignment) => {
    setTextAlignment(alignment);
    if (selectedElement) {
      updateElement(currentSlide, selectedElement.id, { textAlign: alignment });
    }
  };

  const toggleBulletList = () => {
    const newListType = listType === 'bullet' ? 'none' : 'bullet';
    setListType(newListType);
    if (selectedElement) {
      updateElement(currentSlide, selectedElement.id, { listType: newListType });
    }
  };

  const toggleNumberedList = () => {
    const newListType = listType === 'numbered' ? 'none' : 'numbered';
    setListType(newListType);
    if (selectedElement) {
      updateElement(currentSlide, selectedElement.id, { listType: newListType });
    }
  };

  const increaseIndent = () => {
    const newIndent = Math.min(indentLevel + 1, 5);
    setIndentLevel(newIndent);
    if (selectedElement) {
      updateElement(currentSlide, selectedElement.id, { indentLevel: newIndent });
    }
  };

  const decreaseIndent = () => {
    const newIndent = Math.max(indentLevel - 1, 0);
    setIndentLevel(newIndent);
    if (selectedElement) {
      updateElement(currentSlide, selectedElement.id, { indentLevel: newIndent });
    }
  };

  // Element management
  const addElement = (slideIndex, element) => {
    const newSlides = [...slides];
    const newElement = { 
      ...element, 
      id: Date.now(),
      x: element.x || 100,
      y: element.y || 100,
      width: element.width || 200,
      height: element.height || 100
    };
    newSlides[slideIndex].elements.push(newElement);
    setSlides(newSlides);
    saveToHistory();
    
    // Save immediately to localStorage
    if (typeof window !== 'undefined') {
      const presentationId = localStorage.getItem('currentPresentationId') || 'default';
      const presentationData = {
        title: 'My Presentation',
        slides: newSlides,
        theme,
        slideSize
      };
      localStorage.setItem(`presentation_${presentationId}`, JSON.stringify(presentationData));
    }
  };

  const removeElement = (slideIndex, elementId) => {
    const newSlides = [...slides];
    newSlides[slideIndex].elements = newSlides[slideIndex].elements.filter(el => el.id !== elementId);
    setSlides(newSlides);
    saveToHistory();
    
    // Save immediately to localStorage
    if (typeof window !== 'undefined') {
      const presentationId = localStorage.getItem('currentPresentationId') || 'default';
      const presentationData = {
        title: 'My Presentation',
        slides: newSlides,
        theme,
        slideSize
      };
      localStorage.setItem(`presentation_${presentationId}`, JSON.stringify(presentationData));
    }
  };

  const updateElement = (slideIndex, elementId, updates) => {
    const newSlides = [...slides];
    const elementIndex = newSlides[slideIndex].elements.findIndex(el => el.id === elementId);
    if (elementIndex !== -1) {
      newSlides[slideIndex].elements[elementIndex] = { ...newSlides[slideIndex].elements[elementIndex], ...updates };
      setSlides(newSlides);
      saveToHistory();
      
      // Save immediately to localStorage
      if (typeof window !== 'undefined') {
        const presentationId = localStorage.getItem('currentPresentationId') || 'default';
        const presentationData = {
          title: 'My Presentation',
          slides: newSlides,
          theme,
          slideSize
        };
        localStorage.setItem(`presentation_${presentationId}`, JSON.stringify(presentationData));
      }
    }
  };

  // Theme management
  const applyTheme = (newTheme) => {
    setTheme(newTheme);
    const newSlides = slides.map(slide => ({
      ...slide,
      background: newTheme.colors[0] || '#FFFFFF',
      textColor: newTheme.colors[1] || '#000000'
    }));
    setSlides(newSlides);
    saveToHistory();
  };

  const customizeTheme = (customizations) => {
    const newTheme = { ...theme, ...customizations };
    setTheme(newTheme);
    saveToHistory();
  };

  // Animation management
  const addAnimation = (elementId, animation) => {
    const newAnimation = {
      id: Date.now(),
      elementId,
      ...animation,
      duration: animation.duration || 1,
      delay: animation.delay || 0,
      trigger: animation.trigger || 'onClick'
    };
    setAnimations([...animations, newAnimation]);
    
    const newSlides = [...slides];
    if (!newSlides[currentSlide].animations) {
      newSlides[currentSlide].animations = [];
    }
    newSlides[currentSlide].animations.push(newAnimation);
    setSlides(newSlides);
    saveToHistory();
    
    // Save to localStorage
    if (typeof window !== 'undefined') {
      const presentationId = localStorage.getItem('currentPresentationId') || 'default';
      const presentationData = {
        title: 'My Presentation',
        slides: newSlides,
        theme,
        slideSize
      };
      localStorage.setItem(`presentation_${presentationId}`, JSON.stringify(presentationData));
    }
  };

  const removeAnimation = (animationId) => {
    setAnimations(animations.filter(anim => anim.id !== animationId));
    
    const newSlides = [...slides];
    newSlides[currentSlide].animations = newSlides[currentSlide].animations.filter(anim => anim.id !== animationId);
    setSlides(newSlides);
    saveToHistory();
    
    // Save to localStorage
    if (typeof window !== 'undefined') {
      const presentationId = localStorage.getItem('currentPresentationId') || 'default';
      const presentationData = {
        title: 'My Presentation',
        slides: newSlides,
        theme,
        slideSize
      };
      localStorage.setItem(`presentation_${presentationId}`, JSON.stringify(presentationData));
    }
  };

  const setAnimationTiming = (timing) => {
    // Update timing for selected animation
    if (selectedElement) {
      const newSlides = [...slides];
      const currentSlideData = newSlides[currentSlide];
      const animationIndex = currentSlideData.animations.findIndex(anim => anim.elementId === selectedElement.id);
      if (animationIndex !== -1) {
        currentSlideData.animations[animationIndex] = { ...currentSlideData.animations[animationIndex], ...timing };
        setSlides(newSlides);
        saveToHistory();
        
        // Save to localStorage
        if (typeof window !== 'undefined') {
          const presentationId = localStorage.getItem('currentPresentationId') || 'default';
          const presentationData = {
            title: 'My Presentation',
            slides: newSlides,
            theme,
            slideSize
          };
          localStorage.setItem(`presentation_${presentationId}`, JSON.stringify(presentationData));
        }
      }
    }
  };

  const previewAnimation = () => {
    // Trigger animation preview
    if (selectedElement) {
      // For now, just log. In a real implementation, this would trigger CSS animations
      console.log('Previewing animation for element:', selectedElement.id);
      // Could dispatch a custom event or set a state for preview
      window.dispatchEvent(new CustomEvent('previewAnimation', { detail: { elementId: selectedElement.id } }));
    }
  };

  // Slide transition management
  const setSlideTransition = (slideIndex, transition) => {
    const newSlides = [...slides];
    newSlides[slideIndex].transition = transition;
    setSlides(newSlides);
    saveToHistory();
  };

  const setSlideTiming = (slideIndex, timing) => {
    const newSlides = [...slides];
    newSlides[slideIndex].timing = { ...newSlides[slideIndex].timing, ...timing };
    setSlides(newSlides);
    saveToHistory();
  };

  // Slideshow management
  const setupSlideshow = (options) => {
    console.log('Setting up slideshow with options:', options);
  };

  const recordSlideshow = () => {
    setIsRecording(!isRecording);
  };

  // History management
  const saveToHistory = () => {
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push(JSON.parse(JSON.stringify(slides)));
    if (newHistory.length > 50) {
      newHistory.shift();
    } else {
      setHistoryIndex(newHistory.length - 1);
    }
    setHistory(newHistory);
  };

  // Save and load functions
  const savePresentation = async (presentationId = null) => {
    try {
      const presentationData = {
        title: 'My Presentation',
        slides,
        theme,
        slideSize
      };

      // Prefer to save to presentation-specific key when currentPresentationId exists
      try {
        const currentId = presentationId || localStorage.getItem('currentPresentationId');
        if (currentId) {
          localStorage.setItem(`presentation_${currentId}`, JSON.stringify(presentationData));
        } else {
          // Fallback generic key
          localStorage.setItem('presentation', JSON.stringify(presentationData));
        }
        // Keep a backup copy
        localStorage.setItem('presentation_backup', JSON.stringify(presentationData));
      } catch (lsError) {
        console.warn('localStorage save failed:', lsError);
      }

      // Try to save to server if available
      try {
        if (presentationId) {
          const response = await presentationService.updatePresentation(presentationId, presentationData);
          return response.success;
        } else {
          const response = await presentationService.createPresentation(presentationData);
          return response.success ? response.presentation : true;
        }
      } catch (serverError) {
        console.warn('Server save failed, but local save succeeded:', serverError);
        return true;
      }
    } catch (error) {
      console.error('Failed to save presentation:', error);
      return false;
    }
  };

  // Import presentation object (from file or external source) into context
  const importPresentation = (data, presentationId = null) => {
    try {
      if (!data) return false;
      const slidesData = data.slides || [];
      setSlides(slidesData);
      setTheme(data.theme || theme);
      setSlideSize(data.slideSize || slideSize);
      setCurrentSlide(0);
      saveToHistory();

      // persist as a presentation_{id} if id provided, otherwise generate an id
      const id = presentationId || `ppt-${Date.now()}`;
      localStorage.setItem('currentPresentationId', id);
      localStorage.setItem(`presentation_${id}`, JSON.stringify({ title: data.title || 'Imported', slides: slidesData, theme: data.theme || theme, slideSize: data.slideSize || slideSize }));
      return id;
    } catch (err) {
      console.error('Failed to import presentation:', err);
      return false;
    }
  };

  const saveAsPresentation = () => {
    try {
      const presentationData = {
        title: 'My Presentation',
        slides,
        theme,
        slideSize,
        timestamp: new Date().toISOString()
      };
      
      const dataStr = JSON.stringify(presentationData, null, 2);
      const dataBlob = new Blob([dataStr], { type: 'application/json' });
      const url = URL.createObjectURL(dataBlob);
      
      const link = document.createElement('a');
      link.href = url;
      link.download = `presentation_${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      
      return true;
    } catch (error) {
      console.error('Failed to save as:', error);
      return false;
    }
  };

  const saveCopyPresentation = () => {
    try {
      const presentationData = {
        title: 'My Presentation (Copy)',
        slides: slides.map(slide => ({ ...slide, id: Date.now() + Math.random() })),
        theme,
        slideSize,
        timestamp: new Date().toISOString()
      };
      
      const copyKey = `presentation_copy_${Date.now()}`;
      localStorage.setItem(copyKey, JSON.stringify(presentationData));
      
      // Also download as file
      const dataStr = JSON.stringify(presentationData, null, 2);
      const dataBlob = new Blob([dataStr], { type: 'application/json' });
      const url = URL.createObjectURL(dataBlob);
      
      const link = document.createElement('a');
      link.href = url;
      link.download = `presentation_copy_${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      
      return true;
    } catch (error) {
      console.error('Failed to save copy:', error);
      return false;
    }
  };

  const loadPresentation = async (presentationId = null) => {
    try {
      if (presentationId) {
        // First try to load from server
        try {
          const response = await presentationService.getPresentation(presentationId);
          if (response.success) {
            const data = response.presentation;
            if (data.slides && data.slides.length > 0) {
              setSlides(data.slides);
              setCurrentSlide(0);
              setTheme(data.theme || theme);
              setSlideSize(data.slideSize || slideSize);
              return data;
            }
          }
        } catch (serverError) {
          console.warn('Server load failed, trying localStorage:', serverError);
        }

        // Try to load from localStorage with presentation-specific key
        const saved = localStorage.getItem(`presentation_${presentationId}`);
        if (saved) {
          const data = JSON.parse(saved);
          if (data.slides && data.slides.length > 0) {
            setSlides(data.slides);
            setCurrentSlide(0);
            setTheme(data.theme || theme);
            setSlideSize(data.slideSize || slideSize);
            return data;
          }
        }
      } else {
        // Load default presentation
        const saved = localStorage.getItem('presentation');
        if (saved) {
          const data = JSON.parse(saved);
          if (data.slides && data.slides.length > 0) {
            setSlides(data.slides);
            setCurrentSlide(0);
            setTheme(data.theme || theme);
            setSlideSize(data.slideSize || slideSize);
            return data;
          }
        }
      }
    } catch (error) {
      console.error('Failed to load presentation:', error);
    }
    return false;
  };

  const exportPresentation = (format) => {
    const data = { slides, theme, slideSize };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `presentation.${format}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Additional File Operations
  const newPresentation = () => {
    if (window.confirm('Create a new presentation? Current changes will be lost if not saved.')) {
      const newSlide = {
        id: Date.now(),
        title: 'Slide 1',
        content: 'Click to add content',
        background: '#ffffff',
        textColor: '#000000',
        layout: 'Title and Content',
        elements: [],
        animations: [],
        transition: { type: 'none', duration: 0 },
        timing: { advance: 'click', duration: null }
      };
      setSlides([newSlide]);
      setCurrentSlide(0);
      setHistory([]);
      setHistoryIndex(-1);
      setSelectedElement(null);
      setClipboard(null);
      setElementClipboard(null);
      setIsFormatPainterActive(false);
      setFormatPainterFormat(null);
      setAnimations([]);
      setTheme({
        name: 'Office',
        colors: ['#FFFFFF', '#1F4E79', '#0F2027'],
        fonts: { heading: 'Calibri Light', body: 'Calibri' }
      });
      setSlideSize({ width: 1920, height: 1080 });
      localStorage.removeItem('currentPresentationId');
      localStorage.removeItem('presentation');
      localStorage.removeItem('presentation_backup');
      return true;
    }
    return false;
  };

  const openPresentation = async (presentationId) => {
    try {
      await loadPresentation(presentationId);
      localStorage.setItem('currentPresentationId', presentationId);
      return true;
    } catch (error) {
      console.error('Failed to open presentation:', error);
      return false;
    }
  };

  const closePresentation = () => {
    if (window.confirm('Close presentation? Make sure to save first.')) {
      localStorage.removeItem('currentPresentationId');
      window.location.href = '/dashboard';
    }
  };

  const printPresentation = (option = 'full') => {
    try {
      const printWindow = window.open('', '_blank', 'height=800,width=1200');
      if (!printWindow) {
        alert('Popup blocked! Please allow popups for this site to print.');
        return;
      }

      const html = `
        <!DOCTYPE html>
        <html>
          <head>
            <title>Print Presentation</title>
            <style>
              @media print {
                body { margin: 0; }
                .slide { page-break-after: always; page-break-inside: avoid; }
                .no-print { display: none; }
              }
              body {
                font-family: Arial, sans-serif;
                margin: 20px;
                background: white;
              }
              .slide {
                width: 100%;
                min-height: 600px;
                padding: 40px;
                margin-bottom: 20px;
                border: 1px solid #ccc;
                background: white;
                position: relative;
                box-sizing: border-box;
              }
              .slide-title {
                font-size: 32px;
                font-weight: bold;
                margin-bottom: 20px;
                color: #000;
              }
              .slide-content {
                font-size: 18px;
                line-height: 1.5;
                color: #333;
              }
              .slide-number {
                position: absolute;
                bottom: 20px;
                right: 20px;
                font-size: 12px;
                color: #666;
              }
              .print-button {
                position: fixed;
                top: 10px;
                right: 10px;
                padding: 10px 20px;
                background: #007bff;
                color: white;
                border: none;
                border-radius: 5px;
                cursor: pointer;
                font-size: 14px;
              }
              .print-button:hover {
                background: #0056b3;
              }
            </style>
          </head>
          <body>
            <button class="print-button no-print" onclick="window.print(); window.close();">Print Presentation</button>
            ${slides.map((slide, index) => `
              <div class="slide">
                <div class="slide-title">${slide.title || `Slide ${index + 1}`}</div>
                <div class="slide-content">${slide.content || 'No content'}</div>
                <div class="slide-number">${index + 1}</div>
              </div>
            `).join('')}
          </body>
        </html>
      `;

      printWindow.document.write(html);
      printWindow.document.close();

      // Auto-print after a short delay to ensure content loads
      setTimeout(() => {
        if (!printWindow.closed) {
          printWindow.focus();
          printWindow.print();
        }
      }, 500);

    } catch (error) {
      console.error('Print error:', error);
      alert('Failed to open print window. Please try again.');
    }
  };

  const createPDF = () => {
    // In a real app, you'd use a library like jsPDF
    window.alert('PDF export coming soon! For now, use File > Print > Save as PDF');
  };

  const createVideo = () => {
    window.alert('Video creation feature coming soon! You can export slides and use video editing software.');
  };

  const sharePresentation = (method = 'link') => {
    const presentationId = localStorage.getItem('currentPresentationId') || 'default';
    const shareLink = `${window.location.origin}/presentations/${presentationId}/view`;
    
    if (method === 'link') {
      navigator.clipboard.writeText(shareLink).then(() => {
        window.alert(`Share link copied to clipboard!\n\n${shareLink}`);
      });
    } else if (method === 'email') {
      const mailtoLink = `mailto:?subject=Check out my presentation&body=${encodeURIComponent('View my presentation: ' + shareLink)}`;
      window.location.href = mailtoLink;
    }
  };

  // Insert functions
  const insertTextBox = (x = 100, y = 100) => {
    const textBox = {
      type: 'textbox',
      x,
      y,
      width: 200,
      height: 100,
      text: 'Click to edit text',
      fontSize: 16,
      fontFamily: selectedFont,
      color: textColor,
      backgroundColor: 'transparent',
      textAlign: 'left',
      bold: false,
      italic: false,
      underline: false
    };
    addElement(currentSlide, textBox);
  };

  const insertImage = (imageUrl, x = 100, y = 100) => {
    const image = {
      type: 'image',
      x,
      y,
      width: 300,
      height: 200,
      src: imageUrl,
      alt: 'Inserted image'
    };
    addElement(currentSlide, image);
  };

  const insertShape = (shapeType, x = 100, y = 100) => {
    const shape = {
      type: 'shape',
      shapeType,
      x,
      y,
      width: 150,
      height: 150,
      fill: theme.colors[1] || '#1F4E79',
      stroke: '#000000',
      strokeWidth: 2
    };
    addElement(currentSlide, shape);
  };

  const insertChart = (chartType = 'bar', x = 100, y = 100) => {
    const chart = {
      type: 'chart',
      chartType,
      x,
      y,
      width: 400,
      height: 300,
      data: {
        labels: ['Category 1', 'Category 2', 'Category 3', 'Category 4'],
        datasets: [
          {
            label: 'Series 1',
            data: [30, 40, 35, 50],
            fill: false,
            borderColor: theme.colors[1] || '#1F4E79',
            backgroundColor: theme.colors[1] || '#1F4E79'
          }
        ]
      }
    };
    addElement(currentSlide, chart);
  };

  // Additional insert functions
  const insertTable = (rows = 3, cols = 3, x = 100, y = 100) => {
    const table = {
      type: 'table',
      x,
      y,
      rows,
      cols,
      width: cols * 100,
      height: rows * 40,
      cells: Array(rows * cols).fill({ text: '', backgroundColor: '#ffffff' })
    };
    addElement(currentSlide, table);
  };

  const insertVideo = (videoUrl, x = 100, y = 100) => {
    const video = {
      type: 'video',
      x,
      y,
      width: 400,
      height: 300,
      src: videoUrl,
      controls: true,
      autoplay: false
    };
    addElement(currentSlide, video);
  };

  const insertAudio = (audioUrl, x = 100, y = 100) => {
    const audio = {
      type: 'audio',
      x,
      y,
      width: 300,
      height: 60,
      src: audioUrl,
      controls: true,
      autoplay: false
    };
    addElement(currentSlide, audio);
  };

  const insertWordArt = (text = 'WordArt', x = 100, y = 100) => {
    const wordArt = {
      type: 'wordart',
      x,
      y,
      text,
      width: 300,
      height: 100,
      fontSize: 48,
      fill: theme.colors[1] || '#1F4E79',
      style: 'bold-italic'
    };
    addElement(currentSlide, wordArt);
  };

  const insertEquation = (equation = 'x = y + z', x = 100, y = 100) => {
    const eq = {
      type: 'equation',
      x,
      y,
      equation,
      width: 200,
      height: 60,
      fontSize: 24,
      color: '#000000'
    };
    addElement(currentSlide, eq);
  };

  const insertSymbol = (symbol = '©', x = 100, y = 100) => {
    const sym = {
      type: 'symbol',
      x,
      y,
      symbol,
      fontSize: 48,
      color: '#000000'
    };
    addElement(currentSlide, sym);
  };

  const insertOnlinePicture = (url, x = 100, y = 100) => {
    const onlinePic = {
      type: 'image',
      x,
      y,
      width: 300,
      height: 200,
      src: url,
      alt: 'Online picture'
    };
    addElement(currentSlide, onlinePic);
  };

  const insertIcon = (iconName = 'star', x = 100, y = 100) => {
    const icon = {
      type: 'icon',
      x,
      y,
      iconName,
      size: 48,
      color: theme.colors[1] || '#1F4E79'
    };
    addElement(currentSlide, icon);
  };

  const insert3DModel = (modelUrl, x = 100, y = 100) => {
    const model3d = {
      type: '3dmodel',
      x,
      y,
      width: 200,
      height: 200,
      src: modelUrl,
      alt: '3D Model'
    };
    addElement(currentSlide, model3d);
  };

  const insertLink = (url, text = 'Link', x = 100, y = 100) => {
    const link = {
      type: 'link',
      x,
      y,
      text,
      url,
      fontSize: 16,
      color: '#0000FF'
    };
    addElement(currentSlide, link);
  };

  const insertAction = (actionType = 'hyperlink', target, x = 100, y = 100) => {
    const action = {
      type: 'action',
      x,
      y,
      actionType,
      target,
      width: 100,
      height: 50
    };
    addElement(currentSlide, action);
  };

  const insertDateTime = (format = 'MM/DD/YYYY', x = 100, y = 100) => {
    const now = new Date();
    const dateTime = {
      type: 'datetime',
      x,
      y,
      format,
      currentDate: now.toISOString(),
      fontSize: 14,
      color: '#000000'
    };
    addElement(currentSlide, dateTime);
  };

  const insertHeader_Footer = () => {
    const presentationId = localStorage.getItem('currentPresentationId') || 'default';
    const headerFooterData = {
      header: prompt('Enter header text:') || 'Header',
      footer: prompt('Enter footer text:') || 'Footer',
      pageNumbers: window.confirm('Add page numbers?'),
      dateTime: window.confirm('Add date and time?')
    };
    localStorage.setItem(`${presentationId}_headerFooter`, JSON.stringify(headerFooterData));
  };

  useEffect(() => {
    const interval = setInterval(() => {
      savePresentation();
    }, 30000);
    return () => clearInterval(interval);
  }, [slides, theme, slideSize]);

  const value = {
    // Slide management
    slides,
    currentSlide,
    setCurrentSlide,
    addSlide,
    deleteSlide,
    duplicateSlide,
    resetSlide,
    updateSlide,
    applyLayout,
    
    // Element management
    selectedElement,
    setSelectedElement,
    addElement,
    removeElement,
    updateElement,
    
    // Clipboard operations
    undo,
    redo,
    copy,
    paste,
    cutElement,
    copyElement,
    pasteElement,
    clipboard,
    
    // Format painter
    formatPainter,
    isFormatPainterActive,
    formatPainterFormat,
    
    // Theme management
    theme,
    applyTheme,
    customizeTheme,
    slideSize,
    setSlideSize,
    
    // Animation management
    animations,
    addAnimation,
    removeAnimation,
    setAnimationTiming,
    previewAnimation,
    
    // Slideshow management
    setSlideTransition,
    setSlideTiming,
    setupSlideshow,
    recordSlideshow,
    isRecording,
    
    // Save/Load functions
    savePresentation,
    saveAsPresentation,
    saveCopyPresentation,
    loadPresentation,
    exportPresentation,
    
    // Font and Style functions
    selectedFont,
    fontSize,
    fontStyle,
    changeFontFamily,
    changeFontSize,
    toggleBold,
    toggleItalic,
    toggleUnderline,
    toggleStrikethrough,
    changeTextColor,
    
    // Paragraph functions
    textAlignment,
    listType,
    indentLevel,
    setAlignment,
    toggleBulletList,
    toggleNumberedList,
    increaseIndent,
    decreaseIndent,
    
    // Insert functions
    insertTextBox,
    insertImage,
    insertShape,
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
    
    // File operations
    newPresentation,
    openPresentation,
    closePresentation,
    printPresentation,
    createPDF,
    createVideo,
    sharePresentation,
    
    textColor,
    setTextColor
  };

  return (
    <PresentationContext.Provider value={value}>
      {children}
    </PresentationContext.Provider>
  );
};