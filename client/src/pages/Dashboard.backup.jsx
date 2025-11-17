// BACKUP OF WORKING DASHBOARD - DO NOT DELETE
// This is a backup copy of your fully functional dashboard
// Created on: ${new Date().toISOString()}

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Dashboard = () => {
  const [presentations, setPresentations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('updatedAt');
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [error, setError] = useState(null);
  const [editingTitle, setEditingTitle] = useState(null);
  const [newTitle, setNewTitle] = useState('');
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // Sample presentations data
  const samplePresentations = [
    {
      _id: 'sample-1',
      title: 'Welcome to EtherXPPT',
      slides: [
        { type: 'title', content: { title: 'Welcome to EtherXPPT', subtitle: 'Your presentation journey starts here' } },
        { type: 'content', content: { title: 'Features', text: 'Create amazing presentations with our tools' } }
      ],
      createdAt: new Date(Date.now() - 86400000).toISOString(), // 1 day ago
      updatedAt: new Date(Date.now() - 3600000).toISOString() // 1 hour ago
    },
    {
      _id: 'sample-2',
      title: 'Business Proposal Template',
      slides: [
        { type: 'title', content: { title: 'Business Proposal', subtitle: 'Professional template' } },
        { type: 'content', content: { title: 'Executive Summary', text: 'Your business overview' } },
        { type: 'content', content: { title: 'Market Analysis', text: 'Industry insights' } }
      ],
      createdAt: new Date(Date.now() - 172800000).toISOString(), // 2 days ago
      updatedAt: new Date(Date.now() - 7200000).toISOString() // 2 hours ago
    },
    {
      _id: 'sample-3',
      title: 'Project Status Report',
      slides: [
        { type: 'title', content: { title: 'Project Status', subtitle: 'Monthly update' } },
        { type: 'content', content: { title: 'Progress Overview', text: 'Current achievements' } }
      ],
      createdAt: new Date(Date.now() - 259200000).toISOString(), // 3 days ago
      updatedAt: new Date(Date.now() - 10800000).toISOString() // 3 hours ago
    }
  ];

  useEffect(() => {
    // Simulate loading and set sample data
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
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const savePresentationsToStorage = (newPresentations) => {
    localStorage.setItem('etherxppt_presentations', JSON.stringify(newPresentations));
  };

  const createNewPresentation = () => {
    setCreating(true);
    
    setTimeout(() => {
      const newId = `ppt-${Date.now()}`;
      const newPresentation = {
        _id: newId,
        title: 'Untitled Presentation',
        slides: [{
          type: 'title',
          content: {
            title: 'Untitled Presentation',
            subtitle: 'Click to start editing'
          },
          background: { type: 'solid', color: '#ffffff' }
        }],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      
      const updatedPresentations = [newPresentation, ...presentations];
      setPresentations(updatedPresentations);
      savePresentationsToStorage(updatedPresentations);
      setCreating(false);
      navigate(`/editor/${newId}`);
    }, 500);
  };

  const duplicatePresentation = (presentationId, e) => {
    e.stopPropagation();
    const originalPresentation = presentations.find(p => p._id === presentationId);
    if (originalPresentation) {
      const duplicatedPresentation = {
        ...originalPresentation,
        _id: `ppt-${Date.now()}`,
        title: `${originalPresentation.title} (Copy)`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      
      const updatedPresentations = [duplicatedPresentation, ...presentations];
      setPresentations(updatedPresentations);
      savePresentationsToStorage(updatedPresentations);
    }
  };

  const deletePresentation = (presentationId, e) => {
    e.stopPropagation();
    const updatedPresentations = presentations.filter(p => p._id !== presentationId);
    setPresentations(updatedPresentations);
    savePresentationsToStorage(updatedPresentations);
    setDeleteConfirm(null);
  };

  const startRenaming = (presentationId, currentTitle, e) => {
    e.stopPropagation();
    setEditingTitle(presentationId);
    setNewTitle(currentTitle);
  };

  const saveRename = (presentationId) => {
    if (newTitle.trim()) {
      const updatedPresentations = presentations.map(p => 
        p._id === presentationId 
          ? { ...p, title: newTitle.trim(), updatedAt: new Date().toISOString() }
          : p
      );
      setPresentations(updatedPresentations);
      savePresentationsToStorage(updatedPresentations);
    }
    setEditingTitle(null);
    setNewTitle('');
  };

  const cancelRename = () => {
    setEditingTitle(null);
    setNewTitle('');
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const filteredPresentations = presentations
    .filter(presentation => 
      presentation.title.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      switch (sortBy) {
        case 'title':
          return a.title.localeCompare(b.title);
        case 'createdAt':
          return new Date(b.createdAt) - new Date(a.createdAt);
        case 'updatedAt':
        default:
          return new Date(b.updatedAt) - new Date(a.updatedAt);
      }
    });

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your presentations...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">Please log in to access your presentations.</p>
          <button 
            onClick={() => navigate('/login')}
            className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-2 rounded-lg"
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-bold text-gray-900">EtherXppt</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-gray-700">
                Welcome, {user?.name || 'User'}
                <span className="ml-2 px-2 py-1 bg-accent-gold text-primary-dark text-xs rounded-full font-medium">EtherXPPT</span>
              </span>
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
          <div className="mb-8">
            <div className="flex justify-between items-start">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">My Presentations</h2>
                <p className="text-gray-600">Create and manage your presentations</p>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-primary-600">{presentations.length}</div>
                <div className="text-sm text-gray-500">Total Presentations</div>
              </div>
            </div>
            {error && (
              <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-red-700 text-sm">{error}</p>
              </div>
            )}
            <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-blue-700 text-sm">
                <span className="font-medium">💡 Tip:</span> Your presentations are automatically saved locally. Click on any presentation to start editing!
              </p>
            </div>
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

          {/* Presentations Grid */}
          {filteredPresentations.length === 0 ? (
            <div className="text-center py-12">
              <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <h3 className="mt-2 text-sm font-medium text-gray-900">No presentations found</h3>
              <p className="mt-1 text-sm text-gray-500">
                {searchTerm ? 'Try adjusting your search terms' : 'Get started by creating a new presentation.'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredPresentations.map((presentation) => (
                <div
                  key={presentation._id}
                  className="bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow group relative"
                >
                  {/* Thumbnail */}
                  <div 
                    className="bg-gray-100 rounded-t-lg h-32 flex items-center justify-center cursor-pointer"
                    onClick={() => navigate(`/editor/${presentation._id}`)}
                  >
                    <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>

                  {/* Content */}
                  <div className="p-4">
                    {editingTitle === presentation._id ? (
                      <div className="flex items-center space-x-2">
                        <input
                          type="text"
                          value={newTitle}
                          onChange={(e) => setNewTitle(e.target.value)}
                          onKeyPress={(e) => {
                            if (e.key === 'Enter') saveRename(presentation._id);
                            if (e.key === 'Escape') cancelRename();
                          }}
                          onBlur={() => saveRename(presentation._id)}
                          className="flex-1 px-2 py-1 text-sm border border-primary-300 rounded focus:outline-none focus:ring-2 focus:ring-primary-500"
                          autoFocus
                        />
                      </div>
                    ) : (
                      <h3 
                        className="font-medium text-gray-900 truncate cursor-pointer hover:text-primary-600"
                        onClick={() => navigate(`/editor/${presentation._id}`)}
                        onDoubleClick={(e) => startRenaming(presentation._id, presentation.title, e)}
                        title="Double-click to rename"
                      >
                        {presentation.title}
                      </h3>
                    )}
                    <p className="text-sm text-gray-500 mt-1">
                      {presentation.slides?.length || 0} slides
                    </p>
                    <p className="text-xs text-gray-400 mt-2">
                      Updated {formatDate(presentation.updatedAt)}
                    </p>
                  </div>

                  {/* Action Buttons */}
                  <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex space-x-1">
                    <button
                      onClick={(e) => startRenaming(presentation._id, presentation.title, e)}
                      className="bg-white p-1 rounded shadow-sm hover:bg-blue-50 transition-colors"
                      title="Rename"
                    >
                      <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                    </button>
                    
                    <button
                      onClick={(e) => duplicatePresentation(presentation._id, e)}
                      className="bg-white p-1 rounded shadow-sm hover:bg-green-50 transition-colors"
                      title="Duplicate"
                    >
                      <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                    </button>
                    
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setDeleteConfirm(presentation._id);
                      }}
                      className="bg-white p-1 rounded shadow-sm hover:bg-red-50 transition-colors"
                      title="Delete"
                    >
                      <svg className="w-4 h-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>

                  {/* Delete Confirmation */}
                  {deleteConfirm === presentation._id && (
                    <div className="absolute inset-0 bg-black bg-opacity-50 rounded-lg flex items-center justify-center">
                      <div className="bg-white p-4 rounded-lg shadow-lg">
                        <p className="text-sm text-gray-700 mb-3">Delete this presentation?</p>
                        <div className="flex space-x-2">
                          <button
                            onClick={(e) => deletePresentation(presentation._id, e)}
                            className="px-3 py-1 bg-red-600 text-white text-sm rounded hover:bg-red-700"
                          >
                            Delete
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setDeleteConfirm(null);
                            }}
                            className="px-3 py-1 bg-gray-300 text-gray-700 text-sm rounded hover:bg-gray-400"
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
      </div>
    </div>
  );
};

export default Dashboard;