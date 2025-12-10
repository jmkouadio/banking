import { Transaction, TransactionType, TRANSACTION_TYPES, MonthlyStats, ChartDataPoint, CategoryData } from '@/types/banking';

interface ValidationResult {
  valid: boolean;
  message?: string;
}

export class TransactionService {
  static createTransaction(type: TransactionType, amount: number, recipient: string | null = null): Transaction {
    return {
      id: Date.now(),
      type,
      amount,
      recipient,
      date: new Date().toISOString(),
      status: 'completed'
    };
  }

  static validateAmount(amount: number, balance: number, type: TransactionType): ValidationResult {
    if (amount <= 0) return { valid: false, message: 'Le montant doit être positif' };
    if (type !== TRANSACTION_TYPES.DEPOSIT && amount > balance) {
      return { valid: false, message: 'Solde insuffisant' };
    }
    return { valid: true };
  }

  static getMonthlyStats(transactions: Transaction[]): MonthlyStats {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    const monthlyTransactions = transactions.filter(t => {
      const date = new Date(t.date);
      return date.getMonth() === currentMonth && date.getFullYear() === currentYear;
    });

    const income = monthlyTransactions
      .filter(t => t.type === TRANSACTION_TYPES.DEPOSIT)
      .reduce((sum, t) => sum + t.amount, 0);

    const expenses = monthlyTransactions
      .filter(t => t.type !== TRANSACTION_TYPES.DEPOSIT)
      .reduce((sum, t) => sum + t.amount, 0);

    return { income, expenses, savings: income - expenses };
  }

  static getChartData(transactions: Transaction[]): ChartDataPoint[] {
    const last7Days: ChartDataPoint[] = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dayName = date.toLocaleDateString('fr-FR', { weekday: 'short' });
      
      const dayTransactions = transactions.filter(t => {
        const tDate = new Date(t.date);
        return tDate.toDateString() === date.toDateString();
      });

      const income = dayTransactions
        .filter(t => t.type === TRANSACTION_TYPES.DEPOSIT)
        .reduce((sum, t) => sum + t.amount, 0);

      const expenses = dayTransactions
        .filter(t => t.type !== TRANSACTION_TYPES.DEPOSIT)
        .reduce((sum, t) => sum + t.amount, 0);

      last7Days.push({ name: dayName, revenus: income, dépenses: expenses });
    }
    return last7Days;
  }

  static getCategoryData(transactions: Transaction[]): CategoryData[] {
    const categories: CategoryData[] = [
      { name: 'Dépôts', value: 0, color: 'hsl(160 84% 39%)' },
      { name: 'Retraits', value: 0, color: 'hsl(38 92% 50%)' },
      { name: 'Virements', value: 0, color: 'hsl(239 84% 67%)' }
    ];

    transactions.forEach(t => {
      if (t.type === TRANSACTION_TYPES.DEPOSIT) categories[0].value += t.amount;
      else if (t.type === TRANSACTION_TYPES.WITHDRAW) categories[1].value += t.amount;
      else if (t.type === TRANSACTION_TYPES.TRANSFER) categories[2].value += t.amount;
    });

    return categories.filter(c => c.value > 0);
  }
}
