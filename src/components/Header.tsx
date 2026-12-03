import React, { useEffect, useRef, useState } from 'react';

interface HeaderProps {
  introDocked: boolean;
}

export const Header: React.FC<HeaderProps> = ({ introDocked }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const navItems = [
    { name: 'Home', path: '#home' },
    { name: 'Inside BNB', path: '#inside-bnb' },
    { name: 'Vision & Mission', path: '#vision-mission' },
    { name: 'Team', path: '#team' },
  ];

  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setIsMenuOpen(false);
      menuToggleRef.current?.focus();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen]);

  return (
    <>
      {/* Skip Link for Accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-md focus:left-md focus:z-50 focus:px-md focus:py-sm focus:bg-primary focus:text-on-primary focus:rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        <span className="font-label text-label-lg">Skip to main content</span>
      </a>

      {/* Header */}
      <header className="site-header sticky top-0 z-40 bg-background">
        <div className="fluid-container py-sm flex flex-wrap items-center justify-between gap-md">
          <a
            href="#home"
            className="inline-flex items-center min-h-[44px] text-xl font-extrabold tracking-tight focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            aria-label="Beyond Bits home"
          >
            <img
              src="/bnb-particle-logo.png"
              alt="Beyond Bits"
              data-brand-logo
              aria-hidden={!introDocked}
              draggable="false"
              className="h-10 w-auto object-contain"
              style={{ opacity: introDocked ? 1 : 0 }}
            />
          </a>

          <button
            ref={menuToggleRef}
            type="button"
            className="site-menu-toggle"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMenuOpen}
            aria-controls="primary-navigation"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>

          <nav
            id="primary-navigation"
            aria-label="Primary navigation"
            className={`site-nav${isMenuOpen ? ' is-open' : ''}`}
          >
            {navItems.map((item) => (
              <a
                key={item.path}
                href={item.path}
                className="nav-link inline-flex items-center min-h-[44px] px-sm text-on-surface-muted hover:text-on-surface active:text-interactive focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent transition-colors duration-state-change ease-state-change"
                onClick={() => setIsMenuOpen(false)}
              >
                <span className="font-label text-body-sm">{item.name}</span>
              </a>
            ))}
          </nav>

        </div>
      </header>
    </>
  );
};
