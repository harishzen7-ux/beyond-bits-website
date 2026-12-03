import React, { useEffect, useLayoutEffect, useState } from 'react';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { VisionMission } from './pages/VisionMission';
import { Team } from './pages/Team';
import { usePageTitle } from './hooks/usePageTitle';
import CyanLaunchLoader from './components/CyanLaunchLoader';

export const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isHomeReady, setIsHomeReady] = useState(false);
  const [introDocked, setIntroDocked] = useState(false);
  usePageTitle('Beyond Bits (BNB) — Quantum Computing Club · REC');

  useLayoutEffect(() => {
    if (!isLoading) return;

    const root = document.documentElement;
    const body = document.body;
    const previousOverflow = root.style.overflow;
    const previousPaddingRight = root.style.paddingRight;
    const previousBodyOverflow = body.style.overflow;
    const previousLoaderActive = root.dataset.loaderActive;
    const scrollbarWidth = window.innerWidth - root.clientWidth;

    root.dataset.loaderActive = 'true';
    root.style.overflow = 'hidden';
    body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) root.style.paddingRight = `${scrollbarWidth}px`;

    return () => {
      root.style.overflow = previousOverflow;
      root.style.paddingRight = previousPaddingRight;
      body.style.overflow = previousBodyOverflow;
      if (previousLoaderActive === undefined) {
        delete root.dataset.loaderActive;
      } else {
        root.dataset.loaderActive = previousLoaderActive;
      }
    };
  }, [isHomeReady, isLoading]);

  useEffect(() => {
    if (!isLoading) return;

    const blockScrollInput = (event: Event) => {
      event.preventDefault();
      event.stopImmediatePropagation();
    };
    const handleScrollKeyDown = (event: KeyboardEvent) => {
      if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '].includes(event.key)) {
        blockScrollInput(event);
      }
    };

    window.addEventListener('wheel', blockScrollInput, { capture: true, passive: false });
    window.addEventListener('touchmove', blockScrollInput, { capture: true, passive: false });
    window.addEventListener('keydown', handleScrollKeyDown, true);

    return () => {
      window.removeEventListener('wheel', blockScrollInput, true);
      window.removeEventListener('touchmove', blockScrollInput, true);
      window.removeEventListener('keydown', handleScrollKeyDown, true);
    };
  }, [isLoading]);

  useEffect(() => {
    const root = document.documentElement;
    let hideTimer: number | undefined;

    const handleScroll = () => {
      root.dataset.scrolling = 'true';
      window.clearTimeout(hideTimer);
      hideTimer = window.setTimeout(() => {
        delete root.dataset.scrolling;
        hideTimer = undefined;
      }, 800);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.clearTimeout(hideTimer);
      delete root.dataset.scrolling;
    };
  }, []);

  const handleLaunchComplete = () => {
    if (window.location.hash) {
      window.history.replaceState(
        window.history.state,
        '',
        `${window.location.pathname}${window.location.search}`,
      );
    }

    const root = document.documentElement;
    const previousScrollBehavior = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    window.scrollTo(0, 0);
    root.style.scrollBehavior = previousScrollBehavior;
    setIntroDocked(false);
    setIsHomeReady(true);
    setIsLoading(false);
  };

  return (
    <>
      {isHomeReady && (
        <Layout introDocked={introDocked}>
          <Home
            introDocked={introDocked}
            onIntroDocked={() => setIntroDocked(true)}
          >
            <About />
            <VisionMission />
            <Team />
          </Home>
        </Layout>
      )}
      {isLoading && (
        <CyanLaunchLoader
          onRevealStart={() => setIsHomeReady(true)}
          onComplete={handleLaunchComplete}
        />
      )}
    </>
  );
};

export default App;
