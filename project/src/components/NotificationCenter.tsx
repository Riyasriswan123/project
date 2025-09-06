import React from 'react';
import { Bell, ShoppingCart, Lightbulb, ChefHat } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import type { Notification } from '../types';

interface NotificationCenterProps {
  notifications: Notification[];
  onReorderItem: (itemId: string) => void;
}

const NotificationCenter: React.FC<NotificationCenterProps> = ({ 
  notifications, 
  onReorderItem 
}) => {
  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'reorder': return <ShoppingCart className="w-4 h-4" />;
      case 'complement': return <Lightbulb className="w-4 h-4" />;
      case 'recipe': return <ChefHat className="w-4 h-4" />;
      default: return <Bell className="w-4 h-4" />;
    }
  };

  const getNotificationColor = (type: string) => {
    switch (type) {
      case 'reorder': return 'text-error-600 bg-error-50';
      case 'complement': return 'text-primary-600 bg-primary-50';
      case 'recipe': return 'text-success-600 bg-success-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div className="card">
      <div className="flex items-center space-x-2 mb-6">
        <Bell className="w-5 h-5 text-primary-600" />
        <h2 className="text-xl font-bold text-gray-900">Smart Nudges</h2>
      </div>
      
      <div className="space-y-3">
        {notifications.slice(0, 8).map((notification) => (
          <div 
            key={notification.id}
            className={`p-4 rounded-lg border transition-all duration-200 hover:shadow-sm ${
              notification.read 
                ? 'bg-gray-50 border-gray-200 opacity-75' 
                : 'bg-white border-gray-300 shadow-sm'
            }`}
          >
            <div className="flex items-start space-x-3">
              <div className={`p-2 rounded-full ${getNotificationColor(notification.type)}`}>
                {getNotificationIcon(notification.type)}
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-900 mb-2">
                  {notification.message}
                </p>
                <div className="flex items-center justify-between">
                  <p className="text-xs text-gray-500">
                    {formatDistanceToNow(new Date(notification.timestamp), { addSuffix: true })}
                  </p>
                  {notification.type === 'reorder' && !notification.read && (
                    <button
                      onClick={() => onReorderItem(notification.itemId)}
                      className="text-xs bg-primary-600 hover:bg-primary-700 text-white px-3 py-1 rounded-full transition-colors duration-200"
                    >
                      Add to List
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-4 pt-4 border-t border-gray-200">
        <p className="text-xs text-gray-500 text-center">
          Notifications sent between 10 AM - 8 PM • Max 1 per item per week
        </p>
      </div>
    </div>
  );
};

export default NotificationCenter;