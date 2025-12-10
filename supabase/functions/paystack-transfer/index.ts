import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const PAYSTACK_SECRET_KEY = Deno.env.get('PAYSTACK_SECRET_KEY');
    if (!PAYSTACK_SECRET_KEY) {
      throw new Error('PAYSTACK_SECRET_KEY is not configured');
    }

    const { amount, phone, reason } = await req.json();

    if (!amount || !phone) {
      throw new Error('Amount and phone number are required');
    }

    // Amount in kobo
    const amountInKobo = Math.round(amount * 100);

    console.log('Creating transfer recipient for Wave:', { phone, amount: amountInKobo });

    // Step 1: Create transfer recipient for mobile money
    const recipientResponse = await fetch('https://api.paystack.co/transferrecipient', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${PAYSTACK_SECRET_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        type: 'mobile_money',
        name: `Wave User ${phone}`,
        account_number: phone,
        bank_code: 'wave', // Wave provider code
        currency: 'XOF',
      }),
    });

    const recipientData = await recipientResponse.json();
    console.log('Recipient creation response:', recipientData);

    if (!recipientData.status) {
      throw new Error(recipientData.message || 'Failed to create transfer recipient');
    }

    const recipientCode = recipientData.data.recipient_code;

    // Step 2: Initiate transfer
    const transferResponse = await fetch('https://api.paystack.co/transfer', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${PAYSTACK_SECRET_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        source: 'balance',
        amount: amountInKobo,
        recipient: recipientCode,
        reason: reason || 'Retrait BankApp',
        currency: 'XOF',
      }),
    });

    const transferData = await transferResponse.json();
    console.log('Transfer response:', transferData);

    if (!transferData.status) {
      throw new Error(transferData.message || 'Transfer failed');
    }

    return new Response(JSON.stringify({
      success: true,
      transfer_code: transferData.data.transfer_code,
      reference: transferData.data.reference,
      status: transferData.data.status,
      amount: transferData.data.amount / 100,
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error: unknown) {
    console.error('Error initiating transfer:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return new Response(JSON.stringify({ 
      success: false, 
      error: errorMessage 
    }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
