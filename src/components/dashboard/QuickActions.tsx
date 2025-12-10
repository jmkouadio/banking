import { Plus, Send, DollarSign, LucideIcon } from 'lucide-react';
import { TransactionType } from '@/types/banking';

interface QuickActionsProps {
  onActionClick: (type: TransactionType) => void;
}

interface ActionItem {
  id: TransactionType;
  icon: LucideIcon;
  label: string;
  bgColor: string;
  iconColor: string;
}

export const QuickActions = ({ onActionClick }: QuickActionsProps) => {
  const actions: ActionItem[] = [
    { id: 'deposit', icon: Plus, label: 'Dépôt', bgColor: 'bg-success/10', iconColor: 'text-success' },
    { id: 'transfer', icon: Send, label: 'Virement', bgColor: 'bg-primary/10', iconColor: 'text-primary' },
    { id: 'withdraw', icon: DollarSign, label: 'Retrait', bgColor: 'bg-warning/10', iconColor: 'text-warning' }
  ];

  return (
    <div className="grid grid-cols-3 gap-4">
      {actions.map(action => (
        <button
          key={action.id}
          onClick={() => onActionClick(action.id)}
          className="flex flex-col items-center gap-3 p-4 rounded-xl hover:bg-secondary transition-all duration-300 group"
        >
          <div className={`p-4 rounded-2xl ${action.bgColor} transition-transform duration-300 group-hover:scale-110`}>
            <action.icon className={`w-6 h-6 ${action.iconColor}`} />
          </div>
          <span className="text-sm font-medium text-foreground">{action.label}</span>
        </button>
      ))}
    </div>
  );
};
