import React, { useEffect, useState } from 'react';

const DISPLAY_DURATION_MS = 5000;
const EXIT_TRANSITION_MS = 300;

export const StartupLoader: React.FC = () => {
  const [visible, setVisible] = useState(true);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    let removeTimer = 0;
    const hideTimer = window.setTimeout(() => {
      const { pathname, search } = window.location;
      window.history.replaceState(null, '', `${pathname}${search}`);

      const root = document.documentElement;
      const previousScrollBehavior = root.style.scrollBehavior;
      root.style.setProperty('scroll-behavior', 'auto', 'important');
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      root.style.scrollBehavior = previousScrollBehavior;

      setIsExiting(true);
      removeTimer = window.setTimeout(() => setVisible(false), EXIT_TRANSITION_MS);
    }, DISPLAY_DURATION_MS);

    return () => {
      window.clearTimeout(hideTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`startup-loader${isExiting ? ' is-exiting' : ''}`}
      role="status"
      aria-label="Loading"
      aria-live="polite"
    >
      <div className="startup-loader__content">
        <div className="startup-loader__stage" aria-hidden="true">
          <div className="startup-loader__atom">
            <div className="startup-loader__orbits">
              <span className="startup-loader__electron" />
              <span className="startup-loader__electron" />
              <span className="startup-loader__electron" />
            </div>
          </div>
        </div>
        <p className="startup-loader__label">Loading</p>
      </div>
    </div>
  );
};
