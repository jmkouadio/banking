import { useState } from 'react';
import { User, TRANSACTION_TYPES, TransactionType } from '@/types/banking';
import { BankCard } from '@/components/ui/BankCard';
import { TransactionItem } from '@/components/transactions/TransactionItem';

interface TransactionsTabProps {
  user: User;
}

type FilterType = 'all' | TransactionType;

export const TransactionsTab = ({ user }: TransactionsTabProps) => {
  const [filter, setFilter] = useState<FilterType>('all');

  const filteredTransactions = filter === 'all' 
    ? user.transactions 
    : user.transactions.filter(t => t.type === filter);

  const filters: { id: FilterType; label: string; activeColor: string }[] = [
    { id: 'all', label: 'Tout', activeColor: 'bg-primary text-primary-foreground' },
    { id: TRANSACTION_TYPES.DEPOSIT, label: 'Dépôts', activeColor: 'bg-success text-success-foreground' },
    { id: TRANSACTION_TYPES.TRANSFER, label: 'Virements', activeColor: 'bg-primary text-primary-foreground' },
    { id: TRANSACTION_TYPES.WITHDRAW, label: 'Retraits', activeColor: 'bg-warning text-warning-foreground' }
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <BankCard>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <h3 className="text-2xl font-bold text-foreground">Historique des transactions</h3>
          <div className="flex gap-2 flex-wrap">
            {filters.map(f => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={`px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
                  filter === f.id 
                    ? f.activeColor 
                    : 'bg-secondary text-muted-foreground hover:bg-secondary/80'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          {filteredTransactions.length > 0 ? (
            filteredTransactions.map(transaction => (
              <TransactionItem key={transaction.id} transaction={transaction} />
            ))
          ) : (
            <p className="text-muted-foreground text-center py-12">Aucune transaction trouvée</p>
          )}
        </div>
      </BankCard>
    </div>
  );
};
