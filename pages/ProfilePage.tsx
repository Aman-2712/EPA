import React from 'react';
import { User, Order, Page } from '../types';
import { ChevronRightIcon } from '../components/icons/Icons';

interface ProfilePageProps {
  user: User | null;
  orders: Order[];
  onLogout: () => void;
  navigateTo: (page: Page) => void;
  t: (key: string) => string;
}

const ProfilePage: React.FC<ProfilePageProps> = ({ user, orders, onLogout, navigateTo, t }) => {
  if (!user) {
    return <div>Loading...</div>;
  }

  // Fix: The switch statement is exhaustive for the `Order['status']` type.
  // In the `default` case, TypeScript correctly infers `status` as type `never`,
  // causing an error on `status.toLowerCase()`. This revised implementation
  // uses an exhaustive check pattern. It will cause a compile-time error
  // if `Order['status']` is expanded without updating this logic, preventing future bugs.
  const getStatusTranslationKey = (status: Order['status']): string => {
    switch (status) {
      case 'Packed': return 'packed';
      case 'Out for Delivery': return 'outForDelivery';
      case 'Delivered': return 'delivered';
      default:
        // This will fail to compile if a new status is added, ensuring exhaustiveness.
        const _exhaustiveCheck: never = status;
        return '';
    }
  };

  return (
    <div className="flex flex-col h-full">
      {/* User Info Header */}
      <div className="p-6 bg-primary dark:bg-gray-800 text-white md:rounded-b-3xl">
        <div className="flex items-center">
          <img src="https://picsum.photos/seed/avatar/80/80" alt="User Avatar" className="w-20 h-20 rounded-full border-4 border-white/50" />
          <div className="ml-4">
            <h2 className="text-xl font-semibold">{user.fullName}</h2>
            <p className="text-sm opacity-80">{user.email}</p>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="p-4 md:p-6 flex-grow flex flex-col md:flex-row md:gap-8">
        {/* Left Column: Details & Actions */}
        <div className="md:w-1/3 flex flex-col">
          <div className="bg-white dark:bg-gray-700 rounded-lg shadow p-4 mb-4">
            <h3 className="font-bold mb-2">{t('address')}</h3>
            <p className="text-gray-600 dark:text-gray-300">{user.address}</p>
            <h3 className="font-bold mt-4 mb-2">{t('phone')}</h3>
            <p className="text-gray-600 dark:text-gray-300">{user.phone}</p>
          </div>

          <div className="space-y-2 mb-4">
            <button className="w-full text-left p-4 bg-white dark:bg-gray-700 rounded-lg shadow flex justify-between items-center hover:bg-gray-50 dark:hover:bg-gray-600 transition">
              <span>{t('editProfile')}</span>
              <ChevronRightIcon />
            </button>
          </div>
          
          <div className="mt-auto">
             <button onClick={onLogout} className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-4 rounded-lg focus:outline-none focus:shadow-outline transition-colors">
                {t('logout')}
             </button>
          </div>
        </div>
        
        {/* Right Column: Order History */}
        <div className="md:w-2/3 mt-8 md:mt-0">
          <h3 className="text-xl font-bold mb-2">{t('orderHistory')}</h3>
          <div className="space-y-3 pr-2 max-h-96 overflow-y-auto">
            {orders.length > 0 ? orders.map(order => (
              <div key={order.id} className="bg-white dark:bg-gray-700 rounded-lg shadow p-3">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-semibold">Order ID: {order.id}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{order.date}</p>
                  </div>
                  <div className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      order.status === 'Delivered' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' 
                      : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                  }`}>
                    {t(getStatusTranslationKey(order.status))}
                  </div>
                </div>
                <p className="mt-2 font-bold text-right text-primary dark:text-primary-dark">Total: ₹{order.total.toFixed(2)}</p>
              </div>
            )) : <p className="text-gray-500 dark:text-gray-400">{t('No order history.')}</p>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
