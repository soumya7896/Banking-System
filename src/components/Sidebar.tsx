import React from 'react';
import { LayoutDashboard, Landmark, ArrowRightLeft, CreditCard, HelpCircle, LogOut, Plus } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { View } from '@/src/types';

interface SidebarProps {
  currentView: View;
  onViewChange: (view: View) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentView, onViewChange }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'account-details', label: 'Account Details', icon: Landmark },
    { id: 'transfers', label: 'Transfers', icon: ArrowRightLeft },
    { id: 'card-management', label: 'Card Management', icon: CreditCard },
  ];

  return (
    <aside className="hidden md:flex h-screen w-64 fixed left-0 top-0 bg-slate-50 dark:bg-slate-900 flex-col py-8 px-4 z-50 border-r border-slate-200">
      <div className="mb-12 px-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary-container rounded-xl flex items-center justify-center">
            <Landmark className="text-secondary-fixed w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-black text-slate-950 dark:text-white font-headline">The Vault</h2>
            <p className="font-headline uppercase tracking-widest text-[10px] text-slate-500">Sovereign Wealth</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 space-y-2">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onViewChange(item.id as View)}
            className={cn(
              "w-full flex items-center gap-4 px-4 py-3 transition-all duration-300 ease-in-out font-headline uppercase tracking-widest text-[10px] rounded-xl",
              currentView === item.id || (item.id === 'card-management' && (currentView === 'adjust-limits' || currentView === 'issue-card'))
                ? "text-secondary border-r-2 border-secondary font-bold bg-slate-100"
                : "text-slate-500 hover:text-slate-900 hover:bg-slate-100"
            )}
          >
            <item.icon className="w-5 h-5" />
            {item.label}
          </button>
        ))}
      </nav>

      <div className="mt-auto px-4 space-y-4">
        <button 
          onClick={() => onViewChange('transfers')}
          className="w-full bg-secondary text-white py-3 rounded-xl font-bold transition-all hover:opacity-90 active:scale-95 flex items-center justify-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Quick Transfer
        </button>
        <div className="pt-6 border-t border-slate-200 space-y-2">
          <button className="flex items-center gap-4 py-2 text-slate-500 hover:text-slate-900 font-headline uppercase tracking-widest text-[10px]">
            <HelpCircle className="w-5 h-5" />
            Support
          </button>
          <button className="flex items-center gap-4 py-2 text-slate-500 hover:text-slate-900 font-headline uppercase tracking-widest text-[10px]">
            <LogOut className="w-5 h-5" />
            Sign Out
          </button>
        </div>
      </div>
    </aside>
  );
};
