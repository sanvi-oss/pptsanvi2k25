import React, { useState } from 'react';
import { usePresentation } from '../contexts/PresentationContext';

const SmartArtEditor = ({ onClose }) => {
  const { addElement, currentSlide } = usePresentation();
  const [selectedCategory, setSelectedCategory] = useState('list');
  const [selectedLayout, setSelectedLayout] = useState(null);

  const smartArtCategories = [
    {
      id: 'list',
      name: 'List',
      icon: '📋',
      layouts: [
        { id: 'vertical-list', name: 'Vertical Block List', icon: '⬜', template: 'vertical' },
        { id: 'horizontal-list', name: 'Horizontal Bullet List', icon: '➡️', template: 'horizontal' },
        { id: 'process-list', name: 'Process List', icon: '🔄', template: 'process' },
        { id: 'picture-list', name: 'Picture Caption List', icon: '🖼️', template: 'picture' }
      ]
    },
    {
      id: 'process',
      name: 'Process',
      icon: '🔄',
      layouts: [
        { id: 'basic-process', name: 'Basic Process', icon: '➡️', template: 'basic-process' },
        { id: 'step-up', name: 'Step Up Process', icon: '⬆️', template: 'step-up' },
        { id: 'circular', name: 'Circular Bending Process', icon: '🌀', template: 'circular' },
        { id: 'alternating', name: 'Alternating Flow', icon: '🌊', template: 'alternating' }
      ]
    },
    {
      id: 'cycle',
      name: 'Cycle',
      icon: '🔁',
      layouts: [
        { id: 'basic-cycle', name: 'Basic Cycle', icon: '🔄', template: 'basic-cycle' },
        { id: 'continuous', name: 'Continuous Cycle', icon: '♾️', template: 'continuous' },
        { id: 'text-cycle', name: 'Text Cycle', icon: '📝', template: 'text-cycle' },
        { id: 'block-cycle', name: 'Block Cycle', icon: '⬜', template: 'block-cycle' }
      ]
    },
    {
      id: 'hierarchy',
      name: 'Hierarchy',
      icon: '🏗️',
      layouts: [
        { id: 'org-chart', name: 'Organization Chart', icon: '👥', template: 'org-chart' },
        { id: 'hierarchy', name: 'Hierarchy', icon: '📊', template: 'hierarchy' },
        { id: 'horizontal-org', name: 'Horizontal Organization', icon: '↔️', template: 'horizontal-org' },
        { id: 'name-org', name: 'Name and Title Organization', icon: '🏷️', template: 'name-org' }
      ]
    },
    {
      id: 'relationship',
      name: 'Relationship',
      icon: '🔗',
      layouts: [
        { id: 'venn', name: 'Basic Venn', icon: '⭕', template: 'venn' },
        { id: 'converging', name: 'Converging Arrows', icon: '🎯', template: 'converging' },
        { id: 'diverging', name: 'Diverging Arrows', icon: '➗', template: 'diverging' },
        { id: 'gear', name: 'Basic Gear', icon: '⚙️', template: 'gear' }
      ]
    },
    {
      id: 'matrix',
      name: 'Matrix',
      icon: '📐',
      layouts: [
        { id: 'grid-matrix', name: 'Grid Matrix', icon: '🔳', template: 'grid-matrix' },
        { id: 'table-hierarchy', name: 'Table Hierarchy', icon: '📋', template: 'table-hierarchy' },
        { id: 'basic-matrix', name: 'Basic Matrix', icon: '⬜', template: 'basic-matrix' }
      ]
    },
    {
      id: 'pyramid',
      name: 'Pyramid',
      icon: '🔺',
      layouts: [
        { id: 'basic-pyramid', name: 'Basic Pyramid', icon: '🔺', template: 'basic-pyramid' },
        { id: 'inverted-pyramid', name: 'Inverted Pyramid', icon: '🔻', template: 'inverted-pyramid' },
        { id: 'accented-pyramid', name: 'Accented Pyramid', icon: '⭐', template: 'accented-pyramid' }
      ]
    }
  ];

  const generateSmartArtData = (template, layout) => {
    const baseData = {
      type: 'smartart',
      template,
      layout,
      x: 100,
      y: 100,
      width: 400,
      height: 300,
      style: 'default',
      colorScheme: 'accent1',
      nodes: []
    };

    switch (template) {
      case 'vertical':
        baseData.nodes = [
          { id: 1, text: 'First item', level: 1, x: 50, y: 50 },
          { id: 2, text: 'Second item', level: 1, x: 50, y: 120 },
          { id: 3, text: 'Third item', level: 1, x: 50, y: 190 },
          { id: 4, text: 'Fourth item', level: 1, x: 50, y: 260 }
        ];
        break;
      case 'horizontal':
        baseData.nodes = [
          { id: 1, text: 'Item 1', level: 1, x: 50, y: 50 },
          { id: 2, text: 'Item 2', level: 1, x: 150, y: 50 },
          { id: 3, text: 'Item 3', level: 1, x: 250, y: 50 },
          { id: 4, text: 'Item 4', level: 1, x: 350, y: 50 }
        ];
        break;
      case 'org-chart':
        baseData.nodes = [
          { id: 1, text: 'CEO', level: 1, x: 200, y: 50 },
          { id: 2, text: 'VP Sales', level: 2, x: 100, y: 150 },
          { id: 3, text: 'VP Marketing', level: 2, x: 300, y: 150 },
          { id: 4, text: 'Sales Manager', level: 3, x: 50, y: 250 },
          { id: 5, text: 'Marketing Manager', level: 3, x: 350, y: 250 }
        ];
        break;
      case 'basic-process':
        baseData.nodes = [
          { id: 1, text: 'Start', level: 1, x: 50, y: 150 },
          { id: 2, text: 'Process 1', level: 1, x: 150, y: 150 },
          { id: 3, text: 'Process 2', level: 1, x: 250, y: 150 },
          { id: 4, text: 'End', level: 1, x: 350, y: 150 }
        ];
        break;
      case 'venn':
        baseData.nodes = [
          { id: 1, text: 'Group A', level: 1, x: 120, y: 120 },
          { id: 2, text: 'Group B', level: 1, x: 280, y: 120 },
          { id: 3, text: 'Overlap', level: 1, x: 200, y: 180 }
        ];
        break;
      default:
        baseData.nodes = [
          { id: 1, text: 'Item 1', level: 1, x: 50, y: 50 },
          { id: 2, text: 'Item 2', level: 1, x: 50, y: 120 },
          { id: 3, text: 'Item 3', level: 1, x: 50, y: 190 }
        ];
    }

    return baseData;
  };

  const insertSmartArt = (template, layout) => {
    const smartArtData = generateSmartArtData(template, layout);
    addElement(currentSlide, smartArtData);
    onClose();
  };

  const currentCategory = smartArtCategories.find(cat => cat.id === selectedCategory);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-4xl w-full mx-4 max-h-[80vh] overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Choose a SmartArt Graphic</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
          >
            ✕
          </button>
        </div>

        <div className="flex h-[600px]">
          {/* Categories Sidebar */}
          <div className="w-48 border-r border-gray-200 dark:border-gray-700 p-4">
            <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Categories</h3>
            <div className="space-y-1">
              {smartArtCategories.map(category => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`w-full flex items-center space-x-2 px-3 py-2 rounded text-left ${
                    selectedCategory === category.id
                      ? 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300'
                      : 'hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300'
                  }`}
                >
                  <span className="text-lg">{category.icon}</span>
                  <span className="text-sm">{category.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Layouts Grid */}
          <div className="flex-1 p-4">
            <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
              {currentCategory?.name} Layouts
            </h3>
            <div className="grid grid-cols-3 gap-4 overflow-y-auto max-h-[500px]">
              {currentCategory?.layouts.map(layout => (
                <button
                  key={layout.id}
                  onClick={() => insertSmartArt(layout.template, layout)}
                  className="flex flex-col items-center p-4 border border-gray-200 dark:border-gray-600 rounded-lg hover:border-blue-300 dark:hover:border-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
                >
                  <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded flex items-center justify-center mb-3">
                    <span className="text-2xl">{layout.icon}</span>
                  </div>
                  <span className="text-xs text-center text-gray-700 dark:text-gray-300">
                    {layout.name}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 dark:border-gray-700 p-4 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default SmartArtEditor;
