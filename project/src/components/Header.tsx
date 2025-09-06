import React from 'react';
import { Brain, ShoppingCart, Award, Zap } from 'lucide-react';
import type { User } from '../types';

interface HeaderProps {
  user: User;
}

const Header: React.FC<HeaderProps> = ({ user }) => {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="container mx-auto px-4 py-4 max-w-7xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2">
              <Brain className="w-8 h-8 text-primary-600" />
              <ShoppingCart className="w-6 h-6 text-primary-500" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                ReorderIQ
              </h1>
              <p className="text-gray-600 text-sm">
                AI-Powered Smart Grocery Assistant
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Zap className="w-4 h-4 text-warning-500" />
                <span className="text-sm font-medium text-gray-700">
                  {user.streak} day streak
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <Award className="w-4 h-4 text-success-500" />
                <span className="text-sm font-medium text-gray-700">
                  {user.sustainabilityScore} points
                </span>
              </div>
            </div>
            
            <div className="text-right">
              <p className="text-sm font-medium text-gray-900">{user.name}</p>
              <p className="text-xs text-gray-500">Household of {user.householdSize}</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;