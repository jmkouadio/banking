import { cn } from '@/lib/utils';
import { InputHTMLAttributes } from 'react';

interface BankInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export const BankInput = ({ label, required, className, ...props }: BankInputProps) => (
  <div className="space-y-2">
    <label className="block text-sm font-medium text-foreground">
      {label} {required && <span className="text-destructive">*</span>}
    </label>
    <input
      className={cn(
        'w-full px-4 py-3 bg-secondary border border-border rounded-xl',
        'focus:ring-2 focus:ring-primary focus:border-transparent',
        'transition-all duration-200 placeholder:text-muted-foreground',
        className
      )}
      required={required}
      {...props}
    />
  </div>
);
