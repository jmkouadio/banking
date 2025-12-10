import { CreditCard, Eye, EyeOff } from 'lucide-react';
import { BankCard } from '@/components/ui/BankCard';

interface BalanceCardProps {
  balance: number;
  showBalance: boolean;
  toggleBalance: () => void;
  userName: string;
}

export const BalanceCard = ({ balance, showBalance, toggleBalance, userName }: BalanceCardProps) => (
  <BankCard variant="gradient" className="animate-slide-up">
    <div className="flex justify-between items-start mb-8">
      <div>
        <p className="text-primary-foreground/70 text-sm mb-2 font-medium">Solde disponible</p>
        <div className="flex items-center gap-3">
          <h2 className="text-4xl font-bold tracking-tight">
            {showBalance ? `${balance.toLocaleString('fr-FR')} XOF` : '••••••••'}
          </h2>
          <button 
            onClick={toggleBalance} 
            className="p-2 hover:bg-primary-foreground/20 rounded-lg transition-colors"
          >
            {showBalance ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </button>
        </div>
      </div>
      <div className="p-3 bg-primary-foreground/20 rounded-xl">
        <CreditCard className="w-6 h-6" />
      </div>
    </div>
    <div className="flex justify-between items-end">
      <div>
        <p className="text-xs text-primary-foreground/60 mb-1 uppercase tracking-wider">Titulaire</p>
        <p className="font-semibold text-lg">{userName}</p>
      </div>
      <div className="text-right">
        <p className="text-xs text-primary-foreground/60 mb-1 uppercase tracking-wider">Validité</p>
        <p className="font-semibold">12/27</p>
      </div>
    </div>
    <div className="mt-6 flex gap-2">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="flex-1 h-1 bg-primary-foreground/30 rounded-full overflow-hidden">
          <div className="h-full w-full bg-primary-foreground/60 rounded-full" />
        </div>
      ))}
    </div>
  </BankCard>
);
