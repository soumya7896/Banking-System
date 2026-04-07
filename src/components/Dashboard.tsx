import React from 'react';
import { BarChart, Bar, XAxis, ResponsiveContainer, Tooltip, Cell } from 'recharts';
import { ShoppingCart, PlaySquare, Wallet, Send, Receipt, QrCode, Landmark, Plus, ArrowRight } from 'lucide-react';
import { cn } from '@/src/lib/utils';

const data = [
  { name: 'JAN', value: 40 },
  { name: 'FEB', value: 60 },
  { name: 'MAR', value: 45 },
  { name: 'APR', value: 85 },
  { name: 'MAY', value: 55 },
  { name: 'JUN', value: 75 },
  { name: 'JUL', value: 40 },
  { name: 'AUG', value: 65 },
];

export const Dashboard: React.FC = () => {
  return (
    <div className="grid grid-cols-12 gap-8">
      {/* Left Column */}
      <div className="col-span-12 lg:col-span-8 space-y-8">
        {/* Balance Hero */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 bg-primary-container rounded-xl p-8 text-white relative overflow-hidden editorial-shadow">
            <div className="relative z-10">
              <span className="font-headline uppercase tracking-widest text-[10px] opacity-70">Total Available Liquidity</span>
              <div className="flex items-baseline gap-2 mt-2">
                <h2 className="text-5xl font-extrabold font-headline">$142,850.00</h2>
                <span className="text-secondary-fixed text-sm font-bold">+2.4%</span>
              </div>
              <div className="mt-12 flex gap-12">
                <div>
                  <p className="text-[10px] uppercase tracking-widest opacity-50 mb-1">Checking</p>
                  <p className="text-xl font-headline font-bold">$42,300</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest opacity-50 mb-1">Savings</p>
                  <p className="text-xl font-headline font-bold">$100,550</p>
                </div>
              </div>
            </div>
            <div className="absolute -right-12 -bottom-12 w-64 h-64 bg-secondary/10 rounded-full blur-3xl"></div>
          </div>

          <div className="bg-surface-container-lowest rounded-xl p-6 editorial-shadow border border-outline-variant/10 flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <Landmark className="text-secondary w-6 h-6" />
              <span className="font-headline text-[10px] font-bold text-on-surface-variant">VISA PLATINUM</span>
            </div>
            <div className="mt-8">
              <p className="text-[10px] uppercase tracking-widest text-on-surface-variant mb-1">Current Card</p>
              <p className="text-lg font-headline font-bold tracking-widest">**** 9022</p>
            </div>
            <button className="mt-4 text-secondary text-[10px] font-bold uppercase tracking-widest flex items-center hover:underline">
              Manage Limits <ArrowRight className="w-3 h-3 ml-1" />
            </button>
          </div>
        </section>

        {/* Spending Chart */}
        <section className="bg-surface-container-lowest rounded-xl p-8 editorial-shadow">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h3 className="text-2xl font-bold font-headline">Spending Analytics</h3>
              <p className="text-sm text-on-surface-variant">Monthly treasury flow summary</p>
            </div>
            <div className="flex gap-2">
              <button className="px-3 py-1 text-[10px] font-bold uppercase tracking-widest bg-surface-container-highest rounded-full">Week</button>
              <button className="px-3 py-1 text-[10px] font-bold uppercase tracking-widest bg-black text-white rounded-full">Month</button>
            </div>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fontWeight: 700, fill: '#44474e' }}
                  dy={10}
                />
                <Tooltip cursor={{ fill: 'transparent' }} content={() => null} />
                <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.name === 'JUN' ? '#006a6a' : '#e1e3e4'} className="hover:fill-secondary transition-colors duration-300" />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* Recent Transactions */}
        <section className="bg-surface-container-low rounded-xl p-8">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-bold font-headline">Recent Transactions</h3>
            <button className="text-sm font-bold text-secondary">View Archives</button>
          </div>
          <div className="space-y-4">
            {[
              { name: 'Whole Foods Market', meta: 'Groceries • 2 hours ago', amount: '-$124.50', icon: ShoppingCart, color: 'text-error', bg: 'bg-surface-container-highest' },
              { name: 'Bloomberg Terminal', meta: 'Subscription • Yesterday', amount: '-$2,000.00', icon: Receipt, color: 'text-error', bg: 'bg-surface-container-highest' },
              { name: 'Sovereign Asset Management', meta: 'Salary • June 15', amount: '+$12,500.00', icon: Wallet, color: 'text-secondary', bg: 'bg-secondary-container' },
            ].map((tx, i) => (
              <div key={i} className="bg-surface-container-lowest p-4 rounded-xl flex items-center justify-between hover:bg-white transition-colors cursor-pointer border border-transparent hover:border-slate-200">
                <div className="flex items-center gap-4">
                  <div className={cn("w-12 h-12 rounded-full flex items-center justify-center", tx.bg)}>
                    <tx.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-bold text-sm">{tx.name}</p>
                    <p className="text-xs text-on-surface-variant">{tx.meta}</p>
                  </div>
                </div>
                <p className={cn("font-headline font-bold", tx.color)}>{tx.amount}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Right Column */}
      <div className="col-span-12 lg:col-span-4 space-y-8">
        {/* Quick Actions */}
        <section className="bg-surface-container-lowest rounded-xl p-8 editorial-shadow">
          <h3 className="text-lg font-bold font-headline mb-8">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-4">
            <button className="milled-metal-button text-white rounded-xl p-6 flex flex-col items-center gap-3 transition-transform active:scale-95">
              <Send className="w-6 h-6" />
              <span className="text-[10px] font-bold uppercase tracking-widest">Send Money</span>
            </button>
            <button className="bg-secondary text-white rounded-xl p-6 flex flex-col items-center gap-3 transition-transform active:scale-95">
              <Receipt className="w-6 h-6" />
              <span className="text-[10px] font-bold uppercase tracking-widest">Pay Bills</span>
            </button>
            <button className="bg-surface-container-high rounded-xl p-6 flex flex-col items-center gap-3 transition-transform active:scale-95 hover:bg-surface-container-highest">
              <QrCode className="w-6 h-6 text-primary" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-primary">Scan QR</span>
            </button>
            <button className="bg-surface-container-high rounded-xl p-6 flex flex-col items-center gap-3 transition-transform active:scale-95 hover:bg-surface-container-highest">
              <Landmark className="w-6 h-6 text-primary" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-primary">Investment</span>
            </button>
          </div>
        </section>

        {/* Wealth Intelligence */}
        <section className="bg-primary-container rounded-xl overflow-hidden relative editorial-shadow">
          <div className="h-40 w-full relative">
            <img 
              alt="Wealth management background" 
              className="w-full h-full object-cover opacity-60" 
              referrerPolicy="no-referrer"
              src="https://picsum.photos/seed/wealth/800/400" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary-container to-transparent"></div>
          </div>
          <div className="p-8 relative -mt-12">
            <div className="bg-secondary inline-block px-3 py-1 rounded-full text-[10px] font-bold text-white uppercase tracking-widest mb-4">Vault Intelligence</div>
            <h4 className="text-xl font-headline font-bold text-white mb-2">Automated Savings Opportunity</h4>
            <p className="text-sm text-slate-300 leading-relaxed mb-6">Based on your recent balance surge, moving $5,000 to your high-yield 'Emerald Vault' could generate an additional $220/yr in interest.</p>
            <button className="w-full bg-white text-primary font-bold py-3 rounded-xl hover:bg-surface-container transition-colors">Apply Strategy</button>
          </div>
        </section>

        {/* Recent Beneficiaries */}
        <section className="bg-surface-container-low rounded-xl p-8">
          <h3 className="text-lg font-bold font-headline mb-6">Recent Beneficiaries</h3>
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
            <div className="flex-shrink-0 flex flex-col items-center gap-2">
              <div className="w-14 h-14 rounded-full bg-secondary flex items-center justify-center text-white cursor-pointer hover:opacity-90 transition-opacity">
                <Plus className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-bold">New</span>
            </div>
            {[
              { name: 'Alex R.', seed: 'man1' },
              { name: 'Elena K.', seed: 'woman1' },
              { name: 'James W.', seed: 'man2' },
            ].map((b, i) => (
              <div key={i} className="flex-shrink-0 flex flex-col items-center gap-2">
                <img 
                  alt={b.name} 
                  className="w-14 h-14 rounded-full object-cover border-2 border-white shadow-sm cursor-pointer hover:ring-2 hover:ring-secondary transition-all" 
                  referrerPolicy="no-referrer"
                  src={`https://picsum.photos/seed/${b.seed}/100/100`} 
                />
                <span className="text-[10px] font-bold">{b.name}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
