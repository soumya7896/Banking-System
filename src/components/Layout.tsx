import React from 'react';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';
import { View } from '@/src/types';

interface LayoutProps {
  children: React.ReactNode;
  currentView: View;
  onViewChange: (view: View) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, currentView, onViewChange }) => {
  return (
    <div className="flex min-h-screen bg-surface">
      <Sidebar currentView={currentView} onViewChange={onViewChange} />
      <div className="flex-1 md:ml-64 flex flex-col">
        <TopBar />
        <main className="flex-1 p-8 max-w-[1400px] mx-auto w-full">
          {children}
        </main>
      </div>
    </div>
  );
};
