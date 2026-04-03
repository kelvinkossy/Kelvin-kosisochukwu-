export type ServiceType = 'AIRTIME' | 'DATA' | 'ELECTRICITY' | 'CABLE' | 'EDUCATION' | 'BETTING' | 'TRANSFER' | 'REMITTANCE' | 'WITHDRAWAL' | 'FUNDING' | 'CARD_FUND' | 'SAVINGS_DEPOSIT' | 'SAVINGS_WITHDRAWAL' | 'AIRTIME_CASH' | 'CRYPTO_BUY' | 'CRYPTO_SELL' | 'LOAN_DISBURSEMENT' | 'LOAN_REPAYMENT' | 'TICKET_PURCHASE';

export interface Transaction {
  id: string;
  type: ServiceType;
  description: string;
  amount: number;
  currency?: string; // NGN, USD, GBP, BTC, USDT
  date: string;
  status: 'SUCCESS' | 'PENDING' | 'FAILED';
  reference: string;
  category?: 'Bills' | 'Entertainment' | 'Transfer' | 'Savings' | 'Income' | 'Food' | 'Crypto' | 'Loan' | 'Education';
}

export interface User {
  id: string;
  name: string;
  balance: number;
  email: string;
  phone?: string;
  isAdmin?: boolean;
  kycStatus: 'VERIFIED' | 'PENDING' | 'UNVERIFIED';
  kycTier: 1 | 2 | 3;
  referralCode?: string;
  referralEarnings?: number;
  creditScore?: number;
  rewardPoints?: number;
}

export interface CryptoAsset {
  symbol: string;
  name: string;
  balance: number;
  price: number; // In USD
  change24h: number; // Percentage
  color: string;
  chartData: { time: string; value: number }[];
}

export interface LoanOffer {
  id: string;
  amount: number;
  interest: number;
  duration: number; // Days
  repaymentAmount: number;
}

export interface EventTicket {
  id: string;
  title: string;
  date: string;
  location: string;
  price: number;
  image: string;
  category: 'Concert' | 'Movie' | 'Flight';
}

export interface SavingsPlan {
  id: string;
  type: 'TARGET' | 'LOCK' | 'FLEX';
  name: string;
  targetAmount?: number;
  savedAmount: number;
  interestRate: number; // Percentage
  maturityDate?: string;
  color: string;
  icon: string;
}

export interface USSDCode {
  bank: string;
  code: string;
  logo: string; // color class
}

export interface VirtualCard {
  id: string;
  type: 'VERVE' | 'MASTERCARD' | 'VISA';
  currency: 'NGN' | 'USD';
  pan: string;
  expiry: string;
  cvv: string;
  balance: number;
  status: 'ACTIVE' | 'FROZEN';
  nameOnCard: string;
  color: string;
}

export interface LoginSession {
  id: string;
  device: string;
  location: string;
  ip: string;
  lastActive: string;
  isCurrent: boolean;
}

export interface ServiceProvider {
  id: string;
  name: string;
  logo: string; // url or icon name
  colors: string;
}

export interface DataPlan {
  id: string;
  networkId: string;
  name: string;
  price: number;
  validity: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
  isLoading?: boolean;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: 'info' | 'success' | 'alert';
}

export interface Beneficiary {
  id: string;
  name: string;
  number: string; // Phone or Account
  bank?: string; // For transfers
  network?: string; // For airtime
  avatar?: string; // Color class
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface FxRate {
  pair: string;
  rate: number;
}