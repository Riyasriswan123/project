import React from 'react';
import { Award, Trophy } from 'lucide-react';
import type { User } from '../types';
import { mockAchievements } from '../data/mockData';

interface AchievementBadgesProps {
  user: User;
}

const AchievementBadges: React.FC<AchievementBadgesProps> = ({ user }) => {
  const userAchievements = mockAchievements.map(achievement => ({
    ...achievement,
    unlocked: user.achievements.includes(achievement.id)
  }));

  return (
    <div className="card">
      <div className="flex items-center space-x-2 mb-6">
        <Trophy className="w-5 h-5 text-primary-600" />
        <h2 className="text-xl font-bold text-gray-900">Achievements</h2>
      </div>
      
      <div className="space-y-4">
        {userAchievements.map((achievement) => (
          <div 
            key={achievement.id}
            className={`p-4 rounded-lg border transition-all duration-200 ${
              achievement.unlocked 
                ? 'bg-success-50 border-success-200' 
                : 'bg-gray-50 border-gray-200'
            }`}
          >
            <div className="flex items-center space-x-3">
              <div className={`text-2xl ${achievement.unlocked ? 'grayscale-0' : 'grayscale'}`}>
                {achievement.icon}
              </div>
              <div className="flex-1">
                <h3 className={`font-semibold ${
                  achievement.unlocked ? 'text-gray-900' : 'text-gray-500'
                }`}>
                  {achievement.title}
                </h3>
                <p className={`text-sm ${
                  achievement.unlocked ? 'text-gray-700' : 'text-gray-400'
                }`}>
                  {achievement.description}
                </p>
                {!achievement.unlocked && achievement.progress && achievement.target && (
                  <div className="mt-2">
                    <div className="flex justify-between text-xs text-gray-500 mb-1">
                      <span>Progress</span>
                      <span>{achievement.progress}/{achievement.target}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${(achievement.progress / achievement.target) * 100}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-6 p-4 bg-primary-50 rounded-lg">
        <div className="flex items-center space-x-2 mb-2">
          <Award className="w-4 h-4 text-primary-600" />
          <span className="text-sm font-medium text-primary-900">Sustainability Impact</span>
        </div>
        <div className="grid grid-cols-2 gap-4 text-center">
          <div>
            <p className="text-lg font-bold text-primary-900">40%</p>
            <p className="text-xs text-primary-700">Food Waste Reduced</p>
          </div>
          <div>
            <p className="text-lg font-bold text-primary-900">$127</p>
            <p className="text-xs text-primary-700">Monthly Savings</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AchievementBadges;