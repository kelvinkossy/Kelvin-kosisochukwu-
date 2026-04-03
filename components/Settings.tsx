import React, { useState } from 'react';
import { User, Shield, Bell, HelpCircle, ChevronRight, LogOut, Moon, Fingerprint, Lock, Mail, Smartphone, Edit2, Check, X, Star, ChevronDown, ChevronUp, Monitor, MapPin, Clock, History } from 'lucide-react';
import { User as UserType, FAQ, LoginSession } from '../types';
import { LOGIN_SESSIONS } from '../constants';

interface SettingsProps {
  user: UserType;
  onUpdateUser: (updatedUser: Partial<UserType>) => void;
  darkMode: boolean;
  toggleDarkMode: () => void;
}

const FAQS: FAQ[] = [
    { question: 'How do I fund my wallet?', answer: 'You can fund your wallet by transferring to your dedicated virtual account number displayed on your dashboard, or by using your debit card securely via the "Fund Wallet" option.' },
    { question: 'What if my transaction fails?', answer: 'If a transaction fails, the money is automatically reversed to your wallet instantly. If it persists, please use the "Report Issue" button on the receipt.' },
    { question: 'Is Kosi Bills secure?', answer: 'Yes! We use bank-grade encryption and partner with licensed payment processors. Your PIN and biometrics add extra layers of security.' },
    { question: 'How do I contact support?', answer: 'You can reach us via email at support@kosibills.com or through our in-app chat assistant.' },
];

const Settings: React.FC<SettingsProps> = ({ user, onUpdateUser, darkMode, toggleDarkMode }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(user.name);
  const [editEmail, setEditEmail] = useState(user.email);
  const [editPhone, setEditPhone] = useState(user.phone || '08012345678');
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [showHistory, setShowHistory] = useState(false);

  const handleSave = () => {
    onUpdateUser({
        name: editName,
        email: editEmail,
        phone: editPhone
    });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditName(user.name);
    setEditEmail(user.email);
    setEditPhone(user.phone || '08012345678');
    setIsEditing(false);
  };

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  }

  return (
    <div className="max-w-4xl mx-auto pb-12">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-6">Settings</h2>

        <div className="space-y-6">
            {/* Profile Section */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-800">
                <div className="flex flex-col md:flex-row gap-6 items-start md:items-center pb-6 border-b border-slate-100 dark:border-slate-800">
                    <div className="relative">
                        <div className="w-20 h-20 rounded-full bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center text-indigo-700 dark:text-indigo-300 text-2xl font-bold border-4 border-white dark:border-slate-800 shadow-sm">
                            {user.name.slice(0, 2).toUpperCase()}
                        </div>
                        <button className="absolute bottom-0 right-0 p-1.5 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 border-2 border-white dark:border-slate-800">
                            <User size={14} />
                        </button>
                    </div>
                    
                    <div className="flex-1 w-full">
                        {isEditing ? (
                            <input 
                                type="text"
                                value={editName}
                                onChange={(e) => setEditName(e.target.value)}
                                className="text-lg font-bold text-slate-900 dark:text-white bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-1 w-full max-w-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                            />
                        ) : (
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">{user.name}</h3>
                        )}
                        <p className="text-slate-500 dark:text-slate-400 text-sm">Personal Account • <span className="text-green-600 dark:text-green-400 font-medium">{user.kycStatus}</span></p>
                    </div>

                    <div className="flex gap-2">
                        {isEditing ? (
                            <>
                                <button onClick={handleSave} className="px-4 py-2 bg-green-600 text-white rounded-xl font-medium text-sm hover:bg-green-700 transition-colors flex items-center gap-2">
                                    <Check size={16} /> Save
                                </button>
                                <button onClick={handleCancel} className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl font-medium text-sm hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors flex items-center gap-2">
                                    <X size={16} /> Cancel
                                </button>
                            </>
                        ) : (
                            <button onClick={() => setIsEditing(true)} className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl font-medium text-sm hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors flex items-center gap-2">
                                <Edit2 size={16} /> Edit Profile
                            </button>
                        )}
                    </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6">
                    <div>
                        <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Email Address</label>
                        <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300 h-10">
                            <div className="w-8 h-8 rounded-full bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-400 shrink-0">
                                <Mail size={16} />
                            </div>
                            {isEditing ? (
                                <input 
                                    type="email"
                                    value={editEmail}
                                    onChange={(e) => setEditEmail(e.target.value)}
                                    className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-1 w-full focus:ring-2 focus:ring-indigo-500 focus:outline-none text-sm text-slate-900 dark:text-white"
                                />
                            ) : (
                                <span>{user.email}</span>
                            )}
                        </div>
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Phone Number</label>
                        <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300 h-10">
                            <div className="w-8 h-8 rounded-full bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-400 shrink-0">
                                <Smartphone size={16} />
                            </div>
                            {isEditing ? (
                                <input 
                                    type="text"
                                    value={editPhone}
                                    onChange={(e) => setEditPhone(e.target.value)}
                                    className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-1 w-full focus:ring-2 focus:ring-indigo-500 focus:outline-none text-sm text-slate-900 dark:text-white"
                                />
                            ) : (
                                <span>{user.phone || 'Not set'}</span>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* General Settings */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-sm border border-slate-100 dark:border-slate-800">
                <div className="p-4 bg-slate-50/50 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800">
                    <h4 className="font-semibold text-slate-700 dark:text-slate-200">General Preferences</h4>
                </div>
                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                    <button onClick={toggleDarkMode} className="w-full flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                        <div className="flex items-center gap-4">
                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${darkMode ? 'bg-indigo-600 text-white' : 'bg-purple-100 text-purple-600'}`}>
                                <Moon size={20} />
                            </div>
                            <div className="text-left">
                                <p className="font-medium text-slate-900 dark:text-white">Dark Mode</p>
                                <p className="text-sm text-slate-500 dark:text-slate-400">{darkMode ? 'On' : 'Off'}</p>
                            </div>
                        </div>
                        <div className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${darkMode ? 'bg-indigo-600' : 'bg-slate-200'}`}>
                            <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${darkMode ? 'translate-x-6' : 'translate-x-1'}`} />
                        </div>
                    </button>
                     <button className="w-full flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                                <Bell size={20} />
                            </div>
                            <div className="text-left">
                                <p className="font-medium text-slate-900 dark:text-white">Notifications</p>
                                <p className="text-sm text-slate-500 dark:text-slate-400">Push & Email alerts</p>
                            </div>
                        </div>
                        <ChevronRight size={20} className="text-slate-400" />
                    </button>
                </div>
            </div>

            {/* Security Settings */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-sm border border-slate-100 dark:border-slate-800">
                <div className="p-4 bg-slate-50/50 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800">
                    <h4 className="font-semibold text-slate-700 dark:text-slate-200">Security</h4>
                </div>
                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                    <button className="w-full flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-xl bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 flex items-center justify-center">
                                <Fingerprint size={20} />
                            </div>
                            <div className="text-left">
                                <p className="font-medium text-slate-900 dark:text-white">Biometric Login</p>
                                <p className="text-sm text-slate-500 dark:text-slate-400">Face ID / Touch ID</p>
                            </div>
                        </div>
                        <div className="relative inline-flex h-6 w-11 items-center rounded-full bg-indigo-600">
                            <span className="inline-block h-4 w-4 transform rounded-full bg-white transition translate-x-6" />
                        </div>
                    </button>

                    <button 
                        onClick={() => setShowHistory(!showHistory)}
                        className="w-full flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                    >
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 flex items-center justify-center">
                                <History size={20} />
                            </div>
                            <div className="text-left">
                                <p className="font-medium text-slate-900 dark:text-white">Login History</p>
                                <p className="text-sm text-slate-500 dark:text-slate-400">View recent activity</p>
                            </div>
                        </div>
                        {showHistory ? <ChevronDown size={20} className="text-slate-400"/> : <ChevronRight size={20} className="text-slate-400" />}
                    </button>

                    {showHistory && (
                        <div className="bg-slate-50 dark:bg-slate-800/30 p-4 space-y-3">
                            {LOGIN_SESSIONS.map(session => (
                                <div key={session.id} className="flex items-center justify-between text-sm">
                                    <div className="flex items-center gap-3">
                                        <Monitor size={16} className="text-slate-400" />
                                        <div>
                                            <p className="font-medium text-slate-700 dark:text-slate-300">{session.device}</p>
                                            <p className="text-xs text-slate-500">{session.location} • {session.ip}</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        {session.isCurrent ? (
                                            <span className="text-xs font-bold text-green-600 bg-green-100 dark:bg-green-900/30 px-2 py-0.5 rounded-full">Current</span>
                                        ) : (
                                            <span className="text-xs text-slate-400">{session.lastActive}</span>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Help & Support (FAQ) */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-sm border border-slate-100 dark:border-slate-800">
                <div className="p-4 bg-slate-50/50 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800">
                    <h4 className="font-semibold text-slate-700 dark:text-slate-200">Frequently Asked Questions</h4>
                </div>
                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                    {FAQS.map((faq, idx) => (
                         <div key={idx} className="bg-white dark:bg-slate-900">
                            <button 
                                onClick={() => toggleFaq(idx)}
                                className="w-full flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-left"
                            >
                                <span className="font-medium text-slate-700 dark:text-slate-300 text-sm">{faq.question}</span>
                                {openFaq === idx ? <ChevronUp size={16} className="text-indigo-600" /> : <ChevronDown size={16} className="text-slate-400" />}
                            </button>
                            {openFaq === idx && (
                                <div className="px-4 pb-4 text-sm text-slate-500 dark:text-slate-400 leading-relaxed bg-slate-50/30 dark:bg-slate-800/30">
                                    {faq.answer}
                                </div>
                            )}
                         </div>
                    ))}
                </div>
            </div>
            
            {/* Rate Us */}
             <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg shadow-indigo-200 dark:shadow-none">
                <div className="flex items-center justify-between">
                    <div>
                        <h4 className="font-bold text-lg mb-1">Enjoying Kosi Bills?</h4>
                        <p className="text-indigo-100 text-sm">Please rate our app and help us improve!</p>
                    </div>
                    <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <button key={star} className="text-yellow-300 hover:scale-110 transition-transform">
                                <Star fill="currentColor" size={24} />
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div className="text-center pt-8">
                <p className="text-xs text-slate-400">Version 3.1.0 (Mega Update) • Built with Kosi AI</p>
            </div>
        </div>
    </div>
  );
};

export default Settings;