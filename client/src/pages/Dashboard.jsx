import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Dashboard = () => {
  const [presentations, setPresentations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [creating, setCreating] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('recent');
  const [favorites, setFavorites] = useState([]);
  const [recentPresentations, setRecentPresentations] = useState([]);
  const [recentTemplates, setRecentTemplates] = useState([]);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [editingTitle, setEditingTitle] = useState(null);
  const [newTitle, setNewTitle] = useState('');
  const [sortBy, setSortBy] = useState('modified'); // modified, created, name, size
  const [sortOrder, setSortOrder] = useState('desc'); // asc, desc

  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // Microsoft PowerPoint Templates organized by categories
  const templateCategories = [
    {
      id: 'blank',
      name: 'Blank Presentation',
      templates: [
        {
          id: 'blank-1',
          name: 'Blank Presentation',
          thumbnail: '📄',
          description: 'Start with a blank presentation',
          slides: [
            { type: 'title', content: { title: 'Presentation Title', subtitle: 'Subtitle' } }
          ]
        }
      ]
    },
    {
      id: 'office',
      name: 'Office',
      templates: [
        {
          id: 'office-1',
          name: 'Ion (Light)',
          thumbnail: '💎',
          description: 'Modern and minimalist design',
          slides: [
            { type: 'title', content: { title: 'Ion', subtitle: 'Presentation Title' } },
            { type: 'content', content: { title: 'Content Slide', text: 'Your content here' } }
          ]
        },
        {
          id: 'office-2',
          name: 'Ion (Dark)',
          thumbnail: '🌙',
          description: 'Dark modern design',
          slides: [
            { type: 'title', content: { title: 'Ion Dark', subtitle: 'Presentation Title' } }
          ]
        },
        {
          id: 'office-3',
          name: 'Facet',
          thumbnail: '🎭',
          description: 'Creative and colorful design',
          slides: [
            { type: 'title', content: { title: 'Facet', subtitle: 'Creative Design' } }
          ]
        },
        {
          id: 'office-4',
          name: 'Dividend',
          thumbnail: '📊',
          description: 'Professional business template',
          slides: [
            { type: 'title', content: { title: 'Dividend', subtitle: 'Financial Presentation' } },
            { type: 'content', content: { title: 'Financial Data', text: 'Present your data' } }
          ]
        },
        {
          id: 'office-5',
          name: 'Frame',
          thumbnail: '🖼️',
          description: 'Creative frame layout',
          slides: [
            { type: 'title', content: { title: 'Frame', subtitle: 'Creative Presentation' } }
          ]
        },
        {
          id: 'office-6',
          name: 'Slipstream',
          thumbnail: '🚀',
          description: 'Modern tech presentation',
          slides: [
            { type: 'title', content: { title: 'Slipstream', subtitle: 'Technology' } }
          ]
        },
        {
          id: 'office-7',
          name: 'Basis',
          thumbnail: '📈',
          description: 'Clean and professional',
          slides: [
            { type: 'title', content: { title: 'Basis', subtitle: 'Professional Layout' } }
          ]
        },
        {
          id: 'office-8',
          name: 'Integral',
          thumbnail: '📐',
          description: 'Geometric and structured',
          slides: [
            { type: 'title', content: { title: 'Integral', subtitle: 'Structured Design' } }
          ]
        }
      ]
    },
    {
      id: 'business',
      name: 'Business',
      templates: [
        {
          id: 'business-1',
          name: 'Executive Summary',
          thumbnail: '📋',
          description: 'Professional executive presentation',
          slides: [
            { type: 'title', content: { title: 'Executive Summary', subtitle: 'Business Overview' } }
          ]
        },
        {
          id: 'business-2',
          name: 'Corporate',
          thumbnail: '🏢',
          description: 'Corporate business template',
          slides: [
            { type: 'title', content: { title: 'Corporate', subtitle: 'Business Presentation' } }
          ]
        },
        {
          id: 'business-3',
          name: 'Financial',
          thumbnail: '💰',
          description: 'Financial reports and analysis',
          slides: [
            { type: 'title', content: { title: 'Financial Report', subtitle: 'Q4 Results' } }
          ]
        }
      ]
    },
    {
      id: 'education',
      name: 'Education',
      templates: [
        {
          id: 'education-1',
          name: 'Academic',
          thumbnail: '🎓',
          description: 'Academic and educational content',
          slides: [
            { type: 'title', content: { title: 'Academic Presentation', subtitle: 'Course Title' } }
          ]
        },
        {
          id: 'education-2',
          name: 'Classroom',
          thumbnail: '🏫',
          description: 'Classroom presentations',
          slides: [
            { type: 'title', content: { title: 'Classroom', subtitle: 'Lesson Plan' } }
          ]
        }
      ]
    },
    {
      id: 'personal',
      name: 'Personal',
      templates: [
        {
          id: 'personal-1',
          name: 'Portfolio',
          thumbnail: '🎨',
          description: 'Personal portfolio showcase',
          slides: [
            { type: 'title', content: { title: 'Portfolio', subtitle: 'My Work' } }
          ]
        },
        {
          id: 'personal-2',
          name: 'Resume',
          thumbnail: '📄',
          description: 'Professional resume presentation',
          slides: [
            { type: 'title', content: { title: 'Resume', subtitle: 'Professional Summary' } }
          ]
        }
      ]
    }
  ];

  // Flatten templates for modal display
  const templates = templateCategories.flatMap(category =>
    category.templates.map(template => ({
      ...template,
      category: category.name
    }))
  );

  // Sample presentations data
  const samplePresentations = [
    {
      _id: 'sample-1',
      title: 'Q4 Sales Report',
      slides: [{ type: 'title', content: { title: 'Q4 Sales Report', subtitle: 'Year End Analysis' } }],
      createdAt: new Date(Date.now() - 86400000).toISOString(),
      updatedAt: new Date(Date.now() - 3600000).toISOString(),
      views: 142
    },
    {
      _id: 'sample-2',
      title: 'Company Strategy 2025',
      slides: [{ type: 'title', content: { title: 'Strategy', subtitle: 'Strategic Planning' } }],
      createdAt: new Date(Date.now() - 172800000).toISOString(),
      updatedAt: new Date(Date.now() - 7200000).toISOString(),
      views: 89
    },
    {
      _id: 'sample-3',
      title: 'Product Launch',
      slides: [{ type: 'title', content: { title: 'Launch', subtitle: 'New Product' } }],
      createdAt: new Date(Date.now() - 259200000).toISOString(),
      updatedAt: new Date(Date.now() - 10800000).toISOString(),
      views: 256
    },
    {
      _id: 'sample-4',
      title: 'Marketing Analysis',
      slides: [{ type: 'title', content: { title: 'Marketing', subtitle: 'Analysis Report' } }],
      createdAt: new Date(Date.now() - 345600000).toISOString(),
      updatedAt: new Date(Date.now() - 86400000).toISOString(),
      views: 67
    }
  ];

  useEffect(() => {
    const timer = setTimeout(() => {
      const savedPresentations = localStorage.getItem('etherxppt_presentations');
      if (savedPresentations) {
        try {
          setPresentations(JSON.parse(savedPresentations));
        } catch (e) {
          setPresentations(samplePresentations);
          localStorage.setItem('etherxppt_presentations', JSON.stringify(samplePresentations));
        }
      } else {
        setPresentations(samplePresentations);
        localStorage.setItem('etherxppt_presentations', JSON.stringify(samplePresentations));
      }

      const savedFavorites = localStorage.getItem('etherxppt_favorites');
      if (savedFavorites) {
        setFavorites(JSON.parse(savedFavorites));
      }

      const savedRecent = localStorage.getItem('etherxppt_recent');
      if (savedRecent) {
        setRecentPresentations(JSON.parse(savedRecent));
      } else {
        const recentIds = samplePresentations.slice(0, 2).map(p => p._id);
        setRecentPresentations(recentIds);
        localStorage.setItem('etherxppt_recent', JSON.stringify(recentIds));
      }

      const savedRecentTemplates = localStorage.getItem('etherxppt_recent_templates');
      if (savedRecentTemplates) {
        setRecentTemplates(JSON.parse(savedRecentTemplates));
      }

      setLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  const createNewPresentation = () => {
    setCreating(true);
    setTimeout(() => {
      const newId = `ppt-${Date.now()}`;
      
      // Format slides properly for editor
      const formattedSlides = [
        {
          id: Date.now(),
          title: 'Untitled Presentation',
          content: 'Click to add subtitle',
          background: '#ffffff',
          textColor: '#000000',
          layout: 'title',
          elements: [],
          animations: [],
          transition: { type: 'none', duration: 0 },
          timing: { advance: 'click', duration: null }
        }
      ];

      const newPresentation = {
        _id: newId,
        title: 'Untitled Presentation',
        slides: formattedSlides,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        views: 0
      };

      // Save presentation data
      const updatedPresentations = [newPresentation, ...presentations];
      setPresentations(updatedPresentations);
      localStorage.setItem('etherxppt_presentations', JSON.stringify(updatedPresentations));

      // Also save to the format expected by PresentationContext
      const presentationData = {
        title: 'Untitled Presentation',
        slides: formattedSlides,
        theme: {
          name: 'Office',
          colors: ['#FFFFFF', '#1F4E79', '#0F2027'],
          fonts: { heading: 'Calibri Light', body: 'Calibri' }
        },
        slideSize: { width: 1920, height: 1080 }
      };
      localStorage.setItem(`presentation_${newId}`, JSON.stringify(presentationData));

      addToRecent(newId);
      setCreating(false);
      navigate(`/editor/${newId}`);
    }, 500);
  };

  const createFromTemplate = (template) => {
    const newId = `ppt-${Date.now()}`;

    // Convert template slides to the format expected by PresentationContext
    const formattedSlides = template.slides.map((slide, index) => ({
      id: Date.now() + index,
      title: slide.content?.title || `Slide ${index + 1}`,
      content: slide.content?.subtitle || slide.content?.text || 'Click to add content',
      background: '#ffffff',
      textColor: '#000000',
      layout: slide.type === 'title' ? 'title' : 'title-content',
      elements: [],
      animations: [],
      transition: { type: 'none', duration: 0 },
      timing: { advance: 'click', duration: null }
    }));

    const newPresentation = {
      _id: newId,
      title: template.name,
      slides: formattedSlides,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      views: 0
    };

    const updatedPresentations = [newPresentation, ...presentations];
    setPresentations(updatedPresentations);
    localStorage.setItem('etherxppt_presentations', JSON.stringify(updatedPresentations));

    // Also save to the format expected by PresentationContext
    const presentationData = {
      title: template.name,
      slides: formattedSlides,
      theme: {
        name: 'Office',
        colors: ['#FFFFFF', '#1F4E79', '#0F2027'],
        fonts: { heading: 'Calibri Light', body: 'Calibri' }
      },
      slideSize: { width: 1920, height: 1080 }
    };
    localStorage.setItem(`presentation_${newId}`, JSON.stringify(presentationData));

    addToRecent(newId);
    addToTemplateHistory(template.id);
    navigate(`/editor/${newId}`);
  };

  const addToRecent = (presentationId) => {
    const updatedRecent = [presentationId, ...recentPresentations.filter(id => id !== presentationId)].slice(0, 10);
    setRecentPresentations(updatedRecent);
    localStorage.setItem('etherxppt_recent', JSON.stringify(updatedRecent));
  };

  const addToTemplateHistory = (templateId) => {
    const updatedRecentTemplates = [templateId, ...recentTemplates.filter(id => id !== templateId)].slice(0, 10);
    setRecentTemplates(updatedRecentTemplates);
    localStorage.setItem('etherxppt_recent_templates', JSON.stringify(updatedRecentTemplates));
  };

  const toggleFavorite = (presentationId, e) => {
    e.stopPropagation();
    const updatedFavorites = favorites.includes(presentationId)
      ? favorites.filter(id => id !== presentationId)
      : [...favorites, presentationId];
    setFavorites(updatedFavorites);
    localStorage.setItem('etherxppt_favorites', JSON.stringify(updatedFavorites));
  };

  const openPresentation = (presentationId) => {
    addToRecent(presentationId);
    navigate(`/editor/${presentationId}`);
  };

  const deletePresentation = (presentationId, e) => {
    e.stopPropagation();
    const updatedPresentations = presentations.filter(p => p._id !== presentationId);
    setPresentations(updatedPresentations);
    localStorage.setItem('etherxppt_presentations', JSON.stringify(updatedPresentations));
    setDeleteConfirm(null);
  };

  const saveRename = (presentationId) => {
    if (newTitle.trim()) {
      const updatedPresentations = presentations.map(p =>
        p._id === presentationId
          ? { ...p, title: newTitle.trim(), updatedAt: new Date().toISOString() }
          : p
      );
      setPresentations(updatedPresentations);
      localStorage.setItem('etherxppt_presentations', JSON.stringify(updatedPresentations));
    }
    setEditingTitle(null);
    setNewTitle('');
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getFilteredPresentations = () => {
    let filtered = presentations;

    if (selectedCategory === 'recent') {
      filtered = presentations
        .filter(p => recentPresentations.includes(p._id))
        .sort((a, b) => recentPresentations.indexOf(a._id) - recentPresentations.indexOf(b._id));
    } else if (selectedCategory === 'favorites') {
      filtered = presentations.filter(p => favorites.includes(p._id));
    } else {
      filtered = presentations.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
    }

    if (searchTerm) {
      filtered = filtered.filter(p => p.title.toLowerCase().includes(searchTerm.toLowerCase()));
    }

    // Apply sorting
    filtered = filtered.sort((a, b) => {
      let aValue, bValue;
      switch (sortBy) {
        case 'created':
          aValue = new Date(a.createdAt);
          bValue = new Date(b.createdAt);
          break;
        case 'name':
          aValue = a.title.toLowerCase();
          bValue = b.title.toLowerCase();
          break;
        case 'size':
          aValue = a.slides?.length || 0;
          bValue = b.slides?.length || 0;
          break;
        case 'modified':
        default:
          aValue = new Date(a.updatedAt);
          bValue = new Date(b.updatedAt);
          break;
      }

      if (sortOrder === 'asc') {
        return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
      } else {
        return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
      }
    });

    return filtered;
  };

  const getFilteredTemplates = () => {
    const category = templateCategories.find(cat => cat.id === selectedCategory);
    if (!category) return [];

    let filtered = category.templates;

    if (searchTerm) {
      filtered = filtered.filter(template =>
        template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        template.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return filtered;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">Please log in to continue.</p>
          <button
            onClick={() => navigate('/login')}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded"
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  const filteredPresentations = getFilteredPresentations();

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-blue-600 border-b border-blue-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-3">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white rounded flex items-center justify-center">
                <span className="text-blue-600 font-bold text-lg">E</span>
              </div>
              <span className="text-2xl font-bold text-white">EtherXPPT</span>
            </div>

            <div className="flex-1 max-w-xl mx-8">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search templates and presentations..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-4 py-2 pl-10 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-300 bg-white"
                />
                <svg className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <span className="text-sm text-white">
                Welcome, <span className="font-semibold">{user?.name || 'User'}</span>
              </span>
              <button
                onClick={logout}
                className="px-4 py-2 text-sm text-white hover:bg-blue-700 rounded transition"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="w-64 bg-gray-50 border-r border-gray-200 overflow-y-auto">
          <div className="p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Categories</h2>
            <div className="space-y-2">
              {templateCategories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`w-full text-left px-4 py-3 rounded-lg transition font-medium ${
                    selectedCategory === category.id
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category.name}
                </button>
              ))}
              <div className="border-t border-gray-200 my-4"></div>
              <button
                onClick={() => setSelectedCategory('recent')}
                className={`w-full text-left px-4 py-3 rounded-lg transition font-medium ${
                  selectedCategory === 'recent'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-gray-700 hover:bg-gray-200'
                }`}
              >
                Recent
              </button>
              <button
                onClick={() => setSelectedCategory('favorites')}
                className={`w-full text-left px-4 py-3 rounded-lg transition font-medium ${
                  selectedCategory === 'favorites'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-gray-700 hover:bg-gray-200'
                }`}
              >
                Favorites
              </button>
              <button
                onClick={() => setSelectedCategory('history')}
                className={`w-full text-left px-4 py-3 rounded-lg transition font-medium ${
                  selectedCategory === 'history'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-gray-700 hover:bg-gray-200'
                }`}
              >
                History
              </button>
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <div className="flex-1 overflow-y-auto bg-gray-50">
          <div className="p-8">
            {selectedCategory === 'blank' && (
              <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-4">Blank Presentation</h1>
                <p className="text-gray-600 mb-6">Start with a blank presentation and add your own content.</p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {getFilteredTemplates().map((template) => (
                    <div
                      key={template.id}
                      onClick={() => createFromTemplate(template)}
                      className="bg-white border-2 border-blue-300 rounded-lg overflow-hidden hover:shadow-xl hover:border-blue-400 transition-all duration-200 cursor-pointer group"
                    >
                      <div className="bg-gradient-to-br from-blue-50 to-blue-100 h-48 flex items-center justify-center text-6xl group-hover:from-blue-100 group-hover:to-blue-200 transition-all duration-200">
                        {template.thumbnail}
                      </div>
                      <div className="p-4">
                        <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-blue-700 transition-colors">{template.name}</h3>
                        <p className="text-sm text-gray-600">{template.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {selectedCategory === 'recent' && (
              <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-4">Recent Presentations</h1>
                {filteredPresentations.length === 0 ? (
                  <div className="text-center py-16">
                    <svg className="mx-auto h-12 w-12 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <h3 className="text-lg font-medium text-gray-900 mb-1">No recent presentations</h3>
                    <p className="text-gray-500">Your recently opened presentations will appear here.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {filteredPresentations.map((presentation) => (
                      <div
                        key={presentation._id}
                        className="bg-white rounded-lg shadow-sm hover:shadow-lg transition cursor-pointer group relative"
                        onClick={() => openPresentation(presentation._id)}
                      >
                        {/* Thumbnail */}
                        <div className="bg-gradient-to-br from-gray-200 to-gray-300 rounded-t-lg h-40 flex items-center justify-center relative">
                          <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>

                          {/* Favorite Button */}
                          <button
                            onClick={(e) => toggleFavorite(presentation._id, e)}
                            className="absolute top-2 right-2 p-2 bg-white rounded-full shadow-md hover:shadow-lg transition opacity-0 group-hover:opacity-100"
                          >
                            <svg
                              className={`w-5 h-5 ${
                                favorites.includes(presentation._id) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-400'
                              }`}
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
                              />
                            </svg>
                          </button>
                        </div>

                        {/* Content */}
                        <div className="p-4">
                          {editingTitle === presentation._id ? (
                            <input
                              type="text"
                              value={newTitle}
                              onChange={(e) => setNewTitle(e.target.value)}
                              onKeyPress={(e) => {
                                if (e.key === 'Enter') saveRename(presentation._id);
                              }}
                              onBlur={() => saveRename(presentation._id)}
                              className="w-full px-2 py-1 border border-blue-400 rounded focus:outline-none"
                              autoFocus
                              onClick={(e) => e.stopPropagation()}
                            />
                          ) : (
                            <h3 className="font-medium text-gray-900 truncate mb-2 group-hover:text-blue-600">
                              {presentation.title}
                            </h3>
                          )}
                          <p className="text-xs text-gray-500 mb-2">{presentation.slides?.length || 0} slides</p>
                          <p className="text-xs text-gray-400">{formatDate(presentation.updatedAt)}</p>
                          <p className="text-xs text-gray-400 mt-1">{presentation.views || 0} views</p>
                        </div>

                        {/* Actions */}
                        <div className="border-t border-gray-200 px-4 py-3 opacity-0 group-hover:opacity-100 transition">
                          <div className="flex items-center justify-between">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setEditingTitle(presentation._id);
                                setNewTitle(presentation.title);
                              }}
                              className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                            >
                              Rename
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setDeleteConfirm(presentation._id);
                              }}
                              className="text-sm text-red-600 hover:text-red-700 font-medium"
                            >
                              Delete
                            </button>
                          </div>
                        </div>

                        {/* Delete Confirmation */}
                        {deleteConfirm === presentation._id && (
                          <div className="absolute inset-0 bg-black bg-opacity-50 rounded-lg flex items-center justify-center z-10">
                            <div className="bg-white p-4 rounded shadow-lg">
                              <p className="text-sm text-gray-700 mb-4">Delete this presentation?</p>
                              <div className="flex space-x-3">
                                <button
                                  onClick={(e) => deletePresentation(presentation._id, e)}
                                  className="px-4 py-2 bg-red-600 text-white text-sm rounded hover:bg-red-700"
                                >
                                  Delete
                                </button>
                                <button
                                  onClick={() => setDeleteConfirm(null)}
                                  className="px-4 py-2 bg-gray-300 text-gray-700 text-sm rounded hover:bg-gray-400"
                                >
                                  Cancel
                                </button>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {selectedCategory === 'favorites' && (
              <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-4">Favorite Presentations</h1>
                {presentations.filter(p => favorites.includes(p._id)).length === 0 ? (
                  <div className="text-center py-16">
                    <svg className="mx-auto h-12 w-12 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                    </svg>
                    <h3 className="text-lg font-medium text-gray-900 mb-1">No favorite presentations</h3>
                    <p className="text-gray-500">Star presentations to add them to your favorites.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {presentations.filter(p => favorites.includes(p._id)).map((presentation) => (
                      <div
                        key={presentation._id}
                        className="bg-white rounded-lg shadow-sm hover:shadow-lg transition cursor-pointer group relative"
                        onClick={() => openPresentation(presentation._id)}
                      >
                        <div className="bg-gradient-to-br from-gray-200 to-gray-300 rounded-t-lg h-40 flex items-center justify-center relative">
                          <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                          {/* Favorite Button */}
                          <button
                            onClick={(e) => toggleFavorite(presentation._id, e)}
                            className="absolute top-2 right-2 p-2 bg-white rounded-full shadow-md hover:shadow-lg transition opacity-0 group-hover:opacity-100"
                          >
                            <svg
                              className={`w-5 h-5 ${
                                favorites.includes(presentation._id) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-400'
                              }`}
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
                              />
                            </svg>
                          </button>
                        </div>
                        <div className="p-4">
                          <h3 className="font-medium text-gray-900 truncate mb-2 group-hover:text-blue-600">
                            {presentation.title}
                          </h3>
                          <p className="text-xs text-gray-500 mb-2">{presentation.slides?.length || 0} slides</p>
                          <p className="text-xs text-gray-400">{formatDate(presentation.updatedAt)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {selectedCategory === 'history' && (
              <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-4">Recently Used Templates</h1>
                {recentTemplates.length === 0 ? (
                  <div className="text-center py-16">
                    <svg className="mx-auto h-12 w-12 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <h3 className="text-lg font-medium text-gray-900 mb-1">No template history</h3>
                    <p className="text-gray-500">Templates you use will appear here for quick access.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {recentTemplates.map((templateId) => {
                      const template = templates.find(t => t.id === templateId);
                      if (!template) return null;
                      return (
                        <div
                          key={template.id}
                          onClick={() => createFromTemplate(template)}
                          className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-xl hover:border-blue-300 transition-all duration-200 cursor-pointer group"
                        >
                          <div className="bg-gradient-to-br from-gray-50 to-gray-100 h-32 flex items-center justify-center text-4xl group-hover:from-blue-50 group-hover:to-blue-100 transition-all duration-200">
                            {template.thumbnail}
                          </div>
                          <div className="p-4">
                            <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-blue-700 transition-colors">{template.name}</h3>
                            <p className="text-xs text-gray-500 mb-2">{template.category}</p>
                            <p className="text-sm text-gray-600">{template.description}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {templateCategories.find(cat => cat.id === selectedCategory) && (
              <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-4">
                  {templateCategories.find(cat => cat.id === selectedCategory).name} Templates
                </h1>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {getFilteredTemplates().map((template) => (
                    <div
                      key={template.id}
                      onClick={() => createFromTemplate(template)}
                      className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-xl hover:border-blue-300 transition-all duration-200 cursor-pointer group"
                    >
                      <div className="bg-gradient-to-br from-gray-50 to-gray-100 h-32 flex items-center justify-center text-4xl group-hover:from-blue-50 group-hover:to-blue-100 transition-all duration-200">
                        {template.thumbnail}
                      </div>
                      <div className="p-4">
                        <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-blue-700 transition-colors">{template.name}</h3>
                        <p className="text-xs text-gray-500 mb-2">{template.category}</p>
                        <p className="text-sm text-gray-600">{template.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

    </div>
  );
};

export default Dashboard;