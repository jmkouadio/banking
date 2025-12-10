import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { User, TransactionType } from '@/types/banking';
import { TransactionService } from '@/services/TransactionService';
import { BankCard } from '@/components/ui/BankCard';
import { BalanceCard } from '@/components/dashboard/BalanceCard';
import { QuickActions } from '@/components/dashboard/QuickActions';
import { StatsCard, TipCard } from '@/components/dashboard/StatsCard';
import { TransactionItem } from '@/components/transactions/TransactionItem';

interface HomeTabProps {
  user: User;
  onActionClick: (type: TransactionType) => void;
  showBalance: boolean;
  toggleBalance: () => void;
}

export const HomeTab = ({ user, onActionClick, showBalance, toggleBalance }: HomeTabProps) => {
  const stats = TransactionService.getMonthlyStats(user.transactions);
  const chartData = TransactionService.getChartData(user.transactions);

  return (
    <div className="grid lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-6">
        <BalanceCard 
          balance={user.balance}
          showBalance={showBalance}
          toggleBalance={toggleBalance}
          userName={user.name}
        />

        <BankCard className="animate-slide-up" style={{ animationDelay: '0.05s' }}>
          <h3 className="text-xl font-bold text-foreground mb-4">Actions rapides</h3>
          <QuickActions onActionClick={onActionClick} />
        </BankCard>

        <BankCard className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <h3 className="text-xl font-bold text-foreground mb-4">Activité des 7 derniers jours</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" />
              <YAxis stroke="hsl(var(--muted-foreground))" />
              <Tooltip 
                formatter={(value: number) => `${value.toLocaleString('fr-FR')} XOF`}
                contentStyle={{ 
                  backgroundColor: 'hsl(var(--card))', 
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '0.75rem'
                }}
              />
              <Legend />
              <Bar dataKey="revenus" fill="hsl(var(--success))" radius={[8, 8, 0, 0]} />
              <Bar dataKey="dépenses" fill="hsl(var(--destructive))" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </BankCard>

        <BankCard className="animate-slide-up" style={{ animationDelay: '0.15s' }}>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold text-foreground">Transactions récentes</h3>
          </div>
          <div className="space-y-2">
            {user.transactions.length > 0 ? (
              user.transactions.slice(0, 5).map(transaction => (
                <TransactionItem key={transaction.id} transaction={transaction} />
              ))
            ) : (
              <p className="text-muted-foreground text-center py-8">Aucune transaction</p>
            )}
          </div>
        </BankCard>
      </div>

      <div className="space-y-6">
        <StatsCard stats={stats} />
        <TipCard stats={stats} />
      </div>
    </div>
  );
};
