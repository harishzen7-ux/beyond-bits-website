import React from 'react';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { VisionMission } from './pages/VisionMission';
import { Team } from './pages/Team';
import { usePageTitle } from './hooks/usePageTitle';

export const App: React.FC = () => {
  usePageTitle('Beyond Bits (BNB) — Quantum Computing Club · REC');

  return (
    <Layout>
      <Home />
      <About />
      <VisionMission />
      <Team />
    </Layout>
  );
};

export default App;
