import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { VisionMission } from './pages/VisionMission';
import { Team } from './pages/Team';
import { usePageTitle } from './hooks/usePageTitle';
import CyanLaunchLoader from './components/CyanLaunchLoader';

export const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [introDocked, setIntroDocked] = useState(false);
  usePageTitle('Beyond Bits (BNB) — Quantum Computing Club · REC');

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
    setIsLoading(false);
  };

  return (
    <>
      {isLoading && <CyanLaunchLoader onComplete={handleLaunchComplete} />}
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
    </>
  );
};

export default App;
