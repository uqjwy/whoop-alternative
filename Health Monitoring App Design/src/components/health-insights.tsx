import React from 'react';
import { NeumorphicCard } from './neumorphic-card';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { AlertTriangle, TrendingUp, Target, Award, Heart, Activity, Moon } from 'lucide-react';

const healthTrendData = [
  { day: 'Jan', overall: 78, hrv: 42, sleep: 75, activity: 82 },
  { day: 'Feb', overall: 82, hrv: 45, sleep: 78, activity: 85 },
  { day: 'Mar', overall: 75, hrv: 38, sleep: 72, activity: 78 },
  { day: 'Apr', overall: 88, hrv: 48, sleep: 85, activity: 92 },
  { day: 'May', overall: 85, hrv: 46, sleep: 82, activity: 88 },
  { day: 'Jun', overall: 79, hrv: 43, sleep: 76, activity: 82 }
];

const goals = [
  { 
    title: 'Daily Steps', 
    current: 8547, 
    target: 10000, 
    icon: Activity, 
    color: '#4facfe',
    progress: 85.47 
  },
  { 
    title: 'Sleep Hours', 
    current: 7.2, 
    target: 8, 
    icon: Moon, 
    color: '#764ba2',
    progress: 90 
  },
  { 
    title: 'Active Minutes', 
    current: 42, 
    target: 60, 
    icon: Heart, 
    color: '#ff6b6b',
    progress: 70 
  }
];

export const HealthInsights: React.FC = () => {
  return (
    <div className="space-y-6 p-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl mb-2 text-[var(--neuro-text-primary)]">Health Insights</h1>
        <p className="text-[var(--neuro-text-secondary)]">Your wellness intelligence</p>
      </div>

      {/* Illness Prediction Card */}
      <NeumorphicCard>
        <div className="flex items-center space-x-3 mb-4">
          <div className="neuro-circle p-2">
            <AlertTriangle className="w-5 h-5 text-green-500" />
          </div>
          <h3 className="text-lg text-[var(--neuro-text-primary)]">Health Alert System</h3>
        </div>
        
        <div className="neuro-card-inset p-4 rounded-2xl bg-gradient-to-r from-green-50 to-emerald-50">
          <div className="flex items-start space-x-3">
            <div className="w-3 h-3 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
            <div>
              <h4 className="text-sm mb-2 text-[var(--neuro-text-primary)]">All Systems Normal</h4>
              <p className="text-sm text-[var(--neuro-text-secondary)]">
                No early warning signs detected. Your HRV, sleep quality, and activity patterns 
                are all within healthy ranges.
              </p>
              <div className="mt-3 text-xs text-green-600">
                Last updated: 2 hours ago
              </div>
            </div>
          </div>
        </div>
        
        <div className="mt-4 text-xs text-[var(--neuro-text-muted)]">
          Based on HRV trends, sleep quality, and resting heart rate patterns
        </div>
      </NeumorphicCard>

      {/* 90-Day Health Trend */}
      <NeumorphicCard>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg text-[var(--neuro-text-primary)]">6-Month Health Trend</h3>
          <div className="neuro-circle p-2">
            <TrendingUp className="w-4 h-4 text-blue-500" />
          </div>
        </div>
        
        <div className="h-56">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={healthTrendData}>
              <XAxis 
                dataKey="day" 
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: 'var(--neuro-text-muted)' }}
              />
              <YAxis hide />
              <Tooltip 
                contentStyle={{
                  background: 'var(--neuro-bg)',
                  border: 'none',
                  borderRadius: '12px',
                  boxShadow: '4px 4px 12px var(--neuro-shadow-dark), -4px -4px 12px var(--neuro-shadow-light)'
                }}
              />
              <Line 
                type="monotone" 
                dataKey="overall" 
                stroke="url(#gradientOverall)" 
                strokeWidth={3}
                dot={{ fill: '#667eea', strokeWidth: 0, r: 4 }}
                name="Overall Health"
              />
              <Line 
                type="monotone" 
                dataKey="sleep" 
                stroke="#764ba2" 
                strokeWidth={2}
                dot={{ fill: '#764ba2', strokeWidth: 0, r: 3 }}
                name="Sleep Quality"
              />
              <Line 
                type="monotone" 
                dataKey="activity" 
                stroke="#4facfe" 
                strokeWidth={2}
                dot={{ fill: '#4facfe', strokeWidth: 0, r: 3 }}
                name="Activity Level"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        
        <div className="flex justify-around text-xs mt-4">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded"></div>
            <span className="text-[var(--neuro-text-muted)]">Overall</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-purple-600 rounded"></div>
            <span className="text-[var(--neuro-text-muted)]">Sleep</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-blue-400 rounded"></div>
            <span className="text-[var(--neuro-text-muted)]">Activity</span>
          </div>
        </div>
      </NeumorphicCard>

      {/* Personalized Insights */}
      <NeumorphicCard>
        <div className="flex items-center space-x-3 mb-4">
          <div className="neuro-circle p-2">
            <Award className="w-5 h-5 text-purple-500" />
          </div>
          <h3 className="text-lg text-[var(--neuro-text-primary)]">Personalized Insights</h3>
        </div>
        
        <div className="space-y-3">
          <div className="neuro-card-inset p-4 rounded-2xl">
            <div className="flex items-start space-x-3">
              <Heart className="w-5 h-5 text-red-500 mt-1 flex-shrink-0" />
              <div>
                <h4 className="text-sm mb-1 text-[var(--neuro-text-primary)]">Cardiovascular Health</h4>
                <p className="text-sm text-[var(--neuro-text-secondary)]">
                  Your resting heart rate has improved by 8% over the past month. This indicates 
                  better cardiovascular fitness.
                </p>
                <div className="mt-2 text-xs text-green-600">+8% improvement</div>
              </div>
            </div>
          </div>
          
          <div className="neuro-card-inset p-4 rounded-2xl">
            <div className="flex items-start space-x-3">
              <Moon className="w-5 h-5 text-blue-500 mt-1 flex-shrink-0" />
              <div>
                <h4 className="text-sm mb-1 text-[var(--neuro-text-primary)]">Sleep Optimization</h4>
                <p className="text-sm text-[var(--neuro-text-secondary)]">
                  You tend to get better sleep quality when you exercise in the morning rather 
                  than evening. Consider shifting workout times.
                </p>
                <div className="mt-2 text-xs text-blue-600">Personalized recommendation</div>
              </div>
            </div>
          </div>
          
          <div className="neuro-card-inset p-4 rounded-2xl">
            <div className="flex items-start space-x-3">
              <Activity className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
              <div>
                <h4 className="text-sm mb-1 text-[var(--neuro-text-primary)]">Activity Pattern</h4>
                <p className="text-sm text-[var(--neuro-text-secondary)]">
                  Your most productive activity windows are 10-11 AM and 3-4 PM. Plan important 
                  workouts during these times.
                </p>
                <div className="mt-2 text-xs text-purple-600">Based on 30-day analysis</div>
              </div>
            </div>
          </div>
        </div>
      </NeumorphicCard>

      {/* Goal Tracking */}
      <NeumorphicCard>
        <div className="flex items-center space-x-3 mb-4">
          <div className="neuro-circle p-2">
            <Target className="w-5 h-5 text-orange-500" />
          </div>
          <h3 className="text-lg text-[var(--neuro-text-primary)]">Goal Tracking</h3>
        </div>
        
        <div className="space-y-4">
          {goals.map((goal, index) => {
            const IconComponent = goal.icon;
            return (
              <div key={index} className="neuro-card-inset p-4 rounded-2xl">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-3">
                    <IconComponent className="w-5 h-5" style={{ color: goal.color }} />
                    <span className="text-sm text-[var(--neuro-text-primary)]">{goal.title}</span>
                  </div>
                  <span className="text-sm text-[var(--neuro-text-primary)]">
                    {goal.current}{typeof goal.current === 'number' && goal.current % 1 !== 0 ? 'h' : ''} / {goal.target}{typeof goal.target === 'number' && goal.target % 1 !== 0 ? 'h' : ''}
                  </span>
                </div>
                
                <div className="w-full bg-gray-200 rounded-full h-2 neuro-card-inset">
                  <div 
                    className="h-2 rounded-full transition-all duration-500"
                    style={{ 
                      width: `${Math.min(goal.progress, 100)}%`,
                      background: `linear-gradient(90deg, ${goal.color}, ${goal.color}99)`
                    }}
                  ></div>
                </div>
                
                <div className="text-xs text-[var(--neuro-text-muted)] mt-1">
                  {Math.round(goal.progress)}% completed
                </div>
              </div>
            );
          })}
        </div>
      </NeumorphicCard>

      <svg width="0" height="0">
        <defs>
          <linearGradient id="gradientOverall" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#667eea" />
            <stop offset="100%" stopColor="#764ba2" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};