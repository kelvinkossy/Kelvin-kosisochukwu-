import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import TransactionList from './components/TransactionList';
import AiAssistant from './components/AiAssistant';
import PaymentForms from './components/PaymentForms';
import RemittanceForm from './components/RemittanceForm';
import AdminPanel from './components/AdminPanel';
import VirtualCards from './components/VirtualCards';
import Referrals from './components/Referrals';
import Savings from './components/Savings';
import AirtimeToCash from './components/AirtimeToCash';
import Analytics from './components/Analytics';
import RequestMoney from './components/RequestMoney';
import USSDLibrary from './components/USSDLibrary';
import CryptoWallet from './components/CryptoWallet';
import Loans from './components/Loans';
import Lifestyle from './components/Lifestyle';
import Education from './components/Education';
import Rewards from './components/Rewards';
import ReceiptModal from './components/ReceiptModal';
import Auth from './components/Auth';
import Settings from './components/Settings';
import { MOCK_TRANSACTIONS } from './constants';
import { Transaction, User } from './types';
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid 
} from 'recharts';
import { Plus, Wallet, TrendingUp, ShieldCheck, Eye, EyeOff, Copy, RotateCw, X, Gift, WifiOff, Download, QrCode } from 'lucide-react';

import Dashboard from './components/Dashboard';

// Mock user data fallback
const INITIAL_USER: User = {
  id: 'u1',
  name: "John Okeke",
  balance: 45000.50,
  email: "john.okeke@example.com",
  phone: "08012345678",
  kycStatus: 'VERIFIED',
  kycTier: 2,
  isAdmin: true,
  referralCode: 'KOSI-JOHN',
  referralEarnings: 2500,
  creditScore: 720,
  rewardPoints: 4500
};

const CHART_DATA = [
  { name: 'Mon', amount: 2000 },
  { name: 'Tue', amount: 1500 },
  { name: 'Wed', amount: 8000 },
  { name: 'Thu', amount: 4500 },
  { name: 'Fri', amount: 12000 },
  { name: 'Sat', amount: 3000 },
  { name: 'Sun', amount: 1000 },
];

function App() {
  // --- PERSISTENCE LOGIC ---
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('kosi_auth') === 'true';
  });
  
  const [user, setUser] = useState<User>(() => {
    const savedUser = localStorage.getItem('kosi_user');
    return savedUser ? JSON.parse(savedUser) : INITIAL_USER;
  });

  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const savedTxns = localStorage.getItem('kosi_transactions');
    return savedTxns ? JSON.parse(savedTxns) : MOCK_TRANSACTIONS;
  });

  const [darkMode, setDarkMode] = useState(() => {
      return localStorage.getItem('kosi_theme') === 'dark';
  });

  useEffect(() => {
    localStorage.setItem('kosi_auth', String(isAuthenticated));
  }, [isAuthenticated]);

  useEffect(() => {
    localStorage.setItem('kosi_user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('kosi_transactions', JSON.stringify(transactions));
  }, [transactions]);

  // Apply Dark Mode
  useEffect(() => {
      if (darkMode) {
          document.documentElement.classList.add('dark');
          localStorage.setItem('kosi_theme', 'dark');
      } else {
          document.documentElement.classList.remove('dark');
          localStorage.setItem('kosi_theme', 'light');
      }
  }, [darkMode]);


  // --- APP LOGIC ---
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeView, setActiveView] = useState('dashboard');
  const [notification, setNotification] = useState<{message: string, type: 'success' | 'error'} | null>(null);
  const [currentReceipt, setCurrentReceipt] = useState<Transaction | null>(null);
  
  const [showBalance, setShowBalance] = useState(true);
  const [loadingApp, setLoadingApp] = useState(true);
  const [greeting, setGreeting] = useState('Good Morning');
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [showReceiveModal, setShowReceiveModal] = useState(false);
  const [isOffline, setIsOffline] = useState(!navigator.onLine);
  const [isBlurred, setIsBlurred] = useState(false);

  // Offline detection
  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
        window.removeEventListener('online', handleOnline);
        window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Privacy Blur
  useEffect(() => {
      const handleVisibilityChange = () => {
          if (document.hidden) {
              setIsBlurred(true);
          } else {
              setIsBlurred(false);
          }
      };
      document.addEventListener('visibilitychange', handleVisibilityChange);
      return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, []);

  // Auto Logout (Session Timeout - 5 mins)
  useEffect(() => {
      if (!isAuthenticated) return;
      
      let timer: ReturnType<typeof setTimeout>;
      const resetTimer = () => {
          clearTimeout(timer);
          timer = setTimeout(() => {
              setIsAuthenticated(false);
              alert("Session timed out due to inactivity.");
          }, 5 * 60 * 1000); // 5 minutes
      };
      
      window.addEventListener('mousemove', resetTimer);
      window.addEventListener('keypress', resetTimer);
      window.addEventListener('click', resetTimer);
      
      resetTimer();
      
      return () => {
          clearTimeout(timer);
          window.removeEventListener('mousemove', resetTimer);
          window.removeEventListener('keypress', resetTimer);
          window.removeEventListener('click', resetTimer);
      };
  }, [isAuthenticated]);

  useEffect(() => {
    if (isAuthenticated) {
        setTimeout(() => setLoadingApp(false), 1500);
    }
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Good Morning');
    else if (hour < 18) setGreeting('Good Afternoon');
    else setGreeting('Good Evening');
  }, [isAuthenticated]);

  const handleLogin = () => {
    setIsAuthenticated(true);
    setActiveView('dashboard');
    setLoadingApp(true); 
  };

  const handleSignOut = () => {
    setShowLogoutConfirm(true);
  };

  const confirmSignOut = () => {
    setIsAuthenticated(false);
    setShowLogoutConfirm(false);
  };

  const handleUpdateUser = (updatedData: Partial<User>) => {
    setUser(prev => ({ ...prev, ...updatedData }));
    setNotification({ message: 'Profile updated successfully', type: 'success' });
    setTimeout(() => setNotification(null), 3000);
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setNotification({ message: `${label} copied!`, type: 'success' });
    setTimeout(() => setNotification(null), 2000);
  };

  const handlePaymentSuccess = (amount: number, description: string) => {
    const isFunding = activeView === 'funding' || activeView === 'airtime_cash';
    
    // Simple check for outbound
    if (!isFunding && activeView !== 'remittance' && user.balance < amount) {
        setNotification({ message: 'Insufficient balance!', type: 'error' });
        setTimeout(() => setNotification(null), 3000);
        return;
    }

    const newTxn: Transaction = {
        id: `TXN-${Date.now()}`,
        type: isFunding ? 'FUNDING' : activeView === 'withdraw' ? 'WITHDRAWAL' : activeView === 'remittance' ? 'REMITTANCE' : activeView.toUpperCase() as any,
        description,
        amount,
        date: new Date().toISOString(),
        status: 'SUCCESS',
        reference: `KOSI-${Math.floor(Math.random() * 100000)}`
    };

    const newBalance = isFunding ? user.balance + amount : user.balance - amount;

    setTransactions([newTxn, ...transactions]);
    setUser({ ...user, balance: newBalance });
    
    setCurrentReceipt(newTxn);
  };

  const handleTransactionClick = (txn: Transaction) => {
      if (txn.type === 'VIEW_ALL' as any) {
          setActiveView('transactions');
      } else {
          setCurrentReceipt(txn);
      }
  };

  const renderContent = () => {
    if (loadingApp && activeView === 'dashboard') {
        return (
            <div className="space-y-6 animate-pulse">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="md:col-span-2 h-64 bg-slate-200 dark:bg-slate-800 rounded-3xl"></div>
                    <div className="h-64 bg-slate-200 dark:bg-slate-800 rounded-3xl"></div>
                </div>
            </div>
        );
    }

    switch (activeView) {
      case 'dashboard':
        return (
          <Dashboard 
            user={user} 
            transactions={transactions} 
            onNavigate={setActiveView} 
            onTopUp={() => setActiveView('funding')}
            onTransactionClick={handleTransactionClick}
          />
        );
      
      case 'savings': return <Savings />;
      case 'analytics': return <Analytics transactions={transactions} />;
      case 'cards': return <VirtualCards />;
      case 'referrals': return <Referrals user={user} onCopy={copyToClipboard} />;
      case 'airtime_cash': return <AirtimeToCash onSuccess={handlePaymentSuccess} />;
      case 'ussd': return <USSDLibrary />;
      case 'request': return <RequestMoney />;
      case 'crypto': return <CryptoWallet />;
      case 'loans': return <Loans />;
      case 'lifestyle': return <Lifestyle />;
      case 'education': return <Education />;
      case 'rewards': return <Rewards />;

      case 'remittance':
          return (
             <div className="max-w-2xl mx-auto">
                <button onClick={() => setActiveView('dashboard')} className="mb-6 text-sm text-slate-500 hover:text-green-600 flex items-center gap-1">← Back to Dashboard</button>
                <RemittanceForm onSuccess={handlePaymentSuccess} />
             </div>
          );

      case 'withdraw':
         return (
             <div className="max-w-2xl mx-auto">
                <button onClick={() => setActiveView('dashboard')} className="mb-6 text-sm text-slate-500 hover:text-green-600 flex items-center gap-1">← Back to Dashboard</button>
                <PaymentForms type="TRANSFER" onSuccess={handlePaymentSuccess} /> {/* Reuse transfer form for withdraw to bank */}
             </div>
         );

      case 'admin':
          return <AdminPanel users={[user]} transactions={transactions} />;

      case 'airtime':
      case 'data':
      case 'electricity':
      case 'cable':
      case 'betting':
      case 'transfer':
      case 'funding':
        return (
            <div className="max-w-2xl mx-auto">
                <button onClick={() => setActiveView('dashboard')} className="mb-6 text-sm text-slate-500 hover:text-green-600 flex items-center gap-1">← Back to Dashboard</button>
                <PaymentForms type={activeView === 'funding' ? 'FUNDING' : activeView.toUpperCase() as any} onSuccess={handlePaymentSuccess} />
            </div>
        );

      case 'assistant':
        return <AiAssistant user={user} transactions={transactions} />;

      case 'settings':
        return <Settings user={user} onUpdateUser={handleUpdateUser} darkMode={darkMode} toggleDarkMode={() => setDarkMode(!darkMode)} />;

      case 'transactions':
        return <TransactionList transactions={transactions} onTransactionClick={setCurrentReceipt} />;

      default:
        return <div>Page not found</div>;
    }
  };

  if (!isAuthenticated) return <Auth onLogin={handleLogin} />;

  return (
    <div className={`flex h-screen bg-slate-50 dark:bg-slate-950 ${isBlurred ? 'privacy-blur' : ''}`}>
        <Sidebar 
            isOpen={sidebarOpen} 
            onClose={() => setSidebarOpen(false)} 
            activeView={activeView}
            onChangeView={setActiveView}
            onSignOut={handleSignOut}
            user={user}
        />
        
        <div className="flex-1 flex flex-col h-screen overflow-hidden relative">
            <Header 
                toggleSidebar={() => setSidebarOpen(!sidebarOpen)} 
                title={activeView === 'funding' ? 'Top Up' : activeView === 'dashboard' ? 'Overview' : activeView === 'remittance' ? 'Send Money' : activeView.charAt(0).toUpperCase() + activeView.slice(1)}
                user={user}
            />
            
            {/* Offline Banner */}
            {isOffline && (
                <div className="bg-slate-800 text-white px-4 py-2 flex items-center justify-center gap-2 text-sm font-medium">
                    <WifiOff size={16} />
                    You are offline. Some features may be limited.
                </div>
            )}

            <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
                {renderContent()}
            </main>

            {/* Logout Modal */}
            {showLogoutConfirm && (
                <div className="absolute inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
                    <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 max-w-sm w-full shadow-2xl animate-[scale-up_0.2s_ease-out]">
                        <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-2">Sign Out?</h3>
                        <div className="flex gap-3 mt-6">
                             <button onClick={() => setShowLogoutConfirm(false)} className="flex-1 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium rounded-xl">Cancel</button>
                            <button onClick={confirmSignOut} className="flex-1 py-2.5 bg-red-600 text-white font-medium rounded-xl">Sign Out</button>
                        </div>
                    </div>
                </div>
            )}

             {/* Receive Modal (QR) */}
             {showReceiveModal && (
                <div className="absolute inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
                    <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 max-w-sm w-full shadow-2xl text-center relative">
                         <button onClick={() => setShowReceiveModal(false)} className="absolute top-4 right-4 p-2 bg-slate-100 dark:bg-slate-800 rounded-full dark:text-white"><X size={20} /></button>
                        <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2">Receive Money</h3>
                        <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">Scan to pay @johnokeke</p>
                        <div className="w-48 h-48 bg-slate-900 dark:bg-white mx-auto rounded-xl flex items-center justify-center mb-6">
                            <QrCode size={100} className="text-white dark:text-slate-900" />
                        </div>
                        <div className="flex gap-2 justify-center">
                            <button className="flex items-center gap-2 px-4 py-2 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 rounded-lg text-sm font-bold">
                                <Copy size={16} /> Copy Link
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>

        <ReceiptModal transaction={currentReceipt} onClose={() => setCurrentReceipt(null)} />

        {notification && (
            <div className={`fixed bottom-6 right-6 px-6 py-4 rounded-xl shadow-2xl text-white font-medium animate-bounce z-[60] flex items-center gap-2 ${notification.type === 'success' ? 'bg-green-600' : 'bg-red-500'}`}>
                {notification.message}
            </div>
        )}
    </div>
  );
}

export default App;