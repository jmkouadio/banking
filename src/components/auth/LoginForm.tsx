import { useState } from 'react';
import { CreditCard } from 'lucide-react';
import { AuthService } from '@/services/AuthService';
import { User } from '@/types/banking';
import { BankCard } from '@/components/ui/BankCard';
import { BankButton } from '@/components/ui/BankButton';
import { BankInput } from '@/components/ui/BankInput';

interface LoginFormProps {
  onLogin: (user: User) => void;
  onSwitchToRegister: () => void;
}

export const LoginForm = ({ onLogin, onSwitchToRegister }: LoginFormProps) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = AuthService.login(email, password);
    if (result.success && result.user) {
      onLogin(result.user);
    } else {
      setError(result.message || 'Erreur de connexion');
    }
  };

  return (
    <div className="min-h-screen gradient-primary flex items-center justify-center p-4">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-foreground/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-primary-foreground/10 rounded-full blur-3xl" />
      </div>
      
      <BankCard className="max-w-md w-full relative z-10 animate-scale-in">
        <div className="text-center mb-8">
          <div className="w-16 h-16 gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-glow">
            <CreditCard className="w-8 h-8 text-primary-foreground" />
          </div>
          <h1 className="text-3xl font-bold text-gradient">
            BankApp
          </h1>
          <p className="text-muted-foreground mt-2">Connectez-vous à votre compte</p>
        </div>

        {error && (
          <div className="bg-destructive/10 text-destructive px-4 py-3 rounded-xl mb-4 animate-fade-in">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <BankInput
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="votre@email.com"
            required
          />
          <BankInput
            label="Mot de passe"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            required
          />

          <BankButton type="submit" className="w-full">
            Se connecter
          </BankButton>

          <div className="text-center">
            <button
              type="button"
              onClick={onSwitchToRegister}
              className="text-primary hover:text-primary/80 font-medium transition-colors"
            >
              Pas de compte ? Inscrivez-vous
            </button>
          </div>
        </form>
      </BankCard>
    </div>
  );
};
