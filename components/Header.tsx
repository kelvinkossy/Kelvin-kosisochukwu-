import React, { useState, useRef, useEffect } from 'react';
import { Bell, Menu, Check, AlertTriangle, Info, X } from 'lucide-react';
import { User, Notification } from '../types';
import { MOCK_NOTIFICATIONS } from '../constants';

interface HeaderProps {
  toggleSidebar: () => void;
  title: string;
  user: User;
}

const Header: React.FC<HeaderProps> = ({ toggleSidebar, title, user }) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>(MOCK_NOTIFICATIONS);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(part => part[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const markAllRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between px-6 py-4 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="flex items-center gap-4">
        <button 
          onClick={toggleSidebar}
          className="p-2 -ml-2 text-slate-600 rounded-full hover:bg-slate-100 lg:hidden"
        >
          <Menu size={24} />
        </button>
        <h1 className="text-xl font-bold text-slate-800">{title}</h1>
      </div>

      <div className="flex items-center gap-4 relative">
        <div ref={dropdownRef}>
            <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className={`relative p-2 transition-colors rounded-full hover:bg-indigo-50 hover:text-indigo-600 ${showNotifications ? 'bg-indigo-50 text-indigo-600' : 'text-slate-500'}`}
            >
            <Bell size={20} />
            {unreadCount > 0 && (
                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
            )}
            </button>

            {/* Notification Dropdown */}
            {showNotifications && (
                <div className="absolute right-0 top-full mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden z-50 animate-[fade-in-down_0.2s_ease-out]">
                    <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                        <h3 className="font-semibold text-slate-800">Notifications</h3>
                        {unreadCount > 0 && (
                            <button onClick={markAllRead} className="text-xs text-indigo-600 font-medium hover:text-indigo-700">
                                Mark all as read
                            </button>
                        )}
                    </div>
                    <div className="max-h-[400px] overflow-y-auto">
                        {notifications.length === 0 ? (
                            <div className="p-8 text-center text-slate-500">
                                <p className="text-sm">No notifications</p>
                            </div>
                        ) : (
                            notifications.map(n => (
                                <div key={n.id} className={`p-4 border-b border-slate-50 hover:bg-slate-50 transition-colors flex gap-3 ${!n.read ? 'bg-indigo-50/30' : ''}`}>
                                    <div className={`mt-1 w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                                        n.type === 'success' ? 'bg-green-100 text-green-600' :
                                        n.type === 'alert' ? 'bg-red-100 text-red-600' :
                                        'bg-blue-100 text-blue-600'
                                    }`}>
                                        {n.type === 'success' ? <Check size={14} /> :
                                         n.type === 'alert' ? <AlertTriangle size={14} /> :
                                         <Info size={14} />}
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex justify-between items-start mb-1">
                                            <h4 className={`text-sm font-semibold ${!n.read ? 'text-slate-900' : 'text-slate-700'}`}>{n.title}</h4>
                                            <span className="text-[10px] text-slate-400">{n.time}</span>
                                        </div>
                                        <p className="text-xs text-slate-500 leading-relaxed">{n.message}</p>
                                    </div>
                                    {!n.read && <div className="w-2 h-2 bg-indigo-500 rounded-full mt-2 shrink-0"></div>}
                                </div>
                            ))
                        )}
                    </div>
                </div>
            )}
        </div>

        <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
          <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold text-sm border border-indigo-200">
            {getInitials(user.name)}
          </div>
          <span className="hidden text-sm font-medium text-slate-700 md:block">{user.name}</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
