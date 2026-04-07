import React from 'react';
import { Search, Bell, Settings } from 'lucide-react';

export const TopBar: React.FC = () => {
  return (
    <header className="w-full sticky top-0 z-40 bg-white/70 backdrop-blur-xl flex justify-between items-center px-8 h-20 border-b border-slate-200">
      <div className="flex items-center gap-8">
        <h1 className="text-xl font-bold text-slate-900 font-headline tracking-tight">The Ledger</h1>
        <div className="hidden lg:flex items-center bg-slate-50/50 px-4 py-2 rounded-full ring-1 ring-slate-200">
          <Search className="text-slate-400 w-4 h-4 mr-2" />
          <input
            className="bg-transparent border-none focus:outline-none text-sm w-64 placeholder-slate-400 text-slate-900"
            placeholder="Search Archives..."
            type="text"
          />
        </div>
      </div>
      <div className="flex items-center gap-4">
        <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-secondary rounded-full"></span>
        </button>
        <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors">
          <Settings className="w-5 h-5" />
        </button>
        <div className="h-10 w-10 rounded-full overflow-hidden ml-2 ring-2 ring-secondary/20">
          <img
            alt="User profile"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
            src="https://picsum.photos/seed/user/100/100"
          />
        </div>
      </div>
    </header>
  );
};
