import React, { useState, useEffect } from 'react';
import { Order, Page } from '../types';

interface OrderTrackingPageProps {
  order: Order | null;
  t: (key: string) => string;
}

type Status = 'Packed' | 'Out for Delivery' | 'Delivered';

const OrderTrackingPage: React.FC<OrderTrackingPageProps> = ({ order, t }) => {
  const [currentStatus, setCurrentStatus] = useState<Status>(order?.status || 'Packed');

  useEffect(() => {
    if(currentStatus === 'Delivered') return;

    const statuses: Status[] = ['Packed', 'Out for Delivery', 'Delivered'];
    const currentIndex = statuses.indexOf(currentStatus);
    
    const timer = setTimeout(() => {
      if (currentIndex < statuses.length - 1) {
        setCurrentStatus(statuses[currentIndex + 1]);
      }
    }, 5000); // Update status every 5 seconds for simulation

    return () => clearTimeout(timer);
  }, [currentStatus]);

  const getStatusClass = (status: Status, step: Status) => {
    const statuses: Status[] = ['Packed', 'Out for Delivery', 'Delivered'];
    const currentIndex = statuses.indexOf(currentStatus);
    const stepIndex = statuses.indexOf(step);
    if (stepIndex <= currentIndex) {
      return 'bg-primary';
    }
    return 'bg-gray-300 dark:bg-gray-600';
  };

  const getConnectorClass = (step: number) => {
     const statuses: Status[] = ['Packed', 'Out for Delivery', 'Delivered'];
     const currentIndex = statuses.indexOf(currentStatus);
     if (step <= currentIndex) {
        return 'bg-primary';
     }
     return 'bg-gray-300 dark:bg-gray-600';
  }

  if (!order) {
    return (
        <div className="flex items-center justify-center h-full">
            <p>No order to track.</p>
        </div>
    )
  }

  return (
    <div className="p-4 md:p-6">
        <div className="max-w-3xl mx-auto">
            <h1 className="text-2xl font-bold mb-2">{t('orderTracking')}</h1>
            <p className="text-gray-500 dark:text-gray-400 mb-6">Order ID: {order.id}</p>

            <div className="relative mb-8 h-48 md:h-64 rounded-lg overflow-hidden shadow-lg">
                <img src="https://picsum.photos/seed/map/800/400" alt="Map" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/30"></div>
                <p className="absolute bottom-4 left-4 text-white font-semibold bg-black/50 p-2 rounded">{t('deliveryTime')}</p>
            </div>

            <div className="flex items-center justify-between px-4">
                <div className="flex flex-col items-center relative">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center z-10 ${getStatusClass(currentStatus, 'Packed')}`}>
                        <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>
                    </div>
                    <p className="mt-2 text-sm text-center">{t('packed')}</p>
                </div>
                <div className={`h-1 flex-grow -mt-8 mx-2 ${getConnectorClass(1)}`}></div>
                <div className="flex flex-col items-center relative">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center z-10 ${getStatusClass(currentStatus, 'Out for Delivery')}`}>
                        <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10l2 2h8a1 1 0 001-1z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h2a1 1 0 001-1V7a1 1 0 00-1-1h-2" /></svg>
                    </div>
                    <p className="mt-2 text-sm text-center">{t('outForDelivery')}</p>
                </div>
                <div className={`h-1 flex-grow -mt-8 mx-2 ${getConnectorClass(2)}`}></div>
                <div className="flex flex-col items-center relative">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center z-10 ${getStatusClass(currentStatus, 'Delivered')}`}>
                        <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                    </div>
                    <p className="mt-2 text-sm text-center">{t('delivered')}</p>
                </div>
            </div>
        </div>
    </div>
  );
};

export default OrderTrackingPage;