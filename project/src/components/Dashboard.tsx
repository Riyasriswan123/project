import React from 'react';
import { TrendingUp, Clock, DollarSign, Leaf } from 'lucide-react';
import MetricCard from './MetricCard';
import UrgentItems from './UrgentItems';
import AchievementBadges from './AchievementBadges';
import type { User, GroceryItem, Notification } from '../types';

interface DashboardProps {
  user: User;
  groceryItems: GroceryItem[];
  notifications: Notification[];
  onReorderItem: (itemId: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ 
  user, 
  groceryItems, 
  notifications,
  onReorderItem 
}) => {
  const urgentItems = groceryItems.filter(item => item.urgency === 'urgent');
  const soonItems = groceryItems.filter(item => item.urgency === 'soon');
  const unreadNotifications = notifications.filter(notif => !notif.read);
  
  const weeklyBudget = 250;
  const currentSpend = groceryItems.reduce((sum, item) => sum + item.price, 0);
  const budgetUsed = Math.round((currentSpend / weeklyBudget) * 100);

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">
          Welcome back, {user.name.split(' ')[0]}! 👋
        </h2>
        <p className="text-lg text-gray-600">
          Your smart grocery assistant has {unreadNotifications.length} new insights for you
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Prediction Accuracy"
          value="87%"
          icon={<TrendingUp className="w-6 h-6" />}
          color="success"
          subtitle="Last 30 days"
        />
        <MetricCard
          title="Items Need Reorder"
          value={urgentItems.length.toString()}
          icon={<Clock className="w-6 h-6" />}
          color="error"
          subtitle={`${soonItems.length} more soon`}
        />
        <MetricCard
          title="Weekly Budget"
          value={`${budgetUsed}%`}
          icon={<DollarSign className="w-6 h-6" />}
          color={budgetUsed > 80 ? "warning" : "success"}
          subtitle={`$${currentSpend} of $${weeklyBudget}`}
        />
        <MetricCard
          title="Sustainability Score"
          value={user.sustainabilityScore.toString()}
          icon={<Leaf className="w-6 h-6" />}
          color="success"
          subtitle="Eco-friendly choices"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <UrgentItems 
            items={[...urgentItems, ...soonItems]} 
            onReorderItem={onReorderItem}
          />
        </div>
        <div>
          <AchievementBadges user={user} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;