import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { format, addDays } from 'date-fns';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import Onboarding from './components/Onboarding';
import PredictionTimeline from './components/PredictionTimeline';
import NotificationCenter from './components/NotificationCenter';
import VoiceAssistant from './components/VoiceAssistant';
import { mockUsers, mockGroceryItems } from './data/mockData';
import { generateNotifications } from './utils/notificationEngine';
import type { User, GroceryItem, Notification } from './types';

function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [groceryItems, setGroceryItems] = useState<GroceryItem[]>(mockGroceryItems);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isOnboarded, setIsOnboarded] = useState(false);

  useEffect(() => {
    // Simulate user login with first mock user
    setCurrentUser(mockUsers[0]);
    setIsOnboarded(true);
    
    // Generate initial notifications
    const initialNotifications = generateNotifications(mockGroceryItems);
    setNotifications(initialNotifications);
  }, []);

  const handleCompleteOnboarding = (userData: Partial<User>) => {
    if (currentUser) {
      setCurrentUser({ ...currentUser, ...userData });
      setIsOnboarded(true);
    }
  };

  const handleReorderItem = (itemId: string) => {
    setGroceryItems(items => 
      items.map(item => 
        item.id === itemId 
          ? { 
              ...item, 
              lastPurchaseDate: format(new Date(), 'yyyy-MM-dd'),
              urgency: 'stocked' as const,
              nextReorderDate: format(addDays(new Date(), item.avgConsumptionDays), 'yyyy-MM-dd')
            }
          : item
      )
    );
    
    // Mark related notifications as read
    setNotifications(notifs => 
      notifs.map(notif => 
        notif.itemId === itemId ? { ...notif, read: true } : notif
      )
    );
  };

  if (!currentUser) {
    return <div className="min-h-screen bg-gradient-to-br from-primary-50 to-blue-50 flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
    </div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-blue-50">
      <Header user={currentUser} />
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        {!isOnboarded ? (
          <Onboarding onComplete={handleCompleteOnboarding} />
        ) : (
          <div className="space-y-8">
            <Dashboard 
              user={currentUser}
              groceryItems={groceryItems}
              notifications={notifications}
              onReorderItem={handleReorderItem}
            />
            <div className="grid lg:grid-cols-2 gap-8">
              <PredictionTimeline items={groceryItems} />
              <NotificationCenter 
                notifications={notifications}
                onReorderItem={handleReorderItem}
              />
            </div>
            <VoiceAssistant 
              groceryItems={groceryItems}
              onReorderItem={handleReorderItem}
            />
          </div>
        )}
      </main>
    </div>
  );
}

export default App;