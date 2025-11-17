# Dropdown with Checkboxes Component

A reusable React component that provides a dropdown menu with checkbox selections, styled with Tailwind CSS.

## Features

- ✅ Multiple selection with checkboxes
- ✅ Click outside to close
- ✅ Smooth animations and transitions
- ✅ Responsive design
- ✅ Shows count of selected items
- ✅ Doesn't disturb other page content (uses absolute positioning)
- ✅ Fully customizable with Tailwind CSS

## Usage

### Basic Example

```jsx
import DropdownCheckbox from './DropdownCheckbox';

function MyComponent() {
  const options = ['Option 1', 'Option 2', 'Option 3'];
  
  const handleChange = (selectedItems) => {
    console.log('Selected:', selectedItems);
  };

  return (
    <DropdownCheckbox
      options={options}
      placeholder="Select options..."
      onChange={handleChange}
    />
  );
}
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `options` | `array` | `[]` | Array of strings to display as options |
| `placeholder` | `string` | `'Select options'` | Placeholder text when nothing is selected |
| `onChange` | `function` | `undefined` | Callback function that receives array of selected items |

## Component Code

The component is located in `src/DropdownCheckbox.js` and can be copied to any React project.

### Key Features Implementation

1. **Click Outside Detection**: Uses `useRef` and `useEffect` to detect clicks outside the dropdown
2. **State Management**: Tracks open/closed state and selected items
3. **Absolute Positioning**: Dropdown menu uses `absolute` positioning so it doesn't affect page layout
4. **Accessibility**: Includes proper focus states and keyboard-friendly interactions

## Styling Customization

The component uses Tailwind CSS classes. You can customize:

- **Button**: Modify the button classes in the main button element
- **Dropdown Menu**: Adjust the dropdown container classes
- **Checkboxes**: Customize checkbox appearance
- **Hover Effects**: Change hover states on list items

## Installation Requirements

```bash
npm install react react-dom
npm install -D tailwindcss postcss autoprefixer
```

## Tailwind Configuration

Ensure your `tailwind.config.js` includes:

```js
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

And your `src/index.css` includes:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

## Running the Demo

```bash
cd dropdown-checkbox-demo
npm start
```

The demo will be available at `http://localhost:3000`

## Browser Support

Works in all modern browsers that support:
- ES6+ JavaScript
- CSS Grid and Flexbox
- React 16.8+ (Hooks)
