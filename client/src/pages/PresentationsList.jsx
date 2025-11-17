import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import presentationService from '../services/presentationService';
import '../styles/presentations.css';

const PresentationsList = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [presentations, setPresentations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('updatedAt');
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  useEffect(() => {
    fetchPresentations();
  }, []);

  const fetchPresentations = async () => {
    try {
      const response = await presentationService.getAllPresentations();
      if (response.success) {
        setPresentations(response.presentations);
      }
    } catch (error) {
      console.error('Failed to fetch presentations:', error);
    } finally {
      setLoading(false);
    }
  };

  const createNewPresentation = async () => {
    setCreating(true);
    try {
      const response = await presentationService.createPresentation({
        title: 'Untitled Presentation',
        slides: [{
          id: 1,
          title: 'Slide 1',
          content: 'Click to add content',
          background: '#ffffff',
          textColor: '#000000',
          layout: 'title-content',
          elements: []
        }]
      });
      if (response.success) {
        navigate(`/editor/${response.presentation.id}`);
      }
    } catch (error) {
      console.error('Failed to create presentation:', error);
    } finally {
      setCreating(false);
    }
  };

  const duplicatePresentation = async (id, e) => {
    e.stopPropagation();
    try {
      const response = await presentationService.duplicatePresentation(id);
      if (response.success) {
        fetchPresentations();
      }
    } catch (error) {
      console.error('Failed to duplicate presentation:', error);
    }
  };

  const deletePresentation = async (id, e) => {
    e.stopPropagation();
    try {
      const response = await presentationService.deletePresentation(id);
      if (response.success) {
        setPresentations(presentations.filter(p => p.id !== id));
        setDeleteConfirm(null);
      }
    } catch (error) {
      console.error('Failed to delete presentation:', error);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return 'Today';
    if (diffDays === 2) return 'Yesterday';
    if (diffDays <= 7) return `${diffDays - 1} days ago`;
    return date.toLocaleDateString();
  };

  const filteredPresentations = presentations
    .filter(p => p.title.toLowerCase().includes(searchTerm.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === 'title') return a.title.localeCompare(b.title);
      if (sortBy === 'createdAt') return new Date(b.createdAt) - new Date(a.createdAt);
      return new Date(b.updatedAt) - new Date(a.updatedAt);
    });

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">E</span>
              </div>
              <h1 className="text-xl font-bold text-gray-900">EtherXPPT</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-gray-700">Welcome, {user?.name || user?.email}</span>
              <button
                onClick={logout}
                className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-4 py-2 rounded-md transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          {/* Header */}
          <div className="mb-8 text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">EtherXPPT</h1>
            <p className="text-xl text-gray-600 mb-4">Professional Presentation Software</p>
            <p className="text-gray-500">Create stunning presentations with Microsoft PowerPoint-like features</p>
          </div>

          {/* Controls */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 space-y-4 sm:space-y-0">
            <div className="flex space-x-4">
              {/* Search */}
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search presentations..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
                <svg className="w-5 h-5 text-gray-400 absolute left-3 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>

              {/* Sort */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="updatedAt">Last Modified</option>
                <option value="title">Title</option>
                <option value="createdAt">Date Created</option>
              </select>
            </div>

            {/* Create New Button */}
            <button
              onClick={createNewPresentation}
              disabled={creating}
              className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
            >
              {creating ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  <span>Creating...</span>
                </>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  <span>Create New Presentation</span>
                </>
              )}
            </button>
          </div>

          {/* Quick Actions */}
          <div className="mb-6 grid grid-cols-1 md:grid-cols-4 gap-4">
            <button
              onClick={createNewPresentation}
              className="bg-blue-600 hover:bg-blue-700 text-white p-6 rounded-lg flex flex-col items-center space-y-2 transition-colors"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              <span className="font-medium">Blank Presentation</span>
            </button>
            
            <button className="bg-green-600 hover:bg-green-700 text-white p-6 rounded-lg flex flex-col items-center space-y-2 transition-colors">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <span className="font-medium">From Template</span>
            </button>
            
            <button className="bg-purple-600 hover:bg-purple-700 text-white p-6 rounded-lg flex flex-col items-center space-y-2 transition-colors">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
              <span className="font-medium">Import File</span>
            </button>
            
            <button className="bg-orange-600 hover:bg-orange-700 text-white p-6 rounded-lg flex flex-col items-center space-y-2 transition-colors">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
              </svg>
              <span className="font-medium">Collaborate</span>
            </button>
          </div>

          {/* Templates Section */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Featured Templates</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {[
                { name: 'Business Pitch', color: 'bg-blue-500', icon: '💼' },
                { name: 'Education', color: 'bg-green-500', icon: '🎓' },
                { name: 'Marketing', color: 'bg-purple-500', icon: '📈' },
                { name: 'Creative', color: 'bg-pink-500', icon: '🎨' },
                { name: 'Technology', color: 'bg-indigo-500', icon: '💻' },
                { name: 'Medical', color: 'bg-red-500', icon: '🏥' },
                { name: 'Finance', color: 'bg-yellow-500', icon: '💰' },
                { name: 'Travel', color: 'bg-teal-500', icon: '✈️' }
              ].map((template, index) => (
                <button
                  key={index}
                  onClick={createNewPresentation}
                  className={`${template.color} hover:opacity-90 text-white p-4 rounded-lg flex flex-col items-center space-y-2 transition-opacity`}
                >
                  <span className="text-2xl">{template.icon}</span>
                  <span className="text-sm font-medium">{template.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Recent Presentations */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Presentations</h3>
            {filteredPresentations.length === 0 ? (
              <div className="text-center py-12 bg-gray-50 rounded-lg">
                <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <h3 className="mt-2 text-sm font-medium text-gray-900">No presentations found</h3>
                <p className="mt-1 text-sm text-gray-500">
                  {searchTerm ? 'Try adjusting your search terms' : 'Get started by creating a new presentation.'}
                </p>
              </div>
            ) : (
              <div className="presentations-grid">
                {filteredPresentations.map((presentation) => (
                  <div
                    key={presentation.id}
                    className="presentation-card group"
                  >
                    {/* Thumbnail */}
                    <div 
                      className="presentation-thumbnail"
                      onClick={() => navigate(`/editor/${presentation.id}`)}
                    >
                      <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>

                    {/* Content */}
                    <div className="presentation-content">
                      <h3 
                        className="presentation-title"
                        onClick={() => navigate(`/editor/${presentation.id}`)}
                      >
                        {presentation.title}
                      </h3>
                      <p className="presentation-meta">
                        {presentation.slides?.length || 0} slides
                      </p>
                      <p className="presentation-date">
                        Updated {formatDate(presentation.updatedAt)}
                      </p>
                    </div>

                    {/* Action Buttons */}
                    <div className="presentation-actions">
                      <button
                        onClick={(e) => duplicatePresentation(presentation.id, e)}
                        className="action-button"
                        title="Duplicate"
                      >
                        <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                        </svg>
                      </button>
                      
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setDeleteConfirm(presentation.id);
                        }}
                        className="action-button delete"
                        title="Delete"
                      >
                        <svg className="w-4 h-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>

                    {/* Delete Confirmation */}
                    {deleteConfirm === presentation.id && (
                      <div className="delete-confirmation">
                        <div className="delete-modal">
                          <p>Delete this presentation?</p>
                          <div className="delete-buttons">
                            <button
                              onClick={(e) => deletePresentation(presentation.id, e)}
                              className="delete-button confirm"
                            >
                              Delete
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setDeleteConfirm(null);
                              }}
                              className="delete-button cancel"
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

          {/* PowerPoint Features Showcase */}
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">🚀 PowerPoint Features Available</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                  <span className="text-2xl">📝</span>
                </div>
                <h4 className="font-medium text-gray-900">Rich Text Editing</h4>
                <p className="text-sm text-gray-600">Fonts, colors, formatting</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                  <span className="text-2xl">🎨</span>
                </div>
                <h4 className="font-medium text-gray-900">Design Themes</h4>
                <p className="text-sm text-gray-600">Professional templates</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                  <span className="text-2xl">✨</span>
                </div>
                <h4 className="font-medium text-gray-900">Animations</h4>
                <p className="text-sm text-gray-600">Slide transitions & effects</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                  <span className="text-2xl">📊</span>
                </div>
                <h4 className="font-medium text-gray-900">Charts & Media</h4>
                <p className="text-sm text-gray-600">Images, videos, graphs</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                  <span className="text-2xl">🎬</span>
                </div>
                <h4 className="font-medium text-gray-900">Slideshow Mode</h4>
                <p className="text-sm text-gray-600">Full-screen presentations</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                  <span className="text-2xl">🤝</span>
                </div>
                <h4 className="font-medium text-gray-900">Collaboration</h4>
                <p className="text-sm text-gray-600">Real-time editing</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                  <span className="text-2xl">💾</span>
                </div>
                <h4 className="font-medium text-gray-900">Auto-Save</h4>
                <p className="text-sm text-gray-600">Never lose your work</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                  <span className="text-2xl">📤</span>
                </div>
                <h4 className="font-medium text-gray-900">Export Options</h4>
                <p className="text-sm text-gray-600">PDF, images, video</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PresentationsList;