// src/main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './sentry';

// Disable React dev overlay for caught errors (only in development)
if (import.meta.env.DEV) {
  const disableReactDevOverlay = () => {
    const originalError = console.error;
    console.error = (...args) => {
      if (typeof args[0] === 'string' && args[0].includes('React error boundaries')) {
        return;
      }
      originalError.apply(console, args);
    };
  };
  disableReactDevOverlay();
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
