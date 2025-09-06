export interface User {
  id: string;
  name: string;
  email: string;
  householdSize: number;
  dietaryPreferences: string[];
  budgetRange: string;
  notificationPreferences: {
    enabled: boolean;
    timeStart: string;
    timeEnd: string;
  };
  sustainabilityScore: number;
  streak: number;
  achievements: string[];
}

export interface GroceryItem {
  id: string;
  name: string;
  category: string;
  avgConsumptionDays: number;
  lastPurchaseDate: string;
  quantity: number;
  price: number;
  urgency: 'urgent' | 'soon' | 'stocked';
  nextReorderDate: string;
  complementaryItems: string[];
}

export interface PredictionData {
  item: GroceryItem;
  daysUntilReorder: number;
  confidence: number;
}

export interface Notification {
  id: string;
  itemId: string;
  message: string;
  type: 'reorder' | 'complement' | 'recipe';
  timestamp: string;
  read: boolean;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  progress?: number;
  target?: number;
}