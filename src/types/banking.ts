export const TRANSACTION_TYPES = {
  DEPOSIT: 'deposit',
  WITHDRAW: 'withdraw',
  TRANSFER: 'transfer'
} as const;

export type TransactionType = typeof TRANSACTION_TYPES[keyof typeof TRANSACTION_TYPES];

export interface Transaction {
  id: number;
  type: TransactionType;
  amount: number;
  recipient: string | null;
  date: string;
  status: 'completed' | 'pending' | 'failed';
}

export interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  phone?: string;
  balance: number;
  transactions: Transaction[];
  createdAt: string;
}

export interface MonthlyStats {
  income: number;
  expenses: number;
  savings: number;
}

export interface ChartDataPoint {
  name: string;
  revenus: number;
  dépenses: number;
}

export interface CategoryData {
  name: string;
  value: number;
  color: string;
}

export interface Notification {
  message: string;
  type: 'success' | 'error';
}
