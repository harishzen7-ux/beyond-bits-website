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

  return (
    <>
      {isLoading && <CyanLaunchLoader onComplete={() => setIsLoading(false)} />}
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
