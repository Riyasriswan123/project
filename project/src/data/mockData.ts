import { addDays, subDays, format } from 'date-fns';
import type { User, GroceryItem, Achievement } from '../types';

export const mockUsers: User[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    email: 'sarah@example.com',
    householdSize: 4,
    dietaryPreferences: ['vegetarian', 'organic'],
    budgetRange: '$200-400/week',
    notificationPreferences: {
      enabled: true,
      timeStart: '10:00',
      timeEnd: '20:00'
    },
    sustainabilityScore: 850,
    streak: 12,
    achievements: ['waste-warrior', 'budget-master']
  },
  {
    id: '2',
    name: 'Mike Chen',
    email: 'mike@example.com',
    householdSize: 2,
    dietaryPreferences: ['keto', 'low-carb'],
    budgetRange: '$100-200/week',
    notificationPreferences: {
      enabled: true,
      timeStart: '09:00',
      timeEnd: '21:00'
    },
    sustainabilityScore: 720,
    streak: 8,
    achievements: ['streak-champion']
  },
  {
    id: '3',
    name: 'Emma Rodriguez',
    email: 'emma@example.com',
    householdSize: 1,
    dietaryPreferences: ['gluten-free', 'dairy-free'],
    budgetRange: '$75-150/week',
    notificationPreferences: {
      enabled: true,
      timeStart: '11:00',
      timeEnd: '19:00'
    },
    sustainabilityScore: 920,
    streak: 15,
    achievements: ['waste-warrior', 'eco-champion', 'streak-champion']
  }
];

export const mockGroceryItems: GroceryItem[] = [
  {
    id: '1',
    name: 'Organic Milk',
    category: 'Dairy',
    avgConsumptionDays: 7,
    lastPurchaseDate: format(subDays(new Date(), 5), 'yyyy-MM-dd'),
    quantity: 1,
    price: 4.99,
    urgency: 'soon',
    nextReorderDate: format(addDays(new Date(), 2), 'yyyy-MM-dd'),
    complementaryItems: ['Cereal', 'Coffee', 'Cookies']
  },
  {
    id: '2',
    name: 'Whole Grain Bread',
    category: 'Bakery',
    avgConsumptionDays: 5,
    lastPurchaseDate: format(subDays(new Date(), 4), 'yyyy-MM-dd'),
    quantity: 1,
    price: 3.49,
    urgency: 'urgent',
    nextReorderDate: format(addDays(new Date(), 1), 'yyyy-MM-dd'),
    complementaryItems: ['Butter', 'Jam', 'Peanut Butter']
  },
  {
    id: '3',
    name: 'Bananas',
    category: 'Produce',
    avgConsumptionDays: 4,
    lastPurchaseDate: format(subDays(new Date(), 3), 'yyyy-MM-dd'),
    quantity: 6,
    price: 2.99,
    urgency: 'urgent',
    nextReorderDate: format(new Date(), 'yyyy-MM-dd'),
    complementaryItems: ['Yogurt', 'Oatmeal', 'Peanut Butter']
  },
  {
    id: '4',
    name: 'Ground Coffee',
    category: 'Beverages',
    avgConsumptionDays: 14,
    lastPurchaseDate: format(subDays(new Date(), 10), 'yyyy-MM-dd'),
    quantity: 1,
    price: 12.99,
    urgency: 'soon',
    nextReorderDate: format(addDays(new Date(), 4), 'yyyy-MM-dd'),
    complementaryItems: ['Milk', 'Sugar', 'Creamer']
  },
  {
    id: '5',
    name: 'Chicken Breast',
    category: 'Meat',
    avgConsumptionDays: 3,
    lastPurchaseDate: format(subDays(new Date(), 2), 'yyyy-MM-dd'),
    quantity: 2,
    price: 8.99,
    urgency: 'urgent',
    nextReorderDate: format(addDays(new Date(), 1), 'yyyy-MM-dd'),
    complementaryItems: ['Rice', 'Vegetables', 'Seasoning']
  },
  {
    id: '6',
    name: 'Greek Yogurt',
    category: 'Dairy',
    avgConsumptionDays: 6,
    lastPurchaseDate: format(subDays(new Date(), 4), 'yyyy-MM-dd'),
    quantity: 4,
    price: 5.99,
    urgency: 'soon',
    nextReorderDate: format(addDays(new Date(), 2), 'yyyy-MM-dd'),
    complementaryItems: ['Berries', 'Granola', 'Honey']
  },
  {
    id: '7',
    name: 'Pasta',
    category: 'Pantry',
    avgConsumptionDays: 10,
    lastPurchaseDate: format(subDays(new Date(), 8), 'yyyy-MM-dd'),
    quantity: 2,
    price: 1.99,
    urgency: 'soon',
    nextReorderDate: format(addDays(new Date(), 2), 'yyyy-MM-dd'),
    complementaryItems: ['Marinara Sauce', 'Parmesan', 'Olive Oil']
  },
  {
    id: '8',
    name: 'Eggs',
    category: 'Dairy',
    avgConsumptionDays: 8,
    lastPurchaseDate: format(subDays(new Date(), 6), 'yyyy-MM-dd'),
    quantity: 12,
    price: 3.99,
    urgency: 'soon',
    nextReorderDate: format(addDays(new Date(), 2), 'yyyy-MM-dd'),
    complementaryItems: ['Bacon', 'Cheese', 'Bread']
  },
  {
    id: '9',
    name: 'Apples',
    category: 'Produce',
    avgConsumptionDays: 6,
    lastPurchaseDate: format(subDays(new Date(), 5), 'yyyy-MM-dd'),
    quantity: 8,
    price: 4.49,
    urgency: 'stocked',
    nextReorderDate: format(addDays(new Date(), 1), 'yyyy-MM-dd'),
    complementaryItems: ['Peanut Butter', 'Caramel', 'Cinnamon']
  },
  {
    id: '10',
    name: 'Rice',
    category: 'Pantry',
    avgConsumptionDays: 21,
    lastPurchaseDate: format(subDays(new Date(), 15), 'yyyy-MM-dd'),
    quantity: 1,
    price: 6.99,
    urgency: 'stocked',
    nextReorderDate: format(addDays(new Date(), 6), 'yyyy-MM-dd'),
    complementaryItems: ['Chicken', 'Vegetables', 'Soy Sauce']
  }
];

export const mockAchievements: Achievement[] = [
  {
    id: 'waste-warrior',
    title: 'Waste Warrior',
    description: 'Prevented 10 items from going to waste',
    icon: '🛡️',
    unlocked: true,
    progress: 10,
    target: 10
  },
  {
    id: 'budget-master',
    title: 'Budget Master',
    description: 'Stayed under budget for 5 consecutive weeks',
    icon: '💰',
    unlocked: true,
    progress: 5,
    target: 5
  },
  {
    id: 'streak-champion',
    title: 'Streak Champion',
    description: 'Maintained reorder streak for 14 days',
    icon: '🔥',
    unlocked: false,
    progress: 12,
    target: 14
  },
  {
    id: 'eco-champion',
    title: 'Eco Champion',
    description: 'Chose eco-friendly options 20 times',
    icon: '🌱',
    unlocked: false,
    progress: 15,
    target: 20
  }
];

export const complementaryMatrix: Record<string, string[]> = {
  'Organic Milk': ['Cereal', 'Coffee', 'Cookies', 'Oatmeal'],
  'Whole Grain Bread': ['Butter', 'Jam', 'Peanut Butter', 'Avocado'],
  'Bananas': ['Yogurt', 'Oatmeal', 'Peanut Butter', 'Smoothie Mix'],
  'Ground Coffee': ['Milk', 'Sugar', 'Creamer', 'Pastries'],
  'Chicken Breast': ['Rice', 'Vegetables', 'Seasoning', 'Olive Oil'],
  'Greek Yogurt': ['Berries', 'Granola', 'Honey', 'Nuts'],
  'Pasta': ['Marinara Sauce', 'Parmesan', 'Olive Oil', 'Garlic'],
  'Eggs': ['Bacon', 'Cheese', 'Bread', 'Vegetables'],
  'Apples': ['Peanut Butter', 'Caramel', 'Cinnamon', 'Oats'],
  'Rice': ['Chicken', 'Vegetables', 'Soy Sauce', 'Sesame Oil']
};