import React, { useState } from 'react';
import { 
  LayoutDashboard, Smartphone, Zap, Tv, History, Bot, LogOut, X, 
  Gamepad2, ArrowRightLeft, Settings, Globe, Shield, Download, 
  CreditCard, Users, PiggyBank, PieChart, Phone, RefreshCw, 
  ArrowDownLeft, Bitcoin, Banknote, Plane, GraduationCap, Trophy,
  ChevronLeft, ChevronRight, MoreVertical
} from 'lucide-react';
import { User } from '../types';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  activeView: string;
  onChangeView: (view: string) => void;
  onSignOut: () => void;
  user: User;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose, activeView, onChangeView, onSignOut, user }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'crypto', label: 'Kosi Crypto', icon: Bitcoin, highlight: true },
    { id: 'loans', label: 'Loans & Credit', icon: Banknote },
    { id: 'savings', label: 'Savings & Wealth', icon: PiggyBank }, 
    { id: 'analytics', label: 'Analytics', icon: PieChart },
    { id: 'lifestyle', label: 'Lifestyle Hub', icon: Plane },
    { id: 'education', label: 'Education', icon: GraduationCap },
    { id: 'rewards', label: 'Rewards', icon: Trophy },
    { id: 'cards', label: 'Virtual Cards', icon: CreditCard },
    { id: 'remittance', label: 'Send Money', icon: Globe },
    { id: 'request', label: 'Request / Split', icon: ArrowDownLeft },
    { id: 'withdraw', label: 'Withdraw', icon: Download },
    { id: 'airtime_cash', label: 'Airtime to Cash', icon: RefreshCw },
    { id: 'ussd', label: 'USSD Codes', icon: Phone },
    { id: 'airtime', label: 'Buy Airtime', icon: Smartphone },
    { id: 'data', label: 'Buy Data', icon: Smartphone },
    { id: 'electricity', label: 'Electricity', icon: Zap },
    { id: 'cable', label: 'Cable TV', icon: Tv },
    { id: 'betting', label: 'Betting', icon: Gamepad2 },
    { id: 'referrals', label: 'Refer & Earn', icon: Users },
    { id: 'transactions', label: 'History', icon: History },
    { id: 'settings', label: 'Settings', icon: Settings },
    { id: 'assistant', label: 'Kosi AI', icon: Bot },
  ];

  if (user.isAdmin) {
    menuItems.push({ id: 'admin', label: 'Admin Panel', icon: Shield, highlight: true });
  }

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        ></div>
      )}

      {/* Sidebar Container */}
      <aside 
        className={`fixed inset-y-0 left-0 z-50 bg-slate-900 dark:bg-slate-950 text-white transition-all duration-300 ease-in-out lg:static lg:inset-0 border-r border-slate-800 flex flex-col ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        } ${isCollapsed ? 'lg:w-20' : 'lg:w-64'} w-64`}
      >
        {/* Header */}
        <div className={`flex items-center h-16 px-4 border-b border-slate-800 ${isCollapsed ? 'justify-center' : 'justify-between'}`}>
          <div className="flex items-center gap-2 overflow-hidden">
            <div className="w-8 h-8 min-w-[32px] bg-gradient-to-br from-green-500 to-teal-400 rounded-lg flex items-center justify-center shadow-lg shadow-green-900/20">
              <span className="font-bold text-white text-lg">K</span>
            </div>
            {!isCollapsed && (
              <span className="text-xl font-bold tracking-tight whitespace-nowrap">Kosi Wallet</span>
            )}
          </div>
          
          {/* Mobile Close */}
          <button onClick={onClose} className="text-slate-400 lg:hidden">
            <X size={24} />
          </button>

          {/* Desktop Collapse Toggle */}
          <button 
            onClick={() => setIsCollapsed(!isCollapsed)} 
            className="hidden lg:flex w-6 h-6 items-center justify-center rounded-md bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
          >
            {isCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto custom-scrollbar overflow-x-hidden">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => {
                  onChangeView(item.id);
                  if (window.innerWidth < 1024) onClose();
                }}
                title={isCollapsed ? item.label : ''}
                className={`flex items-center w-full p-3 text-sm font-medium rounded-xl transition-all duration-200 group relative ${
                  isActive 
                    ? 'bg-green-600 text-white shadow-lg shadow-green-900/50' 
                    : item.highlight 
                      ? 'bg-gradient-to-r from-teal-500/10 to-green-500/10 text-teal-400 border border-teal-500/30 hover:bg-slate-800'
                      : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                } ${isCollapsed ? 'justify-center' : ''}`}
              >
                <Icon size={20} className={`${isCollapsed ? '' : 'mr-3'} ${isActive ? 'text-white' : item.highlight ? 'text-teal-400' : 'text-slate-500 group-hover:text-white'}`} />
                
                {!isCollapsed && (
                  <span className="truncate">{item.label}</span>
                )}
                
                {/* Active Indicator for Collapsed Mode */}
                {isCollapsed && isActive && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-white rounded-r-full"></div>
                )}

                {/* Badge for Rewards */}
                {item.id === 'rewards' && (
                  <span className={`absolute ${isCollapsed ? 'top-2 right-2' : 'right-2 top-3'} w-2 h-2 bg-yellow-400 rounded-full animate-pulse`}></span>
                )}
              </button>
            );
          })}
        </nav>

        {/* User Profile Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-900 dark:bg-slate-950">
          <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'} mb-3`}>
            <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-xs font-bold text-white">
              {user.name.charAt(0)}
            </div>
            {!isCollapsed && (
              <div className="flex-1 overflow-hidden">
                <p className="text-sm font-medium text-white truncate">{user.name}</p>
                <p className="text-xs text-slate-500 truncate">{user.email}</p>
              </div>
            )}
            {!isCollapsed && (
              <button className="text-slate-400 hover:text-white">
                <MoreVertical size={16} />
              </button>
            )}
          </div>
          
          <button 
            onClick={onSignOut}
            className={`flex items-center w-full px-3 py-2 text-sm font-medium text-slate-400 rounded-lg hover:bg-slate-800 hover:text-white transition-colors ${isCollapsed ? 'justify-center' : ''}`}
            title="Sign Out"
          >
            <LogOut size={18} className={isCollapsed ? '' : 'mr-2'} />
            {!isCollapsed && "Sign Out"}
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;