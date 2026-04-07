import React from 'react';
import { Shield, Clock, ArrowUpDown, Building2, Car, Zap, Info } from 'lucide-react';
import { cn } from '@/src/lib/utils';

export const Transfers: React.FC = () => {
  return (
    <div className="space-y-10">
      <header className="mb-12">
        <h2 className="text-4xl font-extrabold font-headline tracking-tight mb-2">Transfers & Payments</h2>
        <p className="text-on-surface-variant font-medium">Move your capital with architectural precision.</p>
      </header>

      <div className="grid grid-cols-12 gap-8">
        {/* Send Money Form */}
        <div className="col-span-12 lg:col-span-8 bg-surface-container-lowest p-8 rounded-xl shadow-sm border border-outline-variant/10">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-xl font-bold font-headline">Send Money</h3>
              <p className="text-sm text-on-surface-variant">External wire or peer-to-peer transfer</p>
            </div>
            <div className="flex gap-2 items-center">
              <Shield className="text-secondary w-5 h-5" />
              <span className="text-[10px] uppercase tracking-widest font-bold text-secondary">End-to-End Encrypted</span>
            </div>
          </div>

          <form className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div className="col-span-2 md:col-span-1">
                <label className="block text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-2">Recipient Name</label>
                <input 
                  className="w-full bg-surface-container-high border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-secondary/30 transition-all" 
                  placeholder="Legal entity or name" 
                  type="text" 
                />
              </div>
              <div className="col-span-2 md:col-span-1">
                <label className="block text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-2">Recipient IBAN / Account</label>
                <input 
                  className="w-full bg-surface-container-high border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-secondary/30 transition-all font-mono" 
                  placeholder="GB00 0000 0000 0000 00" 
                  type="text" 
                />
              </div>
            </div>

            <div className="relative group">
              <label className="block text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-2">Amount (USD)</label>
              <div className="flex items-center">
                <span className="absolute left-6 text-2xl font-headline font-extrabold text-on-surface-variant">$</span>
                <input 
                  className="w-full bg-surface-container-high border-none rounded-xl pl-12 pr-4 py-6 text-4xl font-headline font-extrabold focus:ring-2 focus:ring-secondary/30 transition-all" 
                  type="number" 
                  defaultValue="0.00" 
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-3 py-2">
              {['Alexander Thorne', 'Luxury Estates Ltd', '+ New Recipient'].map((saved, i) => (
                <button 
                  key={i}
                  className="px-4 py-2 rounded-full border border-outline-variant/30 text-xs font-bold hover:bg-surface-container-high transition-colors" 
                  type="button"
                >
                  {saved.startsWith('+') ? saved : `Saved: ${saved}`}
                </button>
              ))}
            </div>

            <div className="pt-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-on-surface-variant" />
                <span className="text-xs font-medium text-on-surface-variant">Instant processing available</span>
              </div>
              <button className="bg-black text-white px-10 py-4 rounded-xl font-bold font-headline hover:opacity-90 active:scale-95 transition-all shadow-xl">
                Confirm & Authorize
              </button>
            </div>
          </form>
        </div>

        {/* Internal Movement */}
        <div className="col-span-12 lg:col-span-4 flex flex-col gap-8">
          <div className="bg-primary-container text-white p-8 rounded-xl shadow-lg relative overflow-hidden group">
            <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-secondary-fixed via-transparent to-transparent"></div>
            <h3 className="text-xl font-bold font-headline mb-6 relative z-10">Internal Movement</h3>
            <div className="space-y-4 relative z-10">
              <div className="bg-white/5 p-4 rounded-xl hover:bg-white/10 transition-colors cursor-pointer border border-white/5">
                <p className="text-[10px] uppercase tracking-widest text-slate-400 mb-1">From Account</p>
                <div className="flex justify-between items-end">
                  <span className="font-bold text-sm">Checking (..8820)</span>
                  <span className="text-lg font-extrabold font-headline">$42,904.50</span>
                </div>
              </div>
              <div className="flex justify-center -my-2 relative z-20">
                <button className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center shadow-lg hover:scale-110 active:scale-90 transition-all">
                  <ArrowUpDown className="w-5 h-5 text-white" />
                </button>
              </div>
              <div className="bg-white/5 p-4 rounded-xl hover:bg-white/10 transition-colors cursor-pointer border border-white/5">
                <p className="text-[10px] uppercase tracking-widest text-slate-400 mb-1">To Account</p>
                <div className="flex justify-between items-end">
                  <span className="font-bold text-sm">Wealth Savings (..1104)</span>
                  <span className="text-lg font-extrabold font-headline">$814,200.00</span>
                </div>
              </div>
            </div>
            <button className="w-full mt-6 py-3 rounded-xl bg-white text-primary-container font-extrabold text-sm hover:bg-secondary-fixed transition-colors">
              Execute Internal Transfer
            </button>
          </div>

          <div className="bg-surface-container-low p-8 rounded-xl border border-outline-variant/10">
            <div className="flex items-center gap-3 mb-4">
              <Info className="text-secondary w-5 h-5" />
              <h4 className="text-xs font-bold uppercase tracking-widest">Global Markets Note</h4>
            </div>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              Currency exchange rates for GBP/USD are currently fluctuating. Consider checking our "Archives" for favorable market windows before high-volume transfers.
            </p>
          </div>
        </div>

        {/* Scheduled Payments */}
        <div className="col-span-12 bg-surface-container-lowest p-8 rounded-xl shadow-sm border border-outline-variant/10">
          <div className="flex items-center justify-between mb-10">
            <h3 className="text-xl font-bold font-headline">Scheduled & Standing Orders</h3>
            <button className="text-xs font-bold uppercase tracking-widest text-secondary hover:underline transition-all">View Full Archive</button>
          </div>
          <div className="space-y-2">
            {[
              { name: 'Mortgage - Prime Residences', meta: 'Scheduled for Oct 1st • Monthly', amount: '$12,450.00', status: 'Pending', icon: Building2 },
              { name: 'Automotive Lease - Porsche Financial', meta: 'Scheduled for Oct 5th • Monthly', amount: '$2,140.00', status: 'Pending', icon: Car },
              { name: 'Utility - Metropolitan Grid', meta: 'Scheduled for Oct 12th • One-time', amount: '$482.12', status: 'Processing', icon: Zap },
            ].map((order, i) => (
              <div key={i} className="flex items-center justify-between p-4 rounded-xl hover:bg-surface-container-low transition-all group">
                <div className="flex items-center gap-6">
                  <div className="w-12 h-12 bg-surface-container-high rounded-xl flex items-center justify-center text-on-surface-variant group-hover:bg-white transition-colors">
                    <order.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm">{order.name}</h4>
                    <p className="text-xs text-on-surface-variant">{order.meta}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-extrabold font-headline">{order.amount}</p>
                  <span className={cn(
                    "text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full",
                    order.status === 'Pending' ? "text-secondary-container bg-secondary/10" : "text-slate-400 bg-slate-100"
                  )}>
                    {order.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
