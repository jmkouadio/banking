import { useState } from 'react';
import { X, Smartphone, Loader2 } from 'lucide-react';
import { TransactionType, TRANSACTION_TYPES } from '@/types/banking';
import { BankButton } from '@/components/ui/BankButton';
import { BankInput } from '@/components/ui/BankInput';
import { PaystackService } from '@/services/PaystackService';
import { toast } from 'sonner';

interface TransactionModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: TransactionType | null;
  onSubmit: (amount: number, recipient: string | null) => void;
  userEmail?: string;
  userPhone?: string;
}

export const TransactionModal = ({ isOpen, onClose, type, onSubmit, userEmail, userPhone }: TransactionModalProps) => {
  const [amount, setAmount] = useState('');
  const [recipient, setRecipient] = useState('');
  const [phone, setPhone] = useState(userPhone || '');
  const [email, setEmail] = useState(userEmail || '');
  const [useWave, setUseWave] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [pendingReference, setPendingReference] = useState<string | null>(null);

  if (!isOpen || !type) return null;

  const handleWaveDeposit = async () => {
    if (!email || !amount) {
      toast.error('Email et montant requis');
      return;
    }

    setIsLoading(true);
    try {
      const result = await PaystackService.initializePayment({
        email,
        amount: parseFloat(amount),
        phone: phone || undefined,
        channel: 'mobile_money',
      });

      if (result.success && result.authorization_url) {
        setPendingReference(result.reference || null);
        
        // Open payment popup
        PaystackService.openPaymentPopup(
          result.authorization_url,
          async (reference) => {
            // Verify payment
            const verification = await PaystackService.verifyPayment(reference);
            if (verification.success) {
              toast.success('Dépôt Wave réussi !');
              onSubmit(verification.amount || parseFloat(amount), null);
              resetForm();
            } else {
              toast.error('Le paiement n\'a pas été confirmé');
            }
            setIsLoading(false);
          },
          () => {
            // On close, verify if payment was made
            if (pendingReference) {
              verifyPendingPayment(pendingReference);
            } else {
              setIsLoading(false);
            }
          }
        );
      } else {
        toast.error(result.error || 'Erreur lors de l\'initialisation');
        setIsLoading(false);
      }
    } catch (error) {
      console.error('Wave deposit error:', error);
      toast.error('Une erreur est survenue');
      setIsLoading(false);
    }
  };

  const verifyPendingPayment = async (reference: string) => {
    const verification = await PaystackService.verifyPayment(reference);
    if (verification.success) {
      toast.success('Dépôt Wave réussi !');
      onSubmit(verification.amount || parseFloat(amount), null);
      resetForm();
    }
    setIsLoading(false);
    setPendingReference(null);
  };

  const handleWaveWithdraw = async () => {
    if (!phone || !amount) {
      toast.error('Numéro Wave et montant requis');
      return;
    }

    setIsLoading(true);
    try {
      const result = await PaystackService.initiateTransfer(
        parseFloat(amount),
        phone,
        'Retrait BankApp'
      );

      if (result.success) {
        toast.success('Retrait Wave initié avec succès !');
        onSubmit(parseFloat(amount), `Wave: ${phone}`);
        resetForm();
      } else {
        toast.error(result.error || 'Erreur lors du retrait');
      }
    } catch (error) {
      console.error('Wave withdraw error:', error);
      toast.error('Une erreur est survenue');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!amount || parseFloat(amount) <= 0) return;

    // For deposits and withdrawals with Wave enabled
    if (useWave && (type === TRANSACTION_TYPES.DEPOSIT || type === TRANSACTION_TYPES.WITHDRAW)) {
      if (type === TRANSACTION_TYPES.DEPOSIT) {
        handleWaveDeposit();
      } else {
        handleWaveWithdraw();
      }
      return;
    }

    // Standard transaction (transfer or non-Wave)
    if (type === TRANSACTION_TYPES.TRANSFER && !recipient) return;
    onSubmit(parseFloat(amount), recipient || null);
    resetForm();
  };

  const resetForm = () => {
    setAmount('');
    setRecipient('');
    setPhone(userPhone || '');
    setEmail(userEmail || '');
    onClose();
  };

  const titles: Record<TransactionType, string> = {
    deposit: 'Effectuer un dépôt',
    transfer: 'Faire un virement',
    withdraw: 'Effectuer un retrait'
  };

  const showWaveOption = type === TRANSACTION_TYPES.DEPOSIT || type === TRANSACTION_TYPES.WITHDRAW;

  return (
    <div className="fixed inset-0 bg-foreground/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
      <div className="bg-card rounded-2xl max-w-md w-full p-6 shadow-xl animate-scale-in">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold text-foreground">{titles[type]}</h3>
          <button 
            onClick={onClose} 
            className="p-2 hover:bg-secondary rounded-lg transition-colors"
            disabled={isLoading}
          >
            <X className="w-6 h-6 text-muted-foreground" />
          </button>
        </div>
        
        {showWaveOption && (
          <div className="mb-6">
            <label className="flex items-center gap-3 p-4 rounded-xl border-2 border-primary/20 bg-primary/5 cursor-pointer hover:bg-primary/10 transition-colors">
              <input
                type="checkbox"
                checked={useWave}
                onChange={(e) => setUseWave(e.target.checked)}
                className="w-5 h-5 accent-primary"
              />
              <Smartphone className="w-5 h-5 text-primary" />
              <div>
                <span className="font-semibold text-foreground">Utiliser Wave</span>
                <p className="text-sm text-muted-foreground">
                  {type === TRANSACTION_TYPES.DEPOSIT ? 'Payer via votre compte Wave' : 'Recevoir sur votre compte Wave'}
                </p>
              </div>
            </label>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {type === TRANSACTION_TYPES.TRANSFER && (
            <BankInput
              label="Destinataire"
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              placeholder="Nom du bénéficiaire"
              required
            />
          )}

          {useWave && type === TRANSACTION_TYPES.DEPOSIT && (
            <BankInput
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="votre@email.com"
              required
            />
          )}

          {useWave && (type === TRANSACTION_TYPES.DEPOSIT || type === TRANSACTION_TYPES.WITHDRAW) && (
            <BankInput
              label="Numéro Wave"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+225 XX XX XX XX XX"
              required={type === TRANSACTION_TYPES.WITHDRAW}
            />
          )}
          
          <BankInput
            label="Montant (XOF)"
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0"
            required
          />

          <div className="flex gap-3 pt-4">
            <BankButton 
              variant="secondary" 
              type="button" 
              onClick={onClose} 
              className="flex-1"
              disabled={isLoading}
            >
              Annuler
            </BankButton>
            <BankButton type="submit" className="flex-1" disabled={isLoading}>
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Traitement...
                </span>
              ) : (
                'Confirmer'
              )}
            </BankButton>
          </div>
        </form>
      </div>
    </div>
  );
};
