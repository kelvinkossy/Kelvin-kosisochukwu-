import { ServiceProvider, DataPlan, Transaction, Notification, Beneficiary, FxRate, VirtualCard, LoginSession, SavingsPlan, USSDCode, CryptoAsset, EventTicket, LoanOffer } from './types';

export const FX_RATES: FxRate[] = [
  { pair: 'USD/NGN', rate: 1250.50 },
  { pair: 'GBP/NGN', rate: 1580.20 },
  { pair: 'EUR/NGN', rate: 1340.10 },
];

export const MOCK_CRYPTO: CryptoAsset[] = [
  { 
    symbol: 'BTC', name: 'Bitcoin', balance: 0.0045, price: 65000, change24h: 2.5, color: 'text-orange-500',
    chartData: [{time:'10:00', value: 64000}, {time:'12:00', value: 64500}, {time:'14:00', value: 65000}, {time:'16:00', value: 64800}, {time:'18:00', value: 65200}]
  },
  { 
    symbol: 'USDT', name: 'Tether', balance: 150.00, price: 1.00, change24h: 0.01, color: 'text-green-500',
    chartData: [{time:'10:00', value: 1.00}, {time:'12:00', value: 1.00}, {time:'14:00', value: 1.00}, {time:'16:00', value: 1.00}, {time:'18:00', value: 1.00}]
  },
  { 
    symbol: 'ETH', name: 'Ethereum', balance: 0.12, price: 3400, change24h: -1.2, color: 'text-blue-500',
    chartData: [{time:'10:00', value: 3450}, {time:'12:00', value: 3420}, {time:'14:00', value: 3380}, {time:'16:00', value: 3400}, {time:'18:00', value: 3390}]
  }
];

export const MOCK_EVENTS: EventTicket[] = [
  { id: 'ev1', title: 'Davido Timeless Concert', date: 'Dec 24, 2024', location: 'Eko Hotel, Lagos', price: 25000, category: 'Concert', image: 'bg-purple-900' },
  { id: 'ev2', title: 'Black Panther 3', date: 'Showing Now', location: 'Genesis Cinema, PH', price: 5000, category: 'Movie', image: 'bg-slate-900' },
  { id: 'ev3', title: 'Lagos to Abuja (Air Peace)', date: 'Tomorrow', location: 'MMA2', price: 85000, category: 'Flight', image: 'bg-blue-800' },
];

export const LOAN_OFFERS: LoanOffer[] = [
  { id: 'ln1', amount: 10000, interest: 500, duration: 7, repaymentAmount: 10500 },
  { id: 'ln2', amount: 50000, interest: 4000, duration: 30, repaymentAmount: 54000 },
  { id: 'ln3', amount: 100000, interest: 12000, duration: 60, repaymentAmount: 112000 },
];

export const USSD_CODES: USSDCode[] = [
  { bank: 'GTBank', code: '*737#', logo: 'bg-orange-500' },
  { bank: 'Zenith', code: '*966#', logo: 'bg-red-600' },
  { bank: 'Access', code: '*901#', logo: 'bg-green-600' },
  { bank: 'UBA', code: '*919#', logo: 'bg-red-500' },
  { bank: 'First Bank', code: '*894#', logo: 'bg-blue-800' },
  { bank: 'FCMB', code: '*329#', logo: 'bg-purple-600' },
  { bank: 'Fidelity', code: '*770#', logo: 'bg-blue-600' },
  { bank: 'Union', code: '*826#', logo: 'bg-cyan-500' },
  { bank: 'Ecobank', code: '*326#', logo: 'bg-blue-400' },
  { bank: 'Stanbic', code: '*909#', logo: 'bg-blue-700' },
];

export const MOCK_SAVINGS: SavingsPlan[] = [
  { id: 'sv_1', type: 'TARGET', name: 'New Car Fund', targetAmount: 2000000, savedAmount: 450000, interestRate: 12, maturityDate: '2024-12-25', color: 'bg-purple-600', icon: 'Car' },
  { id: 'sv_2', type: 'LOCK', name: 'Rent 2024', targetAmount: 800000, savedAmount: 800000, interestRate: 15, maturityDate: '2024-06-01', color: 'bg-green-600', icon: 'Home' },
  { id: 'sv_3', type: 'FLEX', name: 'Rainy Day', savedAmount: 25000, interestRate: 8, color: 'bg-blue-500', icon: 'Umbrella' },
];

export const MOCK_CARDS: VirtualCard[] = [
  {
    id: 'vc_1',
    type: 'VISA',
    currency: 'USD',
    pan: '4242 4242 4242 9921',
    expiry: '12/26',
    cvv: '123',
    balance: 54.20,
    status: 'ACTIVE',
    nameOnCard: 'JOHN OKEKE',
    color: 'from-slate-900 to-slate-700'
  },
  {
    id: 'vc_2',
    type: 'VERVE',
    currency: 'NGN',
    pan: '5061 2345 6789 0000',
    expiry: '09/25',
    cvv: '456',
    balance: 2500.00,
    status: 'FROZEN',
    nameOnCard: 'JOHN OKEKE',
    color: 'from-green-600 to-teal-500'
  }
];

export const LOGIN_SESSIONS: LoginSession[] = [
  { id: 's1', device: 'iPhone 13 Pro', location: 'Port Harcourt, NG', ip: '192.168.1.1', lastActive: 'Just now', isCurrent: true },
  { id: 's2', device: 'Chrome on Windows', location: 'Lagos, NG', ip: '102.33.12.1', lastActive: '2 days ago', isCurrent: false },
];

export const PROVIDERS: ServiceProvider[] = [
  { id: 'mtn', name: 'MTN', logo: 'bg-yellow-400', colors: 'text-yellow-900' },
  { id: 'glo', name: 'Glo', logo: 'bg-green-600', colors: 'text-white' },
  { id: 'airtel', name: 'Airtel', logo: 'bg-red-600', colors: 'text-white' },
  { id: '9mobile', name: '9mobile', logo: 'bg-green-800', colors: 'text-white' },
];

export const DATA_PLANS: DataPlan[] = [
  { id: 'mtn-1', networkId: 'mtn', name: '1.5GB Monthly', price: 1200, validity: '30 Days' },
  { id: 'mtn-2', networkId: 'mtn', name: '2GB Weekly', price: 500, validity: '7 Days' },
  { id: 'glo-1', networkId: 'glo', name: '2.5GB Monthly', price: 1000, validity: '30 Days' },
  { id: 'airtel-1', networkId: 'airtel', name: '1.5GB Monthly', price: 1200, validity: '30 Days' },
];

export const ELECTRICITY_DISCOS = [
  'Ikeja Electric (IKEDC)',
  'Eko Electric (EKEDC)',
  'Abuja Electric (AEDC)',
  'Ibadan Electric (IBEDC)',
  'Port Harcourt Electric (PHED)',
  'Enugu Electric (EEDC)',
];

export const CABLE_PROVIDERS = [
  'DSTV',
  'GOTV',
  'Startimes',
];

export const BANKS = [
  { id: '044', name: 'Access Bank' },
  { id: '058', name: 'Guaranty Trust Bank (GTB)' },
  { id: '057', name: 'Zenith Bank' },
  { id: '033', name: 'United Bank for Africa (UBA)' },
  { id: '011', name: 'First Bank of Nigeria' },
  { id: '50211', name: 'Kuda Microfinance Bank' },
  { id: '999992', name: 'OPay' },
  { id: '999991', name: 'PalmPay' },
  { id: '000', name: 'Moniepoint' },
];

export const BETTING_PROVIDERS = [
  'Bet9ja',
  'SportyBet',
  '1xBet',
  'Merrybet',
  'BetKing',
];

export const MOCK_TRANSACTIONS: Transaction[] = [
  {
    id: 'TXN-1001',
    type: 'REMITTANCE',
    description: 'Received from Diaspora (USD)',
    amount: 125000,
    currency: 'NGN',
    date: '2023-10-25T10:30:00',
    status: 'SUCCESS',
    reference: 'KOSI-REM-8823',
    category: 'Transfer'
  },
  {
    id: 'TXN-1002',
    type: 'ELECTRICITY',
    description: 'PHED Token Purchase',
    amount: 5000,
    date: '2023-10-24T18:15:00',
    status: 'SUCCESS',
    reference: 'KOSI-9912',
    category: 'Bills'
  },
  {
    id: 'TXN-1005',
    type: 'TRANSFER',
    description: 'Transfer to Emeka - GTBank',
    amount: 15000,
    date: '2023-10-19T11:00:00',
    status: 'SUCCESS',
    reference: 'KOSI-5543',
    category: 'Transfer'
  }
];

export const MOCK_NOTIFICATIONS: Notification[] = [
  { id: '1', title: 'Money Received', message: 'You received ₦125,000 from John Doe (USA).', time: '2m ago', read: false, type: 'success' },
  { id: '2', title: 'KYC Verified', message: 'Your BVN has been verified successfully.', time: '1h ago', read: false, type: 'info' },
];

export const SAVED_BENEFICIARIES: Beneficiary[] = [
  { id: '1', name: 'Mom', number: '08035551234', network: 'mtn', avatar: 'bg-pink-100 text-pink-600' },
  { id: '2', name: 'Wife', number: '08098887777', network: '9mobile', avatar: 'bg-purple-100 text-purple-600' },
  { id: '3', name: 'Landlord', number: '0123456789', bank: '058', avatar: 'bg-blue-100 text-blue-600' },
];