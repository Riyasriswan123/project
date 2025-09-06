import React, { useState } from 'react';
import { Users, Heart, DollarSign, Bell } from 'lucide-react';
import type { User } from '../types';

interface OnboardingProps {
  onComplete: (userData: Partial<User>) => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    householdSize: 2,
    dietaryPreferences: [] as string[],
    budgetRange: '$100-200/week',
    notificationsEnabled: true
  });

  const dietaryOptions = [
    'vegetarian', 'vegan', 'gluten-free', 'dairy-free', 
    'keto', 'paleo', 'organic', 'low-sodium'
  ];

  const budgetOptions = [
    '$50-100/week',
    '$100-200/week', 
    '$200-400/week',
    '$400+/week'
  ];

  const handleDietaryChange = (preference: string) => {
    setFormData(prev => ({
      ...prev,
      dietaryPreferences: prev.dietaryPreferences.includes(preference)
        ? prev.dietaryPreferences.filter(p => p !== preference)
        : [...prev.dietaryPreferences, preference]
    }));
  };

  const handleComplete = () => {
    onComplete({
      householdSize: formData.householdSize,
      dietaryPreferences: formData.dietaryPreferences,
      budgetRange: formData.budgetRange,
      notificationPreferences: {
        enabled: formData.notificationsEnabled,
        timeStart: '10:00',
        timeEnd: '20:00'
      }
    });
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="card">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome to ReorderIQ! 🛒
          </h2>
          <p className="text-gray-600">
            Let's personalize your smart grocery experience
          </p>
        </div>

        {step === 1 && (
          <div className="space-y-6">
            <div className="flex items-center space-x-2 mb-4">
              <Users className="w-5 h-5 text-primary-600" />
              <h3 className="text-lg font-semibold text-gray-900">Household Information</h3>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Household Size
              </label>
              <select
                value={formData.householdSize}
                onChange={(e) => setFormData(prev => ({ ...prev, householdSize: parseInt(e.target.value) }))}
                className="input-field"
              >
                {[1, 2, 3, 4, 5, 6].map(size => (
                  <option key={size} value={size}>
                    {size} {size === 1 ? 'person' : 'people'}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Weekly Budget Range
              </label>
              <div className="grid grid-cols-2 gap-3">
                {budgetOptions.map(budget => (
                  <button
                    key={budget}
                    onClick={() => setFormData(prev => ({ ...prev, budgetRange: budget }))}
                    className={`p-3 rounded-lg border text-sm font-medium transition-all duration-200 ${
                      formData.budgetRange === budget
                        ? 'bg-primary-600 text-white border-primary-600'
                        : 'bg-white text-gray-700 border-gray-300 hover:border-primary-300'
                    }`}
                  >
                    {budget}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => setStep(2)}
              className="w-full btn-primary"
            >
              Continue
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <div className="flex items-center space-x-2 mb-4">
              <Heart className="w-5 h-5 text-primary-600" />
              <h3 className="text-lg font-semibold text-gray-900">Dietary Preferences</h3>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              {dietaryOptions.map(preference => (
                <button
                  key={preference}
                  onClick={() => handleDietaryChange(preference)}
                  className={`p-3 rounded-lg border text-sm font-medium transition-all duration-200 ${
                    formData.dietaryPreferences.includes(preference)
                      ? 'bg-primary-600 text-white border-primary-600'
                      : 'bg-white text-gray-700 border-gray-300 hover:border-primary-300'
                  }`}
                >
                  {preference}
                </button>
              ))}
            </div>

            <div className="flex space-x-3">
              <button
                onClick={() => setStep(1)}
                className="flex-1 btn-secondary"
              >
                Back
              </button>
              <button
                onClick={() => setStep(3)}
                className="flex-1 btn-primary"
              >
                Continue
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <div className="flex items-center space-x-2 mb-4">
              <Bell className="w-5 h-5 text-primary-600" />
              <h3 className="text-lg font-semibold text-gray-900">Notification Preferences</h3>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">Smart Reorder Nudges</p>
                  <p className="text-sm text-gray-600">Get notified 2 days before items run out</p>
                </div>
                <button
                  onClick={() => setFormData(prev => ({ ...prev, notificationsEnabled: !prev.notificationsEnabled }))}
                  className={`w-12 h-6 rounded-full transition-colors duration-200 ${
                    formData.notificationsEnabled ? 'bg-primary-600' : 'bg-gray-300'
                  }`}
                >
                  <div className={`w-5 h-5 bg-white rounded-full shadow-sm transition-transform duration-200 ${
                    formData.notificationsEnabled ? 'translate-x-6' : 'translate-x-0.5'
                  }`} />
                </button>
              </div>
              
              <div className="bg-primary-50 rounded-lg p-4">
                <h4 className="font-medium text-primary-900 mb-2">Smart Features Enabled:</h4>
                <ul className="text-sm text-primary-800 space-y-1">
                  <li>• AI consumption predictions (87% accuracy)</li>
                  <li>• Complementary item suggestions</li>
                  <li>• Recipe-driven recommendations</li>
                  <li>• Sustainability scoring & achievements</li>
                  <li>• Voice commands & hands-free reordering</li>
                </ul>
              </div>
            </div>

            <div className="flex space-x-3">
              <button
                onClick={() => setStep(2)}
                className="flex-1 btn-secondary"
              >
                Back
              </button>
              <button
                onClick={handleComplete}
                className="flex-1 btn-primary"
              >
                Start Using ReorderIQ
              </button>
            </div>
          </div>
        )}

        {/* Progress Indicator */}
        <div className="flex justify-center space-x-2 mt-8">
          {[1, 2, 3].map(stepNum => (
            <div
              key={stepNum}
              className={`w-3 h-3 rounded-full transition-colors duration-200 ${
                stepNum <= step ? 'bg-primary-600' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Onboarding;