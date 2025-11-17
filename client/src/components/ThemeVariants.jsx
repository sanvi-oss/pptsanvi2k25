import React, { useState } from 'react';
import { usePresentation } from '../contexts/PresentationContext';

const ThemeVariants = ({ onClose }) => {
  const { applyTheme, customizeTheme } = usePresentation();
  const [selectedTheme, setSelectedTheme] = useState('default');

  const themeVariants = [
    {
      name: 'Office',
      variants: [
        { name: 'Office', colors: ['#FFFFFF', '#000000', '#4472C4', '#ED7D31', '#A5A5A5', '#FFC000', '#5B9BD5', '#70AD47'] },
        { name: 'Office Blue', colors: ['#FFFFFF', '#000000', '#002060', '#ED7D31', '#A5A5A5', '#FFC000', '#5B9BD5', '#70AD47'] },
        { name: 'Office Red', colors: ['#FFFFFF', '#000000', '#C00000', '#ED7D31', '#A5A5A5', '#FFC000', '#5B9BD5', '#70AD47'] },
        { name: 'Office Green', colors: ['#FFFFFF', '#000000', '#00B050', '#ED7D31', '#A5A5A5', '#FFC000', '#5B9BD5', '#70AD47'] }
      ]
    },
    {
      name: 'Facet',
      variants: [
        { name: 'Facet', colors: ['#FFFFFF', '#000000', '#0078D4', '#FF8C00', '#A5A5A5', '#FFC000', '#5B9BD5', '#70AD47'] },
        { name: 'Facet Blue', colors: ['#FFFFFF', '#000000', '#002060', '#FF8C00', '#A5A5A5', '#FFC000', '#5B9BD5', '#70AD47'] },
        { name: 'Facet Red', colors: ['#FFFFFF', '#000000', '#C00000', '#FF8C00', '#A5A5A5', '#FFC000', '#5B9BD5', '#70AD47'] },
        { name: 'Facet Green', colors: ['#FFFFFF', '#000000', '#00B050', '#FF8C00', '#A5A5A5', '#FFC000', '#5B9BD5', '#70AD47'] }
      ]
    },
    {
      name: 'Ion',
      variants: [
        { name: 'Ion', colors: ['#FFFFFF', '#000000', '#0078D4', '#ED7D31', '#A5A5A5', '#FFC000', '#5B9BD5', '#70AD47'] },
        { name: 'Ion Boardroom', colors: ['#FFFFFF', '#000000', '#8B4513', '#ED7D31', '#A5A5A5', '#FFC000', '#5B9BD5', '#70AD47'] },
        { name: 'Ion Dark', colors: ['#000000', '#FFFFFF', '#0078D4', '#ED7D31', '#A5A5A5', '#FFC000', '#5B9BD5', '#70AD47'] },
        { name: 'Ion Light', colors: ['#F2F2F2', '#000000', '#0078D4', '#ED7D31', '#A5A5A5', '#FFC000', '#5B9BD5', '#70AD47'] }
      ]
    },
    {
      name: 'Organic',
      variants: [
        { name: 'Organic', colors: ['#FFFFFF', '#000000', '#2E8B57', '#ED7D31', '#A5A5A5', '#FFC000', '#5B9BD5', '#70AD47'] },
        { name: 'Organic Green', colors: ['#FFFFFF', '#000000', '#00B050', '#ED7D31', '#A5A5A5', '#FFC000', '#5B9BD5', '#70AD47'] },
        { name: 'Organic Brown', colors: ['#FFFFFF', '#000000', '#8B4513', '#ED7D31', '#A5A5A5', '#FFC000', '#5B9BD5', '#70AD47'] },
        { name: 'Organic Blue', colors: ['#FFFFFF', '#000000', '#002060', '#ED7D31', '#A5A5A5', '#FFC000', '#5B9BD5', '#70AD47'] }
      ]
    },
    {
      name: 'Slice',
      variants: [
        { name: 'Slice', colors: ['#FFFFFF', '#000000', '#0078D4', '#ED7D31', '#A5A5A5', '#FFC000', '#5B9BD5', '#70AD47'] },
        { name: 'Slice Blue', colors: ['#FFFFFF', '#000000', '#002060', '#ED7D31', '#A5A5A5', '#FFC000', '#5B9BD5', '#70AD47'] },
        { name: 'Slice Red', colors: ['#FFFFFF', '#000000', '#C00000', '#ED7D31', '#A5A5A5', '#FFC000', '#5B9BD5', '#70AD47'] },
        { name: 'Slice Green', colors: ['#FFFFFF', '#000000', '#00B050', '#ED7D31', '#A5A5A5', '#FFC000', '#5B9BD5', '#70AD47'] }
      ]
    }
  ];

  const applyThemeVariant = (variant) => {
    const newTheme = {
      name: variant.name,
      colors: variant.colors
    };

    applyTheme(newTheme);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-4xl w-full mx-4 max-h-[80vh] overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Theme Variants</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
          >
            ✕
          </button>
        </div>

        <div className="p-6 overflow-y-auto max-h-[600px]">
          {themeVariants.map(themeGroup => (
            <div key={themeGroup.name} className="mb-8">
              <h3 className="text-md font-medium text-gray-700 dark:text-gray-300 mb-4">
                {themeGroup.name}
              </h3>
              <div className="grid grid-cols-4 gap-4">
                {themeGroup.variants.map(variant => (
                  <button
                    key={variant.name}
                    onClick={() => applyThemeVariant(variant)}
                    className={`p-4 border rounded-lg hover:border-blue-300 dark:hover:border-blue-600 transition-colors ${
                      selectedTheme === variant.name
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                        : 'border-gray-300 dark:border-gray-600'
                    }`}
                  >
                    <div className="space-y-2">
                      {/* Color Palette Preview */}
                      <div className="flex space-x-1">
                        {variant.colors.slice(0, 4).map((color, index) => (
                          <div
                            key={index}
                            className="w-4 h-4 rounded border border-gray-300"
                            style={{ backgroundColor: color }}
                          />
                        ))}
                      </div>
                      <div className="text-xs text-center text-gray-600 dark:text-gray-400">
                        {variant.name}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 dark:border-gray-700 p-4 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default ThemeVariants;
