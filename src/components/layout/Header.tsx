import { CreditCard, Menu, X, Home, History, TrendingUp, Settings, LucideIcon } from 'lucide-react';

export type TabId = 'home' | 'transactions' | 'analytics' | 'settings';

interface NavItem {
  id: TabId;
  icon: LucideIcon;
  label: string;
}

interface HeaderProps {
  activeTab: TabId;
  setActiveTab: (tab: TabId) => void;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
}

export const navItems: NavItem[] = [
  { id: 'home', icon: Home, label: 'Accueil' },
  { id: 'transactions', icon: History, label: 'Historique' },
  { id: 'analytics', icon: TrendingUp, label: 'Analytique' },
  { id: 'settings', icon: Settings, label: 'Paramètres' }
];

export const Header = ({ activeTab, setActiveTab, mobileMenuOpen, setMobileMenuOpen }: HeaderProps) => (
  <header className="bg-card/80 backdrop-blur-xl shadow-sm sticky top-0 z-40 border-b border-border">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center shadow-glow">
            <CreditCard className="w-6 h-6 text-primary-foreground" />
          </div>
          <h1 className="text-2xl font-bold text-gradient">
            BankApp
          </h1>
        </div>
        
        <nav className="hidden md:flex gap-1">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-300 ${
                activeTab === item.id 
                  ? 'bg-primary/10 text-primary shadow-sm' 
                  : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 hover:bg-secondary rounded-lg transition-colors"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <nav className="md:hidden mt-4 pb-2 space-y-1 animate-slide-up">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setMobileMenuOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                activeTab === item.id 
                  ? 'bg-primary/10 text-primary' 
                  : 'text-muted-foreground hover:bg-secondary'
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>
      )}
    </div>
  </header>
);
