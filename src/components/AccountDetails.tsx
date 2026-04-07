import React from 'react';
import { ChevronRight, Filter, Calendar, ShoppingBag, Wallet, Utensils, Zap, Download, Shield, Bell } from 'lucide-react';
import { cn } from '@/src/lib/utils';

export const AccountDetails: React.FC = () => {
  return (
    <div className="space-y-10">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-end gap-6">
        <div>
          <nav className="flex items-center gap-2 mb-4 text-xs font-bold uppercase tracking-widest text-on-surface-variant">
            <span>Accounts</span>
            <ChevronRight className="w-3 h-3" />
            <span className="text-secondary">Checking Account</span>
          </nav>
          <h2 className="font-headline text-5xl font-extrabold tracking-tighter text-on-surface">Checking Account</h2>
          <p className="text-on-surface-variant mt-2 text-lg">**** **** **** 8291 • Premium Sovereign Access</p>
        </div>
        <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-outline-variant/15 text-right min-w-[320px]">
          <span className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Available Balance</span>
          <div className="flex items-baseline justify-end gap-1 mt-1">
            <span className="text-4xl font-headline font-extrabold">$142,905.</span>
            <span className="text-xl font-headline font-bold text-on-surface-variant">50</span>
          </div>
        </div>
      </div>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-12 gap-6">
        {/* Transaction History */}
        <div className="col-span-12 lg:col-span-8 bg-surface-container-low rounded-xl p-1 overflow-hidden">
          <div className="bg-surface-container-lowest rounded-xl h-full shadow-sm">
            {/* History Header */}
            <div className="p-6 border-b border-outline-variant/10 flex flex-col sm:flex-row justify-between items-center gap-4">
              <h3 className="font-headline text-xl font-bold">Transaction History</h3>
              <div className="flex items-center gap-3">
                <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-surface-container-highest text-on-surface text-sm font-medium hover:bg-surface-variant transition-colors">
                  <Filter className="w-4 h-4" />
                  Filters
                </button>
                <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-surface-container-highest text-on-surface text-sm font-medium hover:bg-surface-variant transition-colors">
                  <Calendar className="w-4 h-4" />
                  Date Range
                </button>
              </div>
            </div>
            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-separate border-spacing-0">
                <thead>
                  <tr className="text-on-surface-variant text-[11px] uppercase tracking-widest font-bold">
                    <th className="px-6 py-4">Transaction</th>
                    <th className="px-6 py-4">Category</th>
                    <th className="px-6 py-4">Date</th>
                    <th className="px-6 py-4 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  {[
                    { name: 'Equinox Luxury Fitness', meta: 'Membership Payment', category: 'Lifestyle', date: 'Oct 12, 2023', amount: '-$240.00', icon: ShoppingBag, color: 'text-on-surface', bg: 'bg-surface-container-high' },
                    { name: 'Internal Transfer', meta: 'From Savings Account', category: 'Transfers', date: 'Oct 10, 2023', amount: '+$15,000.00', icon: Wallet, color: 'text-secondary', bg: 'bg-secondary-container' },
                    { name: 'The Polo Bar', meta: 'Dining & Entertainment', category: 'Dining', date: 'Oct 09, 2023', amount: '-$842.15', icon: Utensils, color: 'text-on-surface', bg: 'bg-surface-container-high' },
                    { name: 'Tesla Supercharge', meta: 'Transportation', category: 'Utilities', date: 'Oct 08, 2023', amount: '-$18.42', icon: Zap, color: 'text-on-surface', bg: 'bg-surface-container-high' },
                  ].map((tx, i) => (
                    <tr key={i} className="hover:bg-surface-container-low transition-colors group cursor-pointer">
                      <td className="px-6 py-5 flex items-center gap-3">
                        <div className={cn("h-10 w-10 rounded-full flex items-center justify-center", tx.bg)}>
                          <tx.icon className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="font-bold text-on-surface">{tx.name}</p>
                          <p className="text-xs text-on-surface-variant">{tx.meta}</p>
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        <span className="px-3 py-1 rounded-full bg-surface-container-highest text-[10px] font-bold uppercase tracking-wider">{tx.category}</span>
                      </td>
                      <td className="px-6 py-5 text-on-surface-variant">{tx.date}</td>
                      <td className={cn("px-6 py-5 text-right font-headline font-bold", tx.color)}>{tx.amount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="p-6 text-center border-t border-outline-variant/10">
              <button className="text-sm font-bold text-secondary hover:underline underline-offset-4 tracking-tight">Load More Transactions</button>
            </div>
          </div>
        </div>

        {/* Sidebar Actions */}
        <div className="col-span-12 lg:col-span-4 space-y-6">
          <div className="bg-surface-container-lowest rounded-xl p-8 shadow-sm border border-outline-variant/15 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/5 rounded-full -mr-16 -mt-16 transition-transform group-hover:scale-110"></div>
            <h3 className="font-headline text-xl font-bold mb-6">Account Settings</h3>
            <div className="space-y-4">
              {[
                { label: 'Export Statement', icon: Download },
                { label: 'Manage Overdraft', icon: Shield },
                { label: 'Smart Alerts', icon: Bell },
              ].map((action, i) => (
                <button key={i} className="w-full flex items-center justify-between p-4 rounded-xl bg-surface hover:bg-surface-container-low transition-colors text-left">
                  <div className="flex items-center gap-3">
                    <action.icon className="w-5 h-5 text-on-surface-variant" />
                    <span className="text-sm font-semibold">{action.label}</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </button>
              ))}
            </div>
          </div>

          <div className="bg-primary-container rounded-xl p-8 text-white relative overflow-hidden h-64 flex flex-col justify-end">
            <div className="absolute inset-0 opacity-40 bg-[url('https://picsum.photos/seed/arch/800/600')] bg-cover bg-center"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-primary-container via-primary-container/60 to-transparent"></div>
            <div className="relative z-10">
              <h4 className="font-headline text-lg font-bold">Invest Your Surplus</h4>
              <p className="text-xs text-slate-300 mt-1 mb-4">You have $45k more than your 3-month average. Move it to your Treasury account for 5.2% APY.</p>
              <button className="bg-secondary text-white px-6 py-2 rounded-lg text-xs font-bold uppercase tracking-widest hover:brightness-110 transition-all">Optimize Wealth</button>
            </div>
          </div>

          <div className="bg-surface-container-low rounded-xl p-6">
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-4">Technical Details</h4>
            <div className="space-y-3">
              {[
                { label: 'Routing Number', value: '021000021' },
                { label: 'Swift Code', value: 'LEDG US 33' },
                { label: 'Interest Rate', value: '0.05% APY', color: 'text-secondary' },
              ].map((detail, i) => (
                <div key={i} className="flex justify-between text-xs">
                  <span className="text-on-surface-variant">{detail.label}</span>
                  <span className={cn("font-mono font-bold", detail.color)}>{detail.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
