

import React from 'react';
// Fix: For React 18, createRoot is exported from 'react-dom/client' instead of 'react-dom'.
import { createRoot } from 'react-dom/client';
import App from './App.tsx';

/**
 * Standard React Entry Point
 * This file mounts the main App component into the #root element.
 * By using React directly, we avoid DOM manipulation errors and 
 * leverage the full power of lucide-react components.
 */

const container = document.getElementById('root');
if (container) {
  const root = createRoot(container);
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}
