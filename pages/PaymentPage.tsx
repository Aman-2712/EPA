import React, { useState } from 'react';
import { CartItem, Page } from '../types';

interface PaymentPageProps {
  cart: CartItem[];
  handlePlaceOrder: () => void;
  navigateTo: (page: Page) => void;
  t: (key: string) => string;
}

const PaymentPage: React.FC<PaymentPageProps> = ({ cart, handlePlaceOrder, navigateTo, t }) => {
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'online'>('online');
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const transportCharge = 50;
  const total = subtotal + transportCharge;

  return (
    <div className="p-4 md:p-6">
        <div className="max-w-2xl mx-auto">
            <div className="flex items-center mb-6">
                <button onClick={() => navigateTo(Page.Cart)} className="mr-4 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
                </button>
                <h1 className="text-2xl font-bold">{t('proceedToPayment')}</h1>
            </div>
            
            <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-4 mb-6">
                <h2 className="font-bold mb-2">{t('orderDetails')}</h2>
                <div className="space-y-2">
                <div className="flex justify-between text-gray-600 dark:text-gray-300"><span>{t('subtotal')}</span><span>₹{subtotal.toFixed(2)}</span></div>
                <div className="flex justify-between text-gray-600 dark:text-gray-300"><span>{t('transportCharge')}</span><span>₹{transportCharge.toFixed(2)}</span></div>
                <div className="flex justify-between font-bold text-xl border-t pt-2 mt-2 dark:border-gray-600"><span>{t('total')}</span><span>₹{total.toFixed(2)}</span></div>
                </div>
            </div>
            
            <div>
                <h2 className="text-lg font-bold mb-4">{t('paymentMethod')}</h2>
                <div className="space-y-4">
                <div onClick={() => setPaymentMethod('online')} className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${paymentMethod === 'online' ? 'border-primary bg-primary/5' : 'border-gray-300 dark:border-gray-600'}`}>
                    <h3 className="font-semibold">{t('onlinePayment')} (Stripe/Razorpay/UPI)</h3>
                </div>
                <div onClick={() => setPaymentMethod('cod')} className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${paymentMethod === 'cod' ? 'border-primary bg-primary/5' : 'border-gray-300 dark:border-gray-600'}`}>
                    <h3 className="font-semibold">{t('cod')}</h3>
                </div>
                </div>
            </div>

            <div className="mt-8 pt-4">
                <button onClick={handlePlaceOrder} className="w-full bg-primary text-white py-3 rounded-lg font-bold hover:bg-green-600 transition-colors">
                {t('payNow')} (₹{total.toFixed(2)})
                </button>
            </div>
        </div>
    </div>
  );
};

export default PaymentPage;