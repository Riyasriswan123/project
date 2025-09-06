import { format, addDays, differenceInDays } from 'date-fns';
import type { GroceryItem, Notification } from '../types';
import { complementaryMatrix } from '../data/mockData';

export function generateNotifications(items: GroceryItem[]): Notification[] {
  const notifications: Notification[] = [];
  const now = new Date();

  items.forEach(item => {
    const nextReorderDate = new Date(item.nextReorderDate);
    const daysUntil = differenceInDays(nextReorderDate, now);

    // Generate reorder notifications (2 days before)
    if (daysUntil <= 2 && daysUntil >= 0) {
      notifications.push({
        id: `reorder-${item.id}-${Date.now()}`,
        itemId: item.id,
        message: `Your ${item.name} is running low. Time to reorder!`,
        type: 'reorder',
        timestamp: format(now, 'yyyy-MM-dd HH:mm:ss'),
        read: false
      });

      // Add complementary item suggestions
      const complementary = complementaryMatrix[item.name];
      if (complementary && complementary.length > 0) {
        const suggestion = complementary[Math.floor(Math.random() * complementary.length)];
        notifications.push({
          id: `complement-${item.id}-${Date.now()}`,
          itemId: item.id,
          message: `Perfect timing for ${suggestion} while you're reordering ${item.name}!`,
          type: 'complement',
          timestamp: format(addDays(now, -1), 'yyyy-MM-dd HH:mm:ss'),
          read: false
        });
      }
    }

    // Generate recipe suggestions for certain combinations
    if (item.name === 'Pasta' && daysUntil <= 2) {
      notifications.push({
        id: `recipe-${item.id}-${Date.now()}`,
        itemId: item.id,
        message: `Low on pasta & sauce? Perfect for marinara night! 🍝`,
        type: 'recipe',
        timestamp: format(addDays(now, -2), 'yyyy-MM-dd HH:mm:ss'),
        read: false
      });
    }
  });

  // Sort by timestamp (newest first)
  return notifications.sort((a, b) => 
    new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );
}

export function shouldSendNotification(hour: number): boolean {
  // Only send notifications between 10 AM - 8 PM
  return hour >= 10 && hour <= 20;
}

export function calculateNextReorderDate(
  lastPurchaseDate: string, 
  avgConsumptionDays: number,
  quantity: number = 1
): string {
  const lastPurchase = new Date(lastPurchaseDate);
  const consumptionRate = quantity / avgConsumptionDays;
  const daysUntilReorder = Math.ceil(quantity / consumptionRate);
  
  return format(addDays(lastPurchase, daysUntilReorder), 'yyyy-MM-dd');
}