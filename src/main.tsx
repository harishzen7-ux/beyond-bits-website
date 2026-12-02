import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

const navigationEntry = performance.getEntriesByType('navigation')[0];
if (navigationEntry?.entryType === 'navigation'
  && 'type' in navigationEntry
  && navigationEntry.type === 'reload') {
  window.history.scrollRestoration = 'manual';
  if (window.location.hash) {
    window.history.replaceState(
      window.history.state,
      '',
      `${window.location.pathname}${window.location.search}`,
    );
  }

  const previousScrollBehavior = document.documentElement.style.scrollBehavior;
  document.documentElement.style.scrollBehavior = 'auto';
  window.scrollTo(0, 0);
  document.documentElement.style.scrollBehavior = previousScrollBehavior;
}

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
