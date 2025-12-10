import { supabase } from "@/integrations/supabase/client";

interface InitializePaymentParams {
  email: string;
  amount: number;
  phone?: string;
  channel?: 'mobile_money' | 'card';
}

interface InitializePaymentResponse {
  success: boolean;
  authorization_url?: string;
  access_code?: string;
  reference?: string;
  error?: string;
}

interface VerifyPaymentResponse {
  success: boolean;
  status?: string;
  amount?: number;
  currency?: string;
  reference?: string;
  channel?: string;
  paid_at?: string;
  error?: string;
}

interface TransferResponse {
  success: boolean;
  transfer_code?: string;
  reference?: string;
  status?: string;
  amount?: number;
  error?: string;
}

export class PaystackService {
  static async initializePayment(params: InitializePaymentParams): Promise<InitializePaymentResponse> {
    try {
      const { data, error } = await supabase.functions.invoke('paystack-initialize', {
        body: params,
      });

      if (error) {
        console.error('Paystack initialization error:', error);
        return { success: false, error: error.message };
      }

      return data as InitializePaymentResponse;
    } catch (err) {
      console.error('Error calling paystack-initialize:', err);
      return { success: false, error: 'Une erreur est survenue' };
    }
  }

  static async verifyPayment(reference: string): Promise<VerifyPaymentResponse> {
    try {
      const { data, error } = await supabase.functions.invoke('paystack-verify', {
        body: { reference },
      });

      if (error) {
        console.error('Paystack verification error:', error);
        return { success: false, error: error.message };
      }

      return data as VerifyPaymentResponse;
    } catch (err) {
      console.error('Error calling paystack-verify:', err);
      return { success: false, error: 'Une erreur est survenue' };
    }
  }

  static async initiateTransfer(amount: number, phone: string, reason?: string): Promise<TransferResponse> {
    try {
      const { data, error } = await supabase.functions.invoke('paystack-transfer', {
        body: { amount, phone, reason },
      });

      if (error) {
        console.error('Paystack transfer error:', error);
        return { success: false, error: error.message };
      }

      return data as TransferResponse;
    } catch (err) {
      console.error('Error calling paystack-transfer:', err);
      return { success: false, error: 'Une erreur est survenue' };
    }
  }

  static openPaymentPopup(authorizationUrl: string, onSuccess: (reference: string) => void, onClose: () => void) {
    const popup = window.open(authorizationUrl, 'paystack_payment', 'width=600,height=700,left=200,top=100');
    
    const checkPopup = setInterval(() => {
      if (popup?.closed) {
        clearInterval(checkPopup);
        onClose();
      }
    }, 500);

    // Listen for message from popup (if callback URL posts back)
    window.addEventListener('message', (event) => {
      if (event.data?.reference) {
        clearInterval(checkPopup);
        popup?.close();
        onSuccess(event.data.reference);
      }
    });
  }
}
