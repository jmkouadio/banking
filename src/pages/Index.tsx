import { useState, useEffect } from 'react';
import { User, TransactionType, TRANSACTION_TYPES, Notification as NotificationType } from '@/types/banking';
import { AuthService } from '@/services/AuthService';
import { TransactionService } from '@/services/TransactionService';
import { LoginForm } from '@/components/auth/LoginForm';
import { RegisterForm } from '@/components/auth/RegisterForm';
import { Header, TabId } from '@/components/layout/Header';
import { Notification } from '@/components/layout/Notification';
import { TransactionModal } from '@/components/transactions/TransactionModal';
import { HomeTab } from '@/tabs/HomeTab';
import { TransactionsTab } from '@/tabs/TransactionsTab';
import { AnalyticsTab } from '@/tabs/AnalyticsTab';
import { SettingsTab } from '@/tabs/SettingsTab';

const Index = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isLogin, setIsLogin] = useState(true);
  const [showBalance, setShowBalance] = useState(true);
  const [activeModal, setActiveModal] = useState<TransactionType | null>(null);
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notification, setNotification] = useState<NotificationType | null>(null);

  useEffect(() => {
    const user = AuthService.getCurrentUser();
    if (user) {
      setCurrentUser(user);
    }
  }, []);

  const showNotificationMessage = (message: string, type: 'success' | 'error' = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    showNotificationMessage('Connexion réussie !');
  };

  const handleRegister = (user: User) => {
    setCurrentUser(user);
    AuthService.login(user.email, user.password);
    showNotificationMessage('Compte créé avec succès !');
  };

  const handleLogout = () => {
    AuthService.logout();
    setCurrentUser(null);
    setActiveTab('home');
    showNotificationMessage('Déconnexion réussie');
  };

  const handleTransaction = (amount: number, recipient: string | null = null) => {
    if (!currentUser || !activeModal) return;

    const validation = TransactionService.validateAmount(amount, currentUser.balance, activeModal);
    
    if (!validation.valid) {
      showNotificationMessage(validation.message || 'Erreur', 'error');
      return;
    }

    const transaction = TransactionService.createTransaction(activeModal, amount, recipient);
    const updatedUser: User = {
      ...currentUser,
      transactions: [transaction, ...currentUser.transactions],
      balance: activeModal === TRANSACTION_TYPES.DEPOSIT 
        ? currentUser.balance + amount 
        : currentUser.balance - amount
    };

    AuthService.updateUser(updatedUser);
    setCurrentUser(updatedUser);
    setActiveModal(null);
    showNotificationMessage('Transaction effectuée avec succès !');
  };

  if (!currentUser) {
    return isLogin ? (
      <LoginForm onLogin={handleLogin} onSwitchToRegister={() => setIsLogin(false)} />
    ) : (
      <RegisterForm onRegister={handleRegister} onSwitchToLogin={() => setIsLogin(true)} />
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Notification notification={notification} />
      
      <Header 
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'home' && (
          <HomeTab 
            user={currentUser} 
            onActionClick={setActiveModal}
            showBalance={showBalance}
            toggleBalance={() => setShowBalance(!showBalance)}
          />
        )}
        {activeTab === 'transactions' && <TransactionsTab user={currentUser} />}
        {activeTab === 'analytics' && <AnalyticsTab user={currentUser} />}
        {activeTab === 'settings' && (
          <SettingsTab 
            user={currentUser} 
            onLogout={handleLogout}
            onUserUpdate={setCurrentUser}
          />
        )}
      </main>

      <TransactionModal
        isOpen={activeModal !== null}
        onClose={() => setActiveModal(null)}
        type={activeModal}
        onSubmit={handleTransaction}
        userEmail={currentUser.email}
        userPhone={currentUser.phone}
      />
    </div>
  );
};

export default Index;
