import React, { useState } from 'react';
import { ChevronRight, CheckCircle, Calendar, Landmark, Info, History, ShieldCheck, ArrowLeft } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { View } from '@/src/types';

interface AdjustLimitsProps {
  onViewChange: (view: View) => void;
}

export const AdjustLimits: React.FC<AdjustLimitsProps> = ({ onViewChange }) => {
  const [purchaseLimit, setPurchaseLimit] = useState(5000);
  const [atmLimit, setAtmLimit] = useState(1200);
  const [monthlyCap, setMonthlyCap] = useState(25000);

  return (
    <div className="max-w-6xl mx-auto">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-on-surface-variant text-sm mb-8">
        <button onClick={() => onViewChange('card-management')} className="hover:text-primary transition-colors flex items-center gap-1">
          <ArrowLeft className="w-4 h-4" />
          Cards
        </button>
        <ChevronRight className="w-3 h-3" />
        <span className="text-primary font-semibold">Limit Controls</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Card Selection Area */}
        <div className="lg:col-span-5 space-y-6">
          <section className="bg-surface-container-lowest p-6 rounded-xl shadow-none border border-outline-variant/10">
            <h3 className="font-headline font-bold text-lg mb-6 tracking-tight">Select Asset</h3>
            <div className="space-y-4">
              {/* Selected Card */}
              <div className="relative group cursor-pointer p-4 rounded-xl border-2 border-secondary bg-secondary/5">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-8 bg-black rounded shadow-sm flex items-end p-1">
                    <div className="w-3 h-2 bg-yellow-400 rounded-sm opacity-80"></div>
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <p className="font-headline font-bold text-sm">Platinum Debit</p>
                      <span className="bg-black text-white text-[10px] px-2 py-0.5 rounded-full uppercase tracking-widest font-bold">Physical</span>
                    </div>
                    <p className="text-xs text-on-surface-variant font-mono mt-1">•••• 4429</p>
                  </div>
                  <CheckCircle className="text-secondary w-5 h-5 fill-secondary text-white" />
                </div>
              </div>
              {/* Unselected Card */}
              <div className="relative group cursor-pointer p-4 rounded-xl border border-outline-variant/30 hover:border-primary transition-all">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-8 bg-slate-800 rounded shadow-sm flex items-end p-1 overflow-hidden relative">
                    <div className="absolute inset-0 bg-gradient-to-tr from-slate-700 to-slate-900"></div>
                    <div className="w-3 h-2 bg-slate-400 rounded-sm opacity-50 relative z-10"></div>
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <p className="font-headline font-bold text-sm">Online Shopping</p>
                      <span className="bg-surface-container-highest text-on-surface-variant text-[10px] px-2 py-0.5 rounded-full uppercase tracking-widest font-bold">Virtual</span>
                    </div>
                    <p className="text-xs text-on-surface-variant font-mono mt-1">•••• 8102</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Spent Visual Indicator */}
          <section className="bg-primary-container p-8 rounded-xl text-white overflow-hidden relative">
            <div className="absolute -right-8 -top-8 w-32 h-32 bg-secondary/10 rounded-full blur-3xl"></div>
            <h3 className="font-headline font-bold text-sm uppercase tracking-widest opacity-60 mb-6">Monthly Utilization</h3>
            <div className="flex justify-between items-end mb-2">
              <div>
                <p className="text-3xl font-headline font-bold text-white">$12,450.00</p>
                <p className="text-xs text-slate-400 font-medium mt-1">TOTAL SPENT THIS MONTH</p>
              </div>
              <div className="text-right">
                <p className="text-lg font-headline font-bold text-secondary-fixed">$25,000.00</p>
                <p className="text-xs text-slate-400 font-medium mt-1">TOTAL LIMIT</p>
              </div>
            </div>
            <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden mt-6">
              <div className="h-full bg-secondary w-[49.8%] rounded-full"></div>
            </div>
            <div className="flex justify-between mt-3">
              <span className="text-[10px] font-bold text-slate-400 uppercase">Used: 49.8%</span>
              <span className="text-[10px] font-bold text-slate-400 uppercase">Remaining: $12,550.00</span>
            </div>
          </section>
        </div>

        {/* Limit Adjustment Controls */}
        <div className="lg:col-span-7">
          <section className="bg-surface-container-lowest p-8 rounded-xl border border-outline-variant/10">
            <div className="flex items-center justify-between mb-10">
              <div>
                <h3 className="font-headline font-bold text-xl tracking-tight">Configuration Console</h3>
                <p className="text-sm text-on-surface-variant mt-1">Adjust operational limits for card ending in 4429</p>
              </div>
              <Landmark className="text-on-surface-variant/30 w-8 h-8" />
            </div>

            <div className="space-y-12">
              {/* Daily Purchase Limit */}
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-surface-container-low flex items-center justify-center">
                      <Calendar className="w-5 h-5 text-slate-600" />
                    </div>
                    <div>
                      <h4 className="font-headline font-bold text-sm">Daily Purchase Limit</h4>
                      <p className="text-xs text-on-surface-variant">Maximum spend per 24-hour cycle</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-on-surface-variant">$</span>
                      <span className="font-headline font-bold text-lg">{purchaseLimit.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
                <div className="px-2">
                  <input 
                    type="range" 
                    min="0" 
                    max="10000" 
                    step="100" 
                    value={purchaseLimit} 
                    onChange={(e) => setPurchaseLimit(parseInt(e.target.value))}
                    className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-black"
                  />
                  <div className="flex justify-between mt-2 text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                    <span>$0</span>
                    <span>$10,000 Max</span>
                  </div>
                </div>
              </div>

              {/* ATM Withdrawal Limit */}
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-surface-container-low flex items-center justify-center">
                      <Landmark className="w-5 h-5 text-slate-600" />
                    </div>
                    <div>
                      <h4 className="font-headline font-bold text-sm">Daily ATM Withdrawal</h4>
                      <p className="text-xs text-on-surface-variant">Cash withdrawal limit per day</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-on-surface-variant">$</span>
                      <span className="font-headline font-bold text-lg">{atmLimit.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
                <div className="px-2">
                  <input 
                    type="range" 
                    min="0" 
                    max="3000" 
                    step="50" 
                    value={atmLimit} 
                    onChange={(e) => setAtmLimit(parseInt(e.target.value))}
                    className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-black"
                  />
                  <div className="flex justify-between mt-2 text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                    <span>$0</span>
                    <span>$3,000 Max</span>
                  </div>
                </div>
              </div>

              {/* Monthly Transaction Limit */}
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-surface-container-low flex items-center justify-center">
                      <Calendar className="w-5 h-5 text-slate-600" />
                    </div>
                    <div>
                      <h4 className="font-headline font-bold text-sm">Total Monthly Cap</h4>
                      <p className="text-xs text-on-surface-variant">Aggregate spending limit per month</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-on-surface-variant">$</span>
                      <span className="font-headline font-bold text-lg">{monthlyCap.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
                <div className="px-2">
                  <input 
                    type="range" 
                    min="0" 
                    max="50000" 
                    step="500" 
                    value={monthlyCap} 
                    onChange={(e) => setMonthlyCap(parseInt(e.target.value))}
                    className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-black"
                  />
                  <div className="flex justify-between mt-2 text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                    <span>$0</span>
                    <span>$50,000 Max</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Bar */}
            <div className="mt-16 pt-8 border-t border-outline-variant/10 flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-2 text-on-surface-variant">
                <ShieldCheck className="text-secondary w-5 h-5" />
                <p className="text-[10px] font-bold uppercase tracking-widest">Biometric auth required for changes</p>
              </div>
              <div className="flex items-center gap-4 w-full sm:w-auto">
                <button 
                  onClick={() => onViewChange('card-management')}
                  className="flex-1 sm:flex-none px-8 py-3 text-on-surface-variant font-headline font-bold text-xs uppercase tracking-widest hover:text-primary transition-colors"
                >
                  Discard
                </button>
                <button 
                  onClick={() => onViewChange('card-management')}
                  className="flex-1 sm:flex-none px-10 py-3 bg-gradient-to-tr from-black to-primary-container text-white rounded-xl font-headline font-bold text-xs uppercase tracking-widest shadow-lg shadow-primary-container/20 hover:scale-105 active:scale-95 transition-all"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </section>

          {/* Security Info */}
          <div className="mt-6 flex gap-6">
            <div className="flex-1 bg-surface-container-high/40 p-4 rounded-xl flex items-start gap-3">
              <Info className="w-5 h-5 text-on-surface-variant mt-0.5" />
              <p className="text-xs text-on-surface-variant leading-relaxed">Changes to limits are applied instantly to both physical and digital wallets across all connected regions.</p>
            </div>
            <div className="flex-1 bg-surface-container-high/40 p-4 rounded-xl flex items-start gap-3">
              <History className="w-5 h-5 text-on-surface-variant mt-0.5" />
              <p className="text-xs text-on-surface-variant leading-relaxed">A detailed audit log of this adjustment will be available in your security dashboard for 12 months.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
