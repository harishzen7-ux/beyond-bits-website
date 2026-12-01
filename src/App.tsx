import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { VisionMission } from './pages/VisionMission';
import { Team } from './pages/Team';
import { usePageTitle } from './hooks/usePageTitle';
import { StartupLoader } from './components/StartupLoader';

export const App: React.FC = () => {
  const [introDocked, setIntroDocked] = useState(false);
  usePageTitle('Beyond Bits (BNB) — Quantum Computing Club · REC');

  return (
    <>
      <StartupLoader />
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
