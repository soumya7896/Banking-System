import React from 'react';
import { Plus, Radio, Terminal, Snowflake, Lock, SlidersHorizontal, Filter, ShoppingBag, Cloud, Plane, Utensils, PlaySquare, Eye } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { View } from '@/src/types';

interface CardManagementProps {
  onViewChange: (view: View) => void;
}

export const CardManagement: React.FC<CardManagementProps> = ({ onViewChange }) => {
  return (
    <div className="space-y-12">
      {/* Header Section */}
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-4xl font-headline font-extrabold text-on-surface tracking-tight mb-2 uppercase">The Card Vault</h2>
          <p className="text-on-surface-variant">Manage your sovereign access and physical ledger credentials.</p>
        </div>
        <button 
          onClick={() => onViewChange('issue-card')}
          className="bg-secondary text-white px-6 py-3 rounded-xl font-headline font-bold flex items-center gap-2 hover:opacity-90 transition-all shadow-lg active:scale-95"
        >
          <Plus className="w-5 h-5" />
          Issue New Virtual Card
        </button>
      </div>

      {/* Main Content Bento Grid */}
      <div className="grid grid-cols-12 gap-6">
        {/* Cards Display Section */}
        <div className="col-span-12 lg:col-span-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Physical Card */}
            <div className="relative group h-64 rounded-xl overflow-hidden bg-primary-container p-8 flex flex-col justify-between text-white shadow-xl">
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none"></div>
              <div className="flex justify-between items-start">
                <Radio className="w-10 h-10 text-secondary-fixed" />
                <h3 className="font-headline font-bold text-lg tracking-widest uppercase opacity-80 text-secondary-fixed">Physical</h3>
              </div>
              <div className="space-y-4">
                <div className="font-headline text-2xl tracking-[0.2em]">•••• •••• •••• 8842</div>
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-[10px] uppercase tracking-widest opacity-60 mb-1">Card Holder</p>
                    <p className="font-headline font-medium text-sm">ALEXANDER VAULT</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] uppercase tracking-widest opacity-60 mb-1">Expires</p>
                    <p className="font-headline font-medium text-sm">12/28</p>
                  </div>
                  <div className="w-12 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                    <div className="w-6 h-6 bg-secondary rounded-full opacity-80 blur-sm"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Virtual Card */}
            <div className="relative group h-64 rounded-xl overflow-hidden bg-slate-900 p-8 flex flex-col justify-between text-white shadow-xl border border-outline-variant/10">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(147,242,242,0.15),transparent)] pointer-events-none"></div>
              <div className="flex justify-between items-start">
                <Terminal className="w-10 h-10 text-secondary-fixed" />
                <h3 className="font-headline font-bold text-lg tracking-widest uppercase opacity-80 text-secondary-fixed">Virtual</h3>
              </div>
              <div className="space-y-4">
                <div className="font-headline text-2xl tracking-[0.2em]">•••• •••• •••• 1092</div>
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-[10px] uppercase tracking-widest opacity-60 mb-1">Label</p>
                    <p className="font-headline font-medium text-sm">ONLINE ARCHIVE</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] uppercase tracking-widest opacity-60 mb-1">CVC</p>
                    <p className="font-headline font-medium text-sm">•••</p>
                  </div>
                  <button className="text-secondary-fixed text-xs font-bold flex items-center gap-1 hover:text-white transition-colors">
                    <Eye className="w-4 h-4" />
                    Show
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Card Controls */}
          <div className="bg-surface-container-lowest p-8 rounded-xl shadow-sm border border-outline-variant/10">
            <h4 className="font-headline font-bold text-xl mb-8 uppercase tracking-tight">Security & Controls</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex flex-col items-center text-center space-y-4 group cursor-pointer">
                <div className="w-16 h-16 rounded-full bg-surface-container-low flex items-center justify-center group-hover:bg-secondary/10 transition-colors">
                  <Snowflake className="w-8 h-8 text-on-surface" />
                </div>
                <div>
                  <p className="font-headline font-bold text-sm">Freeze Card</p>
                  <p className="text-xs text-on-surface-variant mt-1">Instantly disable access</p>
                </div>
                <div className="w-11 h-6 bg-slate-200 rounded-full relative cursor-pointer">
                  <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-all"></div>
                </div>
              </div>

              <div className="flex flex-col items-center text-center space-y-4 group cursor-pointer">
                <div className="w-16 h-16 rounded-full bg-surface-container-low flex items-center justify-center group-hover:bg-secondary/10 transition-colors">
                  <Lock className="w-8 h-8 text-on-surface" />
                </div>
                <div>
                  <p className="font-headline font-bold text-sm">Change PIN</p>
                  <p className="text-xs text-on-surface-variant mt-1">Update security code</p>
                </div>
                <button className="text-secondary text-xs font-bold uppercase tracking-widest border border-secondary/20 px-4 py-1 rounded-full hover:bg-secondary hover:text-white transition-colors">Modify</button>
              </div>

              <div className="flex flex-col items-center text-center space-y-4 group cursor-pointer" onClick={() => onViewChange('adjust-limits')}>
                <div className="w-16 h-16 rounded-full bg-surface-container-low flex items-center justify-center group-hover:bg-secondary/10 transition-colors">
                  <SlidersHorizontal className="w-8 h-8 text-on-surface" />
                </div>
                <div>
                  <p className="font-headline font-bold text-sm">Limits</p>
                  <p className="text-xs text-on-surface-variant mt-1">Set spending thresholds</p>
                </div>
                <button className="text-secondary text-xs font-bold uppercase tracking-widest border border-secondary/20 px-4 py-1 rounded-full hover:bg-secondary hover:text-white transition-colors">Adjust</button>
              </div>
            </div>
          </div>

          {/* Spending Limit Tracker */}
          <div className="bg-surface-container-low p-8 rounded-xl">
            <div className="flex justify-between items-center mb-6">
              <h4 className="font-headline font-bold text-lg uppercase tracking-tight">Monthly Spending Limit</h4>
              <span className="text-on-surface-variant font-headline font-bold">$12,450.00 / $25,000.00</span>
            </div>
            <div className="w-full bg-surface-container-highest rounded-full h-3 mb-2">
              <div className="bg-secondary h-3 rounded-full" style={{ width: '49.8%' }}></div>
            </div>
            <div className="flex justify-between text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">
              <span>0% Utilized</span>
              <span>Limit Reached</span>
            </div>
          </div>
        </div>

        {/* Recent Activity Sidebar */}
        <div className="col-span-12 lg:col-span-4">
          <div className="bg-surface-container-lowest p-8 rounded-xl shadow-sm border border-outline-variant/10 h-full">
            <div className="flex justify-between items-center mb-8">
              <h4 className="font-headline font-bold text-xl uppercase tracking-tight">Recent Activity</h4>
              <button className="text-on-surface-variant hover:text-secondary transition-colors">
                <Filter className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-8">
              {[
                { name: "Sotheby's International", meta: 'Today • 14:22', amount: '-$1,240.00', type: 'Physical', icon: ShoppingBag },
                { name: 'Amazon Web Services', meta: 'Yesterday • 09:15', amount: '-$342.12', type: 'Virtual', icon: Cloud },
                { name: 'Lufthansa AG', meta: 'Mar 12 • 18:45', amount: '-$2,890.00', type: 'Physical', icon: Plane },
                { name: 'Eleven Madison Park', meta: 'Mar 10 • 21:00', amount: '-$850.40', type: 'Physical', icon: Utensils },
                { name: 'Bloomberg Terminal', meta: 'Mar 01 • 00:01', amount: '-$2,500.00', type: 'Virtual', icon: PlaySquare },
              ].map((tx, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center text-slate-900">
                    <tx.icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <p className="font-headline font-bold text-sm">{tx.name}</p>
                    <p className="text-xs text-on-surface-variant">{tx.meta}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-headline font-bold text-sm">{tx.amount}</p>
                    <p className={cn(
                      "text-[10px] font-bold uppercase tracking-widest",
                      tx.type === 'Physical' ? "text-secondary" : "text-teal-600"
                    )}>{tx.type}</p>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-12 py-4 border border-outline-variant/30 rounded-xl font-headline font-bold text-xs uppercase tracking-widest hover:bg-surface-container-low transition-colors">
              View All Transactions
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
