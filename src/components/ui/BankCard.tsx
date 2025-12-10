import { cn } from '@/lib/utils';
import { ReactNode, CSSProperties } from 'react';

interface BankCardProps {
  children: ReactNode;
  className?: string;
  variant?: 'default' | 'gradient' | 'glass';
  style?: CSSProperties;
}

export const BankCard = ({ children, className, variant = 'default', style }: BankCardProps) => {
  const variants = {
    default: 'bg-card shadow-card',
    gradient: 'gradient-card text-primary-foreground shadow-glow',
    glass: 'glass shadow-lg'
  };

  return (
    <div 
      className={cn(
        'rounded-2xl p-6 transition-all duration-300',
        variants[variant],
        className
      )}
      style={style}
    >
      {children}
    </div>
  );
};
