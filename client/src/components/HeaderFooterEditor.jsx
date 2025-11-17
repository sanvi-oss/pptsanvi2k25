import React, { useState } from 'react';
import { usePresentation } from '../contexts/PresentationContext';

const HeaderFooterEditor = ({ onClose }) => {
  const { slides, updateSlide } = usePresentation();
  const [headerText, setHeaderText] = useState('');
  const [footerText, setFooterText] = useState('');
  const [showSlideNumber, setShowSlideNumber] = useState(true);
  const [showDateTime, setShowDateTime] = useState(false);
  const [dateTimeFormat, setDateTimeFormat] = useState('MM/DD/YYYY');
  const [applyToAll, setApplyToAll] = useState(true);
  const [applyToTitleSlide, setApplyToTitleSlide] = useState(false);

  const dateTimeFormats = [
    { value: 'MM/DD/YYYY', label: 'MM/DD/YYYY' },
    { value: 'DD/MM/YYYY', label: 'DD/MM/YYYY' },
    { value: 'YYYY-MM-DD', label: 'YYYY-MM-DD' },
    { value: 'MMMM DD, YYYY', label: 'MMMM DD, YYYY' },
    { value: 'DD MMMM YYYY', label: 'DD MMMM YYYY' }
  ];

  const applyHeaderFooter = () => {
    const headerFooterData = {
      header: headerText,
      footer: footerText,
      slideNumber: showSlideNumber,
      dateTime: showDateTime,
      dateTimeFormat: dateTimeFormat,
      applied: true
    };

    if (applyToAll) {
      // Apply to all slides except title slide if not selected
      slides.forEach((slide, index) => {
        if (!applyToTitleSlide && index === 0) return; // Skip title slide
        updateSlide(index, { headerFooter: headerFooterData });
      });
    } else {
      // Apply only to current slide (would need currentSlide from context)
      // For now, apply to all as default
      slides.forEach((slide, index) => {
        updateSlide(index, { headerFooter: headerFooterData });
      });
    }

    onClose();
  };

  const removeHeaderFooter = () => {
    const headerFooterData = {
      header: '',
      footer: '',
      slideNumber: false,
      dateTime: false,
      applied: false
    };

    slides.forEach((slide, index) => {
      updateSlide(index, { headerFooter: headerFooterData });
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-md w-full mx-4">
        <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Header and Footer</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
          >
            ✕
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Header */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Header Text
            </label>
            <input
              type="text"
              value={headerText}
              onChange={(e) => setHeaderText(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md"
              placeholder="Enter header text"
            />
          </div>

          {/* Footer */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Footer Text
            </label>
            <input
              type="text"
              value={footerText}
              onChange={(e) => setFooterText(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md"
              placeholder="Enter footer text"
            />
          </div>

          {/* Options */}
          <div className="space-y-3">
            <div className="flex items-center">
              <input
                type="checkbox"
                id="slideNumber"
                checked={showSlideNumber}
                onChange={(e) => setShowSlideNumber(e.target.checked)}
                className="mr-2"
              />
              <label htmlFor="slideNumber" className="text-sm text-gray-700 dark:text-gray-300">
                Slide number
              </label>
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                id="dateTime"
                checked={showDateTime}
                onChange={(e) => setShowDateTime(e.target.checked)}
                className="mr-2"
              />
              <label htmlFor="dateTime" className="text-sm text-gray-700 dark:text-gray-300">
                Date and time
              </label>
            </div>

            {showDateTime && (
              <div className="ml-6">
                <select
                  value={dateTimeFormat}
                  onChange={(e) => setDateTimeFormat(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-sm"
                >
                  {dateTimeFormats.map(format => (
                    <option key={format.value} value={format.value}>
                      {format.label}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          {/* Apply Options */}
          <div className="space-y-3 pt-4 border-t border-gray-200 dark:border-gray-700">
            <div className="flex items-center">
              <input
                type="checkbox"
                id="applyToAll"
                checked={applyToAll}
                onChange={(e) => setApplyToAll(e.target.checked)}
                className="mr-2"
              />
              <label htmlFor="applyToAll" className="text-sm text-gray-700 dark:text-gray-300">
                Apply to all slides
              </label>
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                id="applyToTitle"
                checked={applyToTitleSlide}
                onChange={(e) => setApplyToTitleSlide(e.target.checked)}
                className="mr-2"
              />
              <label htmlFor="applyToTitle" className="text-sm text-gray-700 dark:text-gray-300">
                Apply to title slide
              </label>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 dark:border-gray-700 p-4 flex justify-between">
          <button
            onClick={removeHeaderFooter}
            className="px-4 py-2 text-red-600 hover:text-red-700 text-sm"
          >
            Remove All
          </button>
          <div className="space-x-3">
            <button
              onClick={onClose}
              className="px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200"
            >
              Cancel
            </button>
            <button
              onClick={applyHeaderFooter}
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Apply
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeaderFooterEditor;
