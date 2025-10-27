
import React from 'react';
import { Page } from '../types';

interface OrderConfirmationPageProps {
  navigateTo: (page: Page) => void;
  t: (key: string) => string;
}

const OrderConfirmationPage: React.FC<OrderConfirmationPageProps> = ({ navigateTo, t }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center p-8 animate-fade-in">
      <div className="w-24 h-24 bg-green-100 dark:bg-green-900/50 rounded-full flex items-center justify-center mb-6">
        <svg className="w-16 h-16 text-primary dark:text-primary-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
      </div>
      <h1 className="text-2xl font-bold mb-2">{t('orderSuccess')}</h1>
      <p className="text-gray-500 dark:text-gray-400 mb-8">{t('deliveryTime')}</p>
      <button onClick={() => navigateTo(Page.OrderTracking)} className="w-full bg-primary text-white py-3 rounded-lg font-bold hover:bg-green-600 transition-colors">
        {t('trackOrder')}
      </button>
    </div>
  );
};

export default OrderConfirmationPage;
