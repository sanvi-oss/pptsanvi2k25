import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import { usePresentation } from '../contexts/PresentationContext';
import Toolbar from '../components/Toolbar';
import Sidebar from '../components/Sidebar';
import SlideEditor from '../components/SlideEditor';
import LayoutSelector from '../components/LayoutSelector';
import FormatPanel from '../components/FormatPanel';
import DrawingTools from '../components/DrawingTools';
import EnhancedChartComponent from '../components/EnhancedChartComponent';
import AddInsPanel from '../components/AddInsPanel';
import SlideShow from '../components/SlideShow';
import KeyboardShortcuts from '../components/KeyboardShortcuts';
import RibbonTabs from '../components/RibbonTabs';
import StatusBar from '../components/StatusBar';
import QuickAccessToolbar from '../components/QuickAccessToolbar';

const PresentationEditor = () => {
  const { id } = useParams();
  const { user, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const [activeTab, setActiveTab] = useState('home');
  const [activePanel, setActivePanel] = useState(null);
  const [isSlideshow, setIsSlideshow] = useState(false);
  const [loading, setLoading] = useState(true);
  const { slides, currentSlide, addSlide, duplicateSlide, deleteSlide, loadPresentation } = usePresentation();

  useEffect(() => {
    const handleStartSlideshow = () => setIsSlideshow(true);
    const handleExitSlideshow = () => setIsSlideshow(false);

    window.addEventListener('startSlideshow', handleStartSlideshow);
    window.addEventListener('exitSlideshow', handleExitSlideshow);

    return () => {
      window.removeEventListener('startSlideshow', handleStartSlideshow);
      window.removeEventListener('exitSlideshow', handleExitSlideshow);
    };
  }, []);

  useEffect(() => {
    const loadPresentationData = async () => {
      if (id) {
        try {
          // Set the current presentation ID in localStorage so addSlide knows where to save
          localStorage.setItem('currentPresentationId', id);
          await loadPresentation(id);
        } catch (error) {
          console.error('Failed to load presentation:', error);
        }
      }
      setLoading(false);
    };
    
    loadPresentationData();
  }, [id, loadPresentation]);
  
  // Global keyboard shortcuts
  useEffect(() => {
    const handleGlobalKeyDown = (e) => {
      // Check if we're in an input field or editing mode
      const isInInput = e.target.matches('input, textarea, [contenteditable]');
      const isEditingElement = document.querySelector('[contenteditable="true"]') ||
                              document.querySelector('textarea:focus') ||
                              document.querySelector('input:focus');

      // Add new slide on Enter key (only when not editing)
      if (e.key === 'Enter' && !isInInput && !isEditingElement) {
        e.preventDefault();
        addSlide('Title and Content');
      }

      // Ctrl+Enter also adds slide
      if (e.ctrlKey && e.key === 'Enter') {
        e.preventDefault();
        addSlide('Title and Content');
      }

      if (e.key === 'F5') {
        e.preventDefault();
        setIsSlideshow(true);
      }

      if (e.ctrlKey && e.key === 'n') {
        e.preventDefault();
        addSlide('Title and Content');
      }

      if (e.ctrlKey && e.key === 'd') {
        e.preventDefault();
        duplicateSlide(currentSlide);
      }

      if (e.key === 'Delete' && e.target === document.body) {
        e.preventDefault();
        if (slides.length > 1) {
          deleteSlide(currentSlide);
        }
      }
    };

    document.addEventListener('keydown', handleGlobalKeyDown);
    return () => document.removeEventListener('keydown', handleGlobalKeyDown);
  }, [currentSlide, slides.length, addSlide, duplicateSlide, deleteSlide]);

  const renderRightPanel = () => {
    switch (activePanel) {
      case 'layout':
        return <LayoutSelector />;
      case 'format':
        return <FormatPanel />;
      case 'draw':
        return <DrawingTools />;
      case 'charts':
        return <EnhancedChartComponent />;
      case 'addins':
        return <AddInsPanel />;
      default:
        return null;
    }
  };

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col bg-gray-50 dark:bg-gray-900">
      <KeyboardShortcuts />
      
      <QuickAccessToolbar />
      
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 shadow-sm">
        <div className="flex items-center justify-between px-4 py-2">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">E</span>
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold text-gray-800 dark:text-white">
                  EtherXPPT
                </span>
                <span className="text-xs text-gray-500 dark:text-gray-400">Professional Edition</span>
              </div>
            </div>
            
            <nav className="flex items-center space-x-1">
              {[
                { id: 'file', label: 'File' },
                { id: 'home', label: 'Home' },
                { id: 'insert', label: 'Insert' },
                { id: 'design', label: 'Design' },
                { id: 'animations', label: 'Animations' },
                { id: 'slideshow', label: 'Slideshow' }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                    activeTab === tab.id
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
              title="Toggle Theme"
            >
              <span className="text-lg">{isDark ? '☀️' : '🌙'}</span>
            </button>
            
            <div className="flex items-center space-x-2 bg-gray-100 dark:bg-gray-700 rounded-lg px-3 py-2">
              <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-bold">
                  {(user?.email || 'U').charAt(0).toUpperCase()}
                </span>
              </div>
              <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
                {user?.email?.split('@')[0] || 'User'}
              </span>
              <button
                onClick={logout}
                className="p-1 rounded text-gray-400 hover:text-red-500 transition-colors"
                title="Logout"
              >
                <span className="text-sm">🚪</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <RibbonTabs 
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
        onStartSlideshow={() => setIsSlideshow(true)}
      />

      <div className="flex-1 flex overflow-hidden">
        <Sidebar />
        <SlideEditor key={`slide-${currentSlide}`} />
        {renderRightPanel()}
      </div>

      <StatusBar />

      <SlideShow 
        isActive={isSlideshow} 
        onExit={() => setIsSlideshow(false)} 
      />
    </div>
  );
};

export default PresentationEditor;