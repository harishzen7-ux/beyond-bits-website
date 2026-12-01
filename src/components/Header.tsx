import React from 'react';

export const Header: React.FC = () => {
  const navItems = [
    { name: 'Home', path: '#home' },
    { name: 'Inside BNB', path: '#inside-bnb' },
    { name: 'Vision & Mission', path: '#vision-mission' },
    { name: 'Team', path: '#team' },
  ];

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
      <header className="sticky top-0 z-40 bg-background">
        <div className="fluid-container py-sm flex flex-wrap items-center justify-between gap-md">
          <a
            href="#home"
            className="inline-flex items-center min-h-[44px] text-xl font-extrabold tracking-tight focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            aria-label="Beyond Bits home"
          >
            <img src="/bnb-logo.png" alt="Beyond Bits" className="h-10 w-auto object-contain" />
          </a>

          <nav aria-label="Primary navigation" className="flex flex-wrap items-center justify-center gap-xs md:gap-sm">
            {navItems.map((item) => (
              <a
                key={item.path}
                href={item.path}
                className="nav-link inline-flex items-center min-h-[44px] px-sm text-on-surface-muted hover:text-on-surface active:text-interactive focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent transition-colors duration-state-change ease-state-change"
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
