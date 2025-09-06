import React from 'react';
import { Calendar, TrendingUp } from 'lucide-react';
import { format, addDays, differenceInDays } from 'date-fns';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import type { GroceryItem } from '../types';

interface PredictionTimelineProps {
  items: GroceryItem[];
}

const PredictionTimeline: React.FC<PredictionTimelineProps> = ({ items }) => {
  // Generate chart data for next 14 days
  const chartData = Array.from({ length: 14 }, (_, i) => {
    const date = addDays(new Date(), i);
    const dateStr = format(date, 'yyyy-MM-dd');
    const itemsToReorder = items.filter(item => item.nextReorderDate === dateStr);
    
    return {
      date: format(date, 'MMM dd'),
      items: itemsToReorder.length,
      cost: itemsToReorder.reduce((sum, item) => sum + item.price, 0)
    };
  });

  const upcomingItems = items
    .filter(item => {
      const daysUntil = differenceInDays(new Date(item.nextReorderDate), new Date());
      return daysUntil >= 0 && daysUntil <= 7;
    })
    .sort((a, b) => new Date(a.nextReorderDate).getTime() - new Date(b.nextReorderDate).getTime());

  return (
    <div className="card">
      <div className="flex items-center space-x-2 mb-6">
        <Calendar className="w-5 h-5 text-primary-600" />
        <h2 className="text-xl font-bold text-gray-900">Prediction Timeline</h2>
      </div>
      
      {/* Chart */}
      <div className="mb-6">
        <h3 className="text-sm font-medium text-gray-700 mb-3">Reorder Forecast (Next 14 Days)</h3>
        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis 
                dataKey="date" 
                tick={{ fontSize: 12 }}
                stroke="#6b7280"
              />
              <YAxis 
                tick={{ fontSize: 12 }}
                stroke="#6b7280"
              />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  fontSize: '12px'
                }}
                formatter={(value, name) => [
                  name === 'items' ? `${value} items` : `$${value}`,
                  name === 'items' ? 'Items to reorder' : 'Estimated cost'
                ]}
              />
              <Line 
                type="monotone" 
                dataKey="items" 
                stroke="#2563eb" 
                strokeWidth={2}
                dot={{ fill: '#2563eb', strokeWidth: 2, r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Upcoming Items */}
      <div>
        <h3 className="text-sm font-medium text-gray-700 mb-3">Next 7 Days</h3>
        <div className="space-y-2">
          {upcomingItems.map((item) => {
            const daysUntil = differenceInDays(new Date(item.nextReorderDate), new Date());
            const isToday = daysUntil === 0;
            const isTomorrow = daysUntil === 1;
            
            return (
              <div 
                key={item.id}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200"
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 rounded-full ${
                    isToday ? 'bg-error-500' : 
                    isTomorrow ? 'bg-warning-500' : 
                    'bg-success-500'
                  }`} />
                  <div>
                    <p className="font-medium text-gray-900">{item.name}</p>
                    <p className="text-xs text-gray-500">{item.category}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">
                    {isToday ? 'Today' : isTomorrow ? 'Tomorrow' : `${daysUntil} days`}
                  </p>
                  <p className="text-xs text-gray-500">${item.price}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default PredictionTimeline;