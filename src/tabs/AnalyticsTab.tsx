import { ArrowDownLeft, ArrowUpRight, TrendingUp } from 'lucide-react';
import { LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { User } from '@/types/banking';
import { TransactionService } from '@/services/TransactionService';
import { BankCard } from '@/components/ui/BankCard';

interface AnalyticsTabProps {
  user: User;
}

export const AnalyticsTab = ({ user }: AnalyticsTabProps) => {
  const chartData = TransactionService.getChartData(user.transactions);
  const categoryData = TransactionService.getCategoryData(user.transactions);
  const stats = TransactionService.getMonthlyStats(user.transactions);

  const statCards = [
    { 
      icon: ArrowDownLeft, 
      label: 'Revenus totaux', 
      value: stats.income, 
      bgColor: 'bg-success/10', 
      iconColor: 'text-success' 
    },
    { 
      icon: ArrowUpRight, 
      label: 'Dépenses totales', 
      value: stats.expenses, 
      bgColor: 'bg-destructive/10', 
      iconColor: 'text-destructive' 
    },
    { 
      icon: TrendingUp, 
      label: 'Solde actuel', 
      value: user.balance, 
      bgColor: 'bg-primary/10', 
      iconColor: 'text-primary' 
    }
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="grid md:grid-cols-3 gap-6">
        {statCards.map((stat, index) => (
          <BankCard key={stat.label} className="animate-slide-up" style={{ animationDelay: `${index * 0.05}s` }}>
            <div className="flex items-center gap-4">
              <div className={`p-4 rounded-2xl ${stat.bgColor}`}>
                <stat.icon className={`w-8 h-8 ${stat.iconColor}`} />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="text-2xl font-bold text-foreground">{stat.value.toLocaleString('fr-FR')} XOF</p>
              </div>
            </div>
          </BankCard>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <BankCard className="animate-slide-up" style={{ animationDelay: '0.15s' }}>
          <h3 className="text-xl font-bold text-foreground mb-4">Évolution sur 7 jours</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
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
              <Line type="monotone" dataKey="revenus" stroke="hsl(var(--success))" strokeWidth={3} dot={{ fill: 'hsl(var(--success))' }} />
              <Line type="monotone" dataKey="dépenses" stroke="hsl(var(--destructive))" strokeWidth={3} dot={{ fill: 'hsl(var(--destructive))' }} />
            </LineChart>
          </ResponsiveContainer>
        </BankCard>

        <BankCard className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <h3 className="text-xl font-bold text-foreground mb-4">Répartition par catégorie</h3>
          {categoryData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(value: number) => `${value.toLocaleString('fr-FR')} XOF`}
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))', 
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '0.75rem'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-muted-foreground text-center py-12">Aucune donnée disponible</p>
          )}
        </BankCard>
      </div>
    </div>
  );
};
