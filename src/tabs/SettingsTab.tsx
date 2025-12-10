import { useState } from 'react';
import { User as UserIcon, Mail, Phone, CreditCard, Lock, Bell, LogOut, ArrowUpRight } from 'lucide-react';
import { User } from '@/types/banking';
import { AuthService } from '@/services/AuthService';
import { BankCard } from '@/components/ui/BankCard';
import { BankButton } from '@/components/ui/BankButton';
import { BankInput } from '@/components/ui/BankInput';

interface SettingsTabProps {
  user: User;
  onLogout: () => void;
  onUserUpdate: (user: User) => void;
}

export const SettingsTab = ({ user, onLogout, onUserUpdate }: SettingsTabProps) => {
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({
    name: user.name,
    email: user.email,
    phone: user.phone || ''
  });
  const [notification, setNotification] = useState('');

  const handleSave = () => {
    const updatedUser = { ...user, ...formData };
    AuthService.updateUser(updatedUser);
    onUserUpdate(updatedUser);
    setEditMode(false);
    setNotification('Profil mis à jour avec succès');
    setTimeout(() => setNotification(''), 3000);
  };

  return (
    <div className="max-w-3xl space-y-6 animate-fade-in">
      {notification && (
        <div className="bg-success/10 text-success px-4 py-3 rounded-xl animate-slide-up">
          {notification}
        </div>
      )}

      <BankCard>
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold text-foreground">Profil utilisateur</h3>
          {!editMode && (
            <BankButton variant="secondary" onClick={() => setEditMode(true)}>
              Modifier
            </BankButton>
          )}
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-20 h-20 gradient-primary rounded-full flex items-center justify-center shadow-glow">
              <UserIcon className="w-10 h-10 text-primary-foreground" />
            </div>
            <div>
              <p className="text-xl font-bold text-foreground">{user.name}</p>
              <p className="text-muted-foreground">{user.email}</p>
            </div>
          </div>

          {editMode ? (
            <>
              <BankInput
                label="Nom complet"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
              <BankInput
                label="Email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
              <BankInput
                label="Téléphone"
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />

              <div className="flex gap-3 pt-4">
                <BankButton variant="secondary" onClick={() => setEditMode(false)} className="flex-1">
                  Annuler
                </BankButton>
                <BankButton onClick={handleSave} className="flex-1">
                  Sauvegarder
                </BankButton>
              </div>
            </>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-4 bg-secondary rounded-xl">
                <Mail className="w-5 h-5 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="font-semibold text-foreground">{user.email}</p>
                </div>
              </div>

              {user.phone && (
                <div className="flex items-center gap-3 p-4 bg-secondary rounded-xl">
                  <Phone className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Téléphone</p>
                    <p className="font-semibold text-foreground">{user.phone}</p>
                  </div>
                </div>
              )}

              <div className="flex items-center gap-3 p-4 bg-secondary rounded-xl">
                <CreditCard className="w-5 h-5 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Solde actuel</p>
                  <p className="font-semibold text-foreground">{user.balance.toLocaleString('fr-FR')} XOF</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </BankCard>

      <BankCard>
        <h3 className="text-xl font-bold text-foreground mb-4">Sécurité</h3>
        <div className="space-y-3">
          <button className="w-full flex items-center justify-between p-4 bg-secondary rounded-xl hover:bg-secondary/80 transition-colors">
            <div className="flex items-center gap-3">
              <Lock className="w-5 h-5 text-muted-foreground" />
              <span className="font-medium text-foreground">Changer le mot de passe</span>
            </div>
            <ArrowUpRight className="w-5 h-5 text-muted-foreground" />
          </button>

          <button className="w-full flex items-center justify-between p-4 bg-secondary rounded-xl hover:bg-secondary/80 transition-colors">
            <div className="flex items-center gap-3">
              <Bell className="w-5 h-5 text-muted-foreground" />
              <span className="font-medium text-foreground">Notifications</span>
            </div>
            <ArrowUpRight className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>
      </BankCard>

      <BankCard className="border-2 border-destructive/20">
        <h3 className="text-xl font-bold text-destructive mb-4">Zone de danger</h3>
        <BankButton variant="danger" onClick={onLogout} className="w-full">
          <LogOut className="w-5 h-5 mr-2 inline" />
          Se déconnecter
        </BankButton>
      </BankCard>
    </div>
  );
};
