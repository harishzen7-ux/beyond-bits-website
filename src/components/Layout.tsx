import React from 'react';
import { Header } from './Header';
import { Footer } from './Footer';

interface LayoutProps {
  children: React.ReactNode;
  introDocked: boolean;
}

export const Layout: React.FC<LayoutProps> = ({ children, introDocked }) => {
  return (
    <div className="min-h-screen flex flex-col bg-background text-on-surface">
      <Header introDocked={introDocked} />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
};
