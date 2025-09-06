import React from 'react';
import { Clock, ShoppingCart, Sparkles } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import type { GroceryItem } from '../types';
import { complementaryMatrix } from '../data/mockData';

interface UrgentItemsProps {
  items: GroceryItem[];
  onReorderItem: (itemId: string) => void;
}

const UrgentItems: React.FC<UrgentItemsProps> = ({ items, onReorderItem }) => {
  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'urgent': return 'border-error-200 bg-error-50';
      case 'soon': return 'border-warning-200 bg-warning-50';
      default: return 'border-success-200 bg-success-50';
    }
  };

  const getUrgencyIcon = (urgency: string) => {
    switch (urgency) {
      case 'urgent': return '🔴';
      case 'soon': return '🟡';
      default: return '🟢';
    }
  };

  return (
    <div className="card">
      <div className="flex items-center space-x-2 mb-6">
        <Clock className="w-5 h-5 text-primary-600" />
        <h2 className="text-xl font-bold text-gray-900">Smart Reorder Predictions</h2>
      </div>
      
      <div className="space-y-4">
        {items.map((item) => {
          const complementary = complementaryMatrix[item.name] || [];
          const nextReorder = new Date(item.nextReorderDate);
          const timeUntil = formatDistanceToNow(nextReorder, { addSuffix: true });
          
          return (
            <div 
              key={item.id} 
              className={`border rounded-lg p-4 ${getUrgencyColor(item.urgency)} hover:shadow-md transition-all duration-200`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <span className="text-lg">{getUrgencyIcon(item.urgency)}</span>
                  <div>
                    <h3 className="font-semibold text-gray-900">{item.name}</h3>
                    <p className="text-sm text-gray-600">{item.category} • ${item.price}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">
                    Reorder {timeUntil}
                  </p>
                  <p className="text-xs text-gray-500">
                    {item.urgency === 'urgent' ? 'Critical' : item.urgency === 'soon' ? 'Soon' : 'Stocked'}
                  </p>
                </div>
              </div>
              
              {complementary.length > 0 && (
                <div className="mb-3">
                  <div className="flex items-center space-x-2 mb-2">
                    <Sparkles className="w-4 h-4 text-primary-500" />
                    <span className="text-sm font-medium text-gray-700">Perfect with:</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {complementary.slice(0, 3).map((comp, idx) => (
                      <span 
                        key={idx}
                        className="px-2 py-1 bg-primary-100 text-primary-700 text-xs rounded-full"
                      >
                        {comp}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              
              <button
                onClick={() => onReorderItem(item.id)}
                className="w-full btn-primary text-sm py-2 flex items-center justify-center space-x-2"
              >
                <ShoppingCart className="w-4 h-4" />
                <span>Add to Reorder List</span>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default UrgentItems;