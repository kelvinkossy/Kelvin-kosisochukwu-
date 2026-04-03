import React, { useState } from 'react';
import { User, Transaction } from '../types';
import { 
  Wallet, TrendingUp, ArrowUpRight, ArrowDownLeft, 
  Smartphone, Zap, Globe, CreditCard, Plus, Eye, EyeOff,
  Bell, ChevronRight, Gift
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import TransactionList from './TransactionList';

interface DashboardProps {
  user: User;
  transactions: Transaction[];
  onNavigate: (view: string) => void;
  onTopUp: () => void;
  onTransactionClick: (txn: Transaction) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, transactions, onNavigate, onTopUp, onTransactionClick }) => {
  const [showBalance, setShowBalance] = useState(true);

  // Mock Chart Data
  const data = [
    { name: 'Mon', amount: 4000 },
    { name: 'Tue', amount: 3000 },
    { name: 'Wed', amount: 2000 },
    { name: 'Thu', amount: 2780 },
    { name: 'Fri', amount: 1890 },
    { name: 'Sat', amount: 2390 },
    { name: 'Sun', amount: 3490 },
  ];

  const quickActions = [
    { id: 'airtime', label: 'Airtime', icon: Smartphone, color: 'bg-blue-500' },
    { id: 'data', label: 'Data', icon: Smartphone, color: 'bg-purple-500' },
    { id: 'electricity', label: 'Electricity', icon: Zap, color: 'bg-yellow-500' },
    { id: 'remittance', label: 'Transfer', icon: ArrowUpRight, color: 'bg-indigo-500' },
    { id: 'betting', label: 'Betting', icon: Globe, color: 'bg-orange-500' },
    { id: 'cable', label: 'Cable TV', icon: Globe, color: 'bg-green-500' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Welcome & Balance Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Balance Card */}
        <div className="lg:col-span-2 bg-gradient-to-br from-slate-900 to-slate-800 dark:from-slate-950 dark:to-slate-900 rounded-3xl p-6 text-white shadow-xl relative overflow-hidden group">
          {/* Background Decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl group-hover:bg-white/10 transition-all duration-500"></div>
          
          <div className="relative z-10">
            <div className="flex justify-between items-start mb-8">
              <div>
                <p className="text-slate-400 text-sm font-medium mb-1">Total Balance</p>
                <div className="flex items-center gap-3">
                  <h1 className="text-4xl font-bold tracking-tight">
                    {showBalance ? `₦${user.balance.toLocaleString()}` : '••••••••'}
                  </h1>
                  <button 
                    onClick={() => setShowBalance(!showBalance)}
                    className="p-1.5 hover:bg-white/10 rounded-lg transition-colors text-slate-400 hover:text-white"
                  >
                    {showBalance ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>
              <button 
                onClick={onTopUp}
                className="flex items-center gap-2 px-4 py-2 bg-green-500 hover:bg-green-400 text-white rounded-xl font-semibold transition-all shadow-lg shadow-green-900/20 active:scale-95"
              >
                <Plus size={20} />
                Top Up
              </button>
            </div>

            <div className="flex gap-4">
              <div className="flex-1 bg-white/5 backdrop-blur-sm rounded-2xl p-4 border border-white/10 hover:bg-white/10 transition-colors cursor-pointer" onClick={() => onNavigate('transactions')}>
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-green-500/20 rounded-lg text-green-400">
                    <ArrowDownLeft size={18} />
                  </div>
                  <span className="text-sm text-slate-300">Income</span>
                </div>
                <p className="text-lg font-semibold">₦125,000</p>
              </div>
              <div className="flex-1 bg-white/5 backdrop-blur-sm rounded-2xl p-4 border border-white/10 hover:bg-white/10 transition-colors cursor-pointer" onClick={() => onNavigate('transactions')}>
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-red-500/20 rounded-lg text-red-400">
                    <ArrowUpRight size={18} />
                  </div>
                  <span className="text-sm text-slate-300">Spent</span>
                </div>
                <p className="text-lg font-semibold">₦45,200</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Promo / Ad Card */}
        <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-3xl p-6 text-white shadow-lg flex flex-col justify-between relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
          <div className="relative z-10">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center mb-4">
              <Gift size={24} className="text-white" />
            </div>
            <h3 className="text-xl font-bold mb-2">Refer & Earn ₦500</h3>
            <p className="text-indigo-100 text-sm mb-6">Invite your friends to Kosi Bills and earn bonus cash for every active user.</p>
            <button 
              onClick={() => onNavigate('referrals')}
              className="w-full py-3 bg-white text-indigo-600 font-bold rounded-xl hover:bg-indigo-50 transition-colors shadow-md"
            >
              Invite Friends
            </button>
          </div>
        </div>
      </div>

      {/* Quick Actions Grid */}
      <div>
        <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-4">Quick Actions</h3>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <button
                key={action.id}
                onClick={() => onNavigate(action.id)}
                className="flex flex-col items-center justify-center gap-3 p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 hover:border-indigo-500 dark:hover:border-indigo-500 hover:shadow-md transition-all group"
              >
                <div className={`w-12 h-12 ${action.color} rounded-2xl flex items-center justify-center text-white shadow-md group-hover:scale-110 transition-transform`}>
                  <Icon size={24} />
                </div>
                <span className="text-xs font-medium text-slate-600 dark:text-slate-300">{action.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Spending Chart */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-100 dark:border-slate-800 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-slate-800 dark:text-white">Weekly Spending</h3>
            <button onClick={() => onNavigate('analytics')} className="text-sm text-indigo-600 dark:text-indigo-400 font-medium hover:underline flex items-center gap-1">
              View Report <ChevronRight size={16} />
            </button>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#94a3b8', fontSize: 12}} 
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#94a3b8', fontSize: 12}} 
                  tickFormatter={(value) => `₦${value/1000}k`}
                />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  cursor={{ stroke: '#6366f1', strokeWidth: 2 }}
                />
                <Area 
                  type="monotone" 
                  dataKey="amount" 
                  stroke="#6366f1" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorAmount)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Transactions Mini List */}
        <div className="lg:col-span-1">
          <TransactionList 
            transactions={transactions} 
            limit={5} 
            onTransactionClick={onTransactionClick} 
          />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
