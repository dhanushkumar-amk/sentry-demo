// src/App.jsx
import { useState } from 'react';
import * as Sentry from '@sentry/react';
import './App.css';

function BadComponent() {
  throw new Error('This component crashed on purpose!');
  return <div>You will never see this</div>;
}

function App() {
  const [showCrash, setShowCrash] = useState(false);

  const throwSyncError = () => {
    throw new Error('Synchronous error thrown from button!');
  };

  const throwAsyncError = async () => {
    throw new Error('Async error from fake API call!');
  };

  const sendTestMessage = () => {
    Sentry.captureMessage('This is a test INFO message from React + Vite', 'info');
  };

  return (
    <Sentry.ErrorBoundary
      fallback={({ error, resetError }) => (
        <div style={{ padding: 40, textAlign: 'center', color: 'white', background: '#900', borderRadius: 8 }}>
          <h2>Caught by Sentry ErrorBoundary!</h2>
          <p><strong>{error?.message || 'Unknown error'}</strong></p>
          <button onClick={resetError} style={{ padding: '10px 20px', marginTop: 20 }}>
            Try Again
          </button>
        </div>
      )}
      showDialog // Optional: lets users send feedback
      onReset={() => setShowCrash(false)} // Reset state when user clicks "Try Again"
    >
      <div style={{ padding: 40, fontFamily: 'system-ui, sans-serif' }}>
        <h1>React + Vite + Sentry = Working!</h1>
        <p>All errors below are now cleanly caught and sent to Sentry.</p>

        <div style={{ display: 'grid', gap: 12, margin: '30px 0' }}>
          <button onClick={throwSyncError}>Throw Sync Error</button>
          <button onClick={throwAsyncError}>Throw Async Error</button>
          <button onClick={sendTestMessage}>Send Test Message</button>
        </div>

        <hr />

        <h3>Component crash test:</h3>
        <p>Click the button below → a component will mount and crash immediately → Sentry catches it.</p>
        <button onClick={() => setShowCrash(true)}>
          Mount Crashing Component
        </button>

        {/* This is the key: only render BadComponent when user wants it */}
        {showCrash && <BadComponent />}

        {showCrash && (
          <p style={{ marginTop: 20, color: 'orange' }}>
            The error was caught! Check your Sentry dashboard.
          </p>
        )}
      </div>
    </Sentry.ErrorBoundary>
  );
}

export default App;
