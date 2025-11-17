import React, { useState } from 'react';
import DropdownCheckbox from './DropdownCheckbox';

function App() {
  const [selectedValues, setSelectedValues] = useState([]);

  const options = [
    'JavaScript',
    'Python',
    'Java',
    'C++',
    'Ruby',
    'Go',
    'TypeScript',
    'PHP',
    'Swift',
    'Kotlin'
  ];

  const handleSelectionChange = (selected) => {
    setSelectedValues(selected);
    console.log('Selected items:', selected);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Dropdown with Checkboxes
          </h1>
          <p className="text-gray-600">
            Select multiple programming languages from the dropdown
          </p>
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Programming Languages
            </label>
            <DropdownCheckbox
              options={options}
              placeholder="Choose languages..."
              onChange={handleSelectionChange}
            />
          </div>

          {/* Display Selected Items */}
          {selectedValues.length > 0 && (
            <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <h3 className="text-sm font-semibold text-gray-700 mb-2">
                Selected Languages ({selectedValues.length}):
              </h3>
              <div className="flex flex-wrap gap-2">
                {selectedValues.map((value, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-600 text-white"
                  >
                    {value}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Additional Content - This demonstrates the component doesn't disturb other content */}
        <div className="mt-8 bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Other Page Content
          </h2>
          <p className="text-gray-600 mb-4">
            This is additional content on the page. The dropdown component above
            doesn't disturb or interfere with this content. You can add any other
            components, text, or elements here.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-gray-50 rounded-lg">
              <h3 className="font-semibold text-gray-700 mb-2">Feature 1</h3>
              <p className="text-sm text-gray-600">
                The dropdown uses absolute positioning to overlay content without
                affecting layout.
              </p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <h3 className="font-semibold text-gray-700 mb-2">Feature 2</h3>
              <p className="text-sm text-gray-600">
                Click outside the dropdown to close it automatically.
              </p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <h3 className="font-semibold text-gray-700 mb-2">Feature 3</h3>
              <p className="text-sm text-gray-600">
                Multiple selections are tracked and displayed with badges.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
