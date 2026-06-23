// Safeguard against environments trying to override read-only window.fetch getter
try {
  const originalFetch = window.fetch;
  let customFetch = originalFetch;
  const setupSafeFetch = (obj: any) => {
    try {
      Object.defineProperty(obj, 'fetch', {
        configurable: true,
        enumerable: true,
        get() {
          return customFetch || originalFetch;
        },
        set(v) {
          customFetch = v;
        }
      });
    } catch (e) {
      // Ignored if non-configurable
    }
  };
  setupSafeFetch(window);
  setupSafeFetch(globalThis);
  setupSafeFetch(self);
} catch (e) {
  console.warn("Could not set up fetch safeguard:", e);
}

import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
