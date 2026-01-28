# Race Viewer - Design Document

## Overview

Race Viewer is a React-based web application that fetches and displays JSON data from any URL in a formatted, readable view. It is designed to view race program data but can display any valid JSON structure.

## Architecture

### Technology Stack

| Component | Technology | Version |
|-----------|------------|---------|
| Frontend Framework | React | 19.x |
| Build Tool | Create React App | 5.0.1 |
| Styling | Tailwind CSS | 4.x |
| CSS Processing | PostCSS + Autoprefixer | 8.x |

### Project Structure

```
race-viewer/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   └── ui/
│   │       ├── button.js      # Reusable button component
│   │       ├── card.js        # Card container components
│   │       └── input.js       # Text input component
│   ├── App.js                 # Main application component
│   ├── App.css
│   ├── index.js               # Application entry point
│   └── index.css              # Global styles + Tailwind
├── jsconfig.json              # Path alias configuration
├── tailwind.config.js         # Tailwind CSS configuration
├── postcss.config.js          # PostCSS configuration
└── package.json
```

## Features

### 1. URL Input
- Text input field for entering JSON API endpoints
- Validation to ensure URL is provided before fetching

### 2. JSON Fetching
- Fetches JSON data from any URL
- Uses CORS proxy (`corsproxy.io`) to bypass cross-origin restrictions
- Handles HTTP errors with user-friendly messages
- Loading state indicator during fetch operations

### 3. Formatted JSON Display
- Hierarchical tree view of JSON data
- Color-coded values by type:
  - **Red** - Object keys
  - **Green** - Strings
  - **Blue** - Numbers
  - **Purple** - Booleans
  - **Gray** - Null/undefined values
- Visual indentation with border guides
- Array indices displayed for list items
- Scrollable container for large datasets (max height: 600px)

## Component Design

### RaceResultsViewer (Main Component)

**State Management:**
```javascript
url        // String - The URL to fetch JSON from
jsonData   // Object - The fetched and parsed JSON data
loading    // Boolean - Loading state during fetch
error      // String - Error message if fetch fails
```

**Key Functions:**
- `handleFetch()` - Fetches JSON from the provided URL via CORS proxy
- `renderValue()` - Recursively renders JSON values with appropriate formatting

### UI Components

#### Button
- Primary action button with blue styling
- Disabled state support
- Hover and focus states

#### Input
- Text input with border styling
- Placeholder text support
- Focus ring indicator

#### Card / CardContent
- Container component with shadow and rounded corners
- Content wrapper with padding

## Data Flow

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│  User       │────>│  URL Input  │────>│  Fetch      │
│  enters URL │     │  Component  │     │  Handler    │
└─────────────┘     └─────────────┘     └──────┬──────┘
                                               │
                                               v
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│  Rendered   │<────│  JSON       │<────│  CORS       │
│  Output     │     │  Parser     │     │  Proxy      │
└─────────────┘     └─────────────┘     └─────────────┘
```

## CORS Handling

The application uses `corsproxy.io` as a proxy service to bypass CORS restrictions that browsers enforce when making requests to different origins. The URL is encoded and appended to the proxy URL:

```javascript
const proxyUrl = `https://corsproxy.io/?${encodeURIComponent(url)}`;
```

## Error Handling

| Error Type | User Message |
|------------|--------------|
| No URL provided | "Please enter a URL" |
| HTTP error | "Failed to fetch JSON: HTTP error: {status}" |
| Network/Parse error | "Failed to fetch JSON: {error message}" |

## Styling Approach

- **Tailwind CSS** for utility-first styling
- **Responsive design** with max-width container (7xl = 80rem)
- **Consistent spacing** using Tailwind's spacing scale
- **Monospace font** for JSON display for better readability

## Future Enhancements

1. **Search/Filter** - Filter displayed JSON by key or value
2. **Collapse/Expand** - Toggle visibility of nested objects
3. **Copy to Clipboard** - Copy formatted or raw JSON
4. **URL History** - Remember previously fetched URLs
5. **Export Options** - Download JSON as file
6. **Race-Specific Views** - Custom formatted views for race program data

## Development

### Prerequisites
- Node.js 16+
- npm or yarn

### Running Locally
```bash
npm install
npm start
```

The application runs at `http://localhost:3000`

### Building for Production
```bash
npm run build
```

## Repository

GitHub: https://github.com/wmnall3/race-viewer
