import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-background border-t border-outline-subtle">
      <div className="fluid-container py-lg flex flex-col gap-sm">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-lg">
          <div className="flex flex-col sm:flex-row sm:items-center gap-md">
            <a href="#home" className="text-lg font-extrabold tracking-tight text-on-surface">BNB.</a>
            <p className="font-body text-body-sm text-on-surface-muted">
              The Quantum Computing Club of Rajalakshmi Engineering College
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-xs md:gap-sm">
            <a
              href="#home"
              className="inline-flex items-center min-h-[44px] px-md text-on-surface-muted hover:text-interactive focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent transition-colors duration-state-change ease-state-change"
            >
              <span className="font-label text-body-sm">Home</span>
            </a>
            <a
              href="#inside-bnb"
              className="inline-flex items-center min-h-[44px] px-md text-on-surface-muted hover:text-interactive focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent transition-colors duration-state-change ease-state-change"
            >
              <span className="font-label text-body-sm">Inside BNB</span>
            </a>
            <a
              href="#vision-mission"
              className="inline-flex items-center min-h-[44px] px-md text-on-surface-muted hover:text-interactive focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent transition-colors duration-state-change ease-state-change"
            >
              <span className="font-label text-body-sm">Vision &amp; Mission</span>
            </a>
            <a
              href="#team"
              className="inline-flex items-center min-h-[44px] px-md text-on-surface-muted hover:text-interactive focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent transition-colors duration-state-change ease-state-change"
            >
              <span className="font-label text-body-sm">Team</span>
            </a>
          </nav>
        </div>

        <div className="pt-sm border-t border-outline-subtle">
          <p className="font-body text-body-sm text-on-surface-muted">
            © 2026 Beyond Bits
          </p>
        </div>
      </div>
    </footer>
  );
};
