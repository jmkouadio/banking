import { ArrowDownLeft, ArrowUpRight } from 'lucide-react';
import { Transaction, TRANSACTION_TYPES } from '@/types/banking';

interface TransactionItemProps {
  transaction: Transaction;
}

export const TransactionItem = ({ transaction }: TransactionItemProps) => {
  const isDeposit = transaction.type === TRANSACTION_TYPES.DEPOSIT;
  const Icon = isDeposit ? ArrowDownLeft : ArrowUpRight;
  
  return (
    <div className="flex items-center justify-between p-4 hover:bg-secondary rounded-xl transition-all duration-200 group">
      <div className="flex items-center gap-4">
        <div className={`p-3 rounded-xl transition-transform duration-300 group-hover:scale-110 ${
          isDeposit ? 'bg-success/10' : 'bg-destructive/10'
        }`}>
          <Icon className={`w-5 h-5 ${isDeposit ? 'text-success' : 'text-destructive'}`} />
        </div>
        <div>
          <p className="font-semibold text-foreground">
            {transaction.type === TRANSACTION_TYPES.TRANSFER ? transaction.recipient : 
             transaction.type === TRANSACTION_TYPES.DEPOSIT ? 'Dépôt' : 'Retrait'}
          </p>
          <p className="text-sm text-muted-foreground">
            {new Date(transaction.date).toLocaleDateString('fr-FR', { 
              day: '2-digit', 
              month: 'short', 
              hour: '2-digit', 
              minute: '2-digit' 
            })}
          </p>
        </div>
      </div>
      <p className={`font-bold text-lg ${isDeposit ? 'text-success' : 'text-destructive'}`}>
        {isDeposit ? '+' : '-'}{transaction.amount.toLocaleString('fr-FR')} XOF
      </p>
    </div>
  );
};
