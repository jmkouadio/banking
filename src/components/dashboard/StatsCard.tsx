import { TrendingUp } from 'lucide-react';
import { BankCard } from '@/components/ui/BankCard';
import { MonthlyStats } from '@/types/banking';

interface StatsCardProps {
  stats: MonthlyStats;
}

export const StatsCard = ({ stats }: StatsCardProps) => (
  <BankCard className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
    <h3 className="text-xl font-bold text-foreground mb-4">Statistiques du mois</h3>
    <div className="space-y-4">
      <div className="p-4 bg-success/10 rounded-xl">
        <p className="text-sm text-success mb-1 font-medium">Revenus ce mois</p>
        <p className="text-2xl font-bold text-success">+{stats.income.toLocaleString('fr-FR')} XOF</p>
      </div>
      <div className="p-4 bg-destructive/10 rounded-xl">
        <p className="text-sm text-destructive mb-1 font-medium">Dépenses ce mois</p>
        <p className="text-2xl font-bold text-destructive">-{stats.expenses.toLocaleString('fr-FR')} XOF</p>
      </div>
      <div className="p-4 bg-primary/10 rounded-xl">
        <p className="text-sm text-primary mb-1 font-medium">Économies</p>
        <p className="text-2xl font-bold text-primary">{stats.savings >= 0 ? '+' : ''}{stats.savings.toLocaleString('fr-FR')} XOF</p>
      </div>
    </div>
  </BankCard>
);

export const TipCard = ({ stats }: StatsCardProps) => (
  <BankCard className="bg-gradient-to-br from-warning to-warning/80 text-warning-foreground animate-slide-up" style={{ animationDelay: '0.2s' }}>
    <div className="flex items-start gap-3">
      <div className="p-2 bg-warning-foreground/20 rounded-lg">
        <TrendingUp className="w-5 h-5" />
      </div>
      <div>
        <h4 className="font-bold mb-2">Conseil du jour</h4>
        <p className="text-sm text-warning-foreground/90">
          {stats.savings > 0 
            ? `Excellent ! Vous avez économisé ${stats.savings.toLocaleString('fr-FR')} XOF ce mois-ci.`
            : "Essayez de réduire vos dépenses ce mois-ci pour atteindre vos objectifs."}
        </p>
      </div>
    </div>
  </BankCard>
);
