import React, { useState } from 'react';
import { ArrowLeft, Lock, ShieldCheck, Wallet, Landmark } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { View } from '@/src/types';

interface IssueCardProps {
  onViewChange: (view: View) => void;
}

export const IssueCard: React.FC<IssueCardProps> = ({ onViewChange }) => {
  const [label, setLabel] = useState('');
  const [limit, setLimit] = useState('0.00');

  return (
    <div className="space-y-12">
      <header className="mb-12">
        <div className="flex items-center gap-4 mb-4 text-on-surface-variant">
          <button 
            onClick={() => onViewChange('card-management')}
            className="flex items-center gap-1 hover:text-on-surface transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-xs font-medium">Back to Cards</span>
          </button>
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold font-headline text-primary tracking-tight mb-2">Issue New Virtual Card</h1>
        <p className="text-on-surface-variant max-w-xl">Create a secure, single-purpose virtual card for specific vendors or subscriptions with sovereign-grade spending limits.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Form Controls */}
        <div className="lg:col-span-7 space-y-8">
          <div className="bg-surface-container-lowest p-8 md:p-10 rounded-xl shadow-none border border-outline-variant/10">
            <div className="space-y-10">
              <div className="space-y-4">
                <label className="block text-[10px] font-headline uppercase tracking-widest text-on-surface-variant">Card Label</label>
                <input 
                  className="w-full bg-surface-container-low border-none rounded-xl py-4 px-6 focus:ring-2 focus:ring-secondary focus:bg-surface-container-lowest transition-all text-on-surface font-body placeholder:text-outline-variant" 
                  placeholder="e.g. AWS Subscriptions" 
                  type="text" 
                  value={label}
                  onChange={(e) => setLabel(e.target.value)}
                />
              </div>

              <div className="space-y-4">
                <label className="block text-[10px] font-headline uppercase tracking-widest text-on-surface-variant">Monthly Spending Limit</label>
                <div className="relative">
                  <span className="absolute left-6 top-1/2 -translate-y-1/2 text-on-surface-variant font-headline font-bold">$</span>
                  <input 
                    className="w-full bg-surface-container-low border-none rounded-xl py-4 pl-12 pr-6 focus:ring-2 focus:ring-secondary focus:bg-surface-container-lowest transition-all text-on-surface font-headline font-bold text-2xl" 
                    placeholder="0.00" 
                    type="number" 
                    value={limit}
                    onChange={(e) => setLimit(e.target.value)}
                  />
                </div>
                <p className="text-[11px] text-on-surface-variant px-2 italic">This limit resets automatically on the 1st of each month.</p>
              </div>

              <div className="space-y-4">
                <label className="block text-[10px] font-headline uppercase tracking-widest text-on-surface-variant">Funding Account</label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <button className="flex items-start gap-4 p-5 rounded-xl bg-surface-container-highest border-2 border-secondary text-left transition-all">
                    <Wallet className="w-6 h-6 text-secondary" />
                    <div>
                      <p className="font-bold text-sm">Primary Checking</p>
                      <p className="text-xs text-on-surface-variant tracking-tight">**** 8821 • $42,920.00</p>
                    </div>
                  </button>
                  <button className="flex items-start gap-4 p-5 rounded-xl bg-surface-container-low border-2 border-transparent hover:border-outline-variant text-left transition-all">
                    <Landmark className="w-6 h-6 text-on-surface-variant" />
                    <div>
                      <p className="font-bold text-sm text-on-surface-variant">Wealth Savings</p>
                      <p className="text-xs text-on-surface-variant tracking-tight">**** 3302 • $156,000.00</p>
                    </div>
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-12">
              <button 
                onClick={() => onViewChange('card-management')}
                className="milled-metal-button w-full py-5 rounded-xl text-white font-headline font-bold uppercase tracking-widest shadow-xl flex items-center justify-center gap-3 transition-transform active:scale-[0.98]"
              >
                <Lock className="w-5 h-5 text-secondary-fixed" />
                Issue Secure Card
              </button>
            </div>
          </div>

          <div className="flex items-center gap-6 p-6 bg-surface-container-low rounded-xl border-l-4 border-secondary">
            <div className="w-12 h-12 flex-shrink-0 bg-secondary/10 rounded-full flex items-center justify-center">
              <ShieldCheck className="w-6 h-6 text-secondary" />
            </div>
            <div>
              <h4 className="font-headline font-bold text-xs uppercase tracking-widest mb-1">Encrypted Infrastructure</h4>
              <p className="text-xs text-on-surface-variant leading-relaxed">Your virtual card details are encrypted with RSA-4096 before being stored in our cold-storage architectural vault.</p>
            </div>
          </div>
        </div>

        {/* Right: Visual Preview */}
        <div className="lg:col-span-5 sticky top-32">
          <div className="relative group">
            <div className="card-shimmer w-full aspect-[1.586/1] rounded-[1.5rem] p-10 text-white flex flex-col justify-between overflow-hidden shadow-[0px_20px_40px_rgba(0,0,0,0.1)] relative">
              <div className="absolute inset-0 opacity-20 pointer-events-none mix-blend-overlay bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
              <div className="flex justify-between items-start relative z-10">
                <div className="space-y-1">
                  <p className="text-[10px] uppercase tracking-[0.2em] font-headline opacity-60">The Vault | Virtual</p>
                  <h3 className="text-2xl font-bold font-headline">•••• •••• •••• ••••</h3>
                </div>
                <div className="w-12 h-8 bg-white/20 backdrop-blur-md rounded-lg flex items-center justify-center">
                  <div className="flex -space-x-2">
                    <div className="w-4 h-4 rounded-full bg-red-500/80"></div>
                    <div className="w-4 h-4 rounded-full bg-yellow-500/80"></div>
                  </div>
                </div>
              </div>
              <div className="flex justify-between items-end relative z-10">
                <div className="space-y-4">
                  <div className="flex gap-8">
                    <div className="space-y-1">
                      <p className="text-[8px] uppercase tracking-widest opacity-50">Expiry</p>
                      <p className="text-xs font-medium">12 / 28</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[8px] uppercase tracking-widest opacity-50">CVV</p>
                      <p className="text-xs font-medium">***</p>
                    </div>
                  </div>
                  <p className="font-headline text-lg tracking-tight font-light uppercase opacity-80">{label || 'New Virtual Card'}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] uppercase tracking-[0.2em] opacity-50 mb-1">Limit</p>
                  <p className="text-xl font-headline font-bold text-secondary-fixed">${parseFloat(limit || '0').toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
                </div>
              </div>
              <div className="absolute -right-10 -bottom-10 w-48 h-48 border border-white/5 rounded-full"></div>
              <div className="absolute -right-5 -bottom-5 w-32 h-32 border border-white/10 rounded-full"></div>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="bg-surface-container-highest p-4 rounded-xl">
                <p className="text-[10px] font-headline uppercase tracking-widest text-on-surface-variant mb-1">Status</p>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-secondary"></span>
                  <span className="font-bold text-xs">Ready to Issue</span>
                </div>
              </div>
              <div className="bg-surface-container-highest p-4 rounded-xl">
                <p className="text-[10px] font-headline uppercase tracking-widest text-on-surface-variant mb-1">Type</p>
                <p className="font-bold text-xs">Dynamic Merchant Card</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
