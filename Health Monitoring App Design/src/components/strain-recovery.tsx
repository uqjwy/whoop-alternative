import React from 'react';
import { NeumorphicCard, CircularProgress } from './neumorphic-card';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { Zap, Shield, Target, Clock } from 'lucide-react';

const weeklyStrain = [
  { day: 'Mon', strain: 14.2, recovery: 67 },
  { day: 'Tue', strain: 16.8, recovery: 72 },
  { day: 'Wed', strain: 12.3, recovery: 78 },
  { day: 'Thu', strain: 18.5, recovery: 65 },
  { day: 'Fri', strain: 15.2, recovery: 70 },
  { day: 'Sat', strain: 19.1, recovery: 58 },
  { day: 'Sun', strain: 8.4, recovery: 82 }
];

export const StrainRecovery: React.FC = () => {
  const currentStrain = 15.7;
  const currentRecovery = 73;
  const optimalTrainingWindow = "2:00 PM - 6:00 PM";

  const getStrainColor = (strain: number) => {
    if (strain < 9) return '#26de81';
    if (strain < 14) return '#feca57';
    if (strain < 18) return '#ff9f43';
    return '#ff6b6b';
  };

  const getRecoveryStatus = (recovery: number) => {
    if (recovery >= 80) return { status: 'Excellent', color: '#26de81' };
    if (recovery >= 65) return { status: 'Good', color: '#feca57' };
    if (recovery >= 50) return { status: 'Fair', color: '#ff9f43' };
    return { status: 'Poor', color: '#ff6b6b' };
  };

  const recoveryStatus = getRecoveryStatus(currentRecovery);

  return (
    <div className="space-y-6 p-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl mb-2 text-[var(--neuro-text-primary)]">Strain & Recovery</h1>
        <p className="text-[var(--neuro-text-secondary)]">Balance your training load</p>
      </div>

      {/* Current Status Cards */}
      <div className="grid grid-cols-2 gap-4">
        {/* Daily Strain */}
        <NeumorphicCard className="text-center">
          <div className="neuro-circle w-16 h-16 mx-auto mb-4 flex items-center justify-center">
            <Zap className="w-8 h-8 text-orange-500" />
          </div>
          <h3 className="text-lg mb-3 text-[var(--neuro-text-primary)]">Today's Strain</h3>
          <div className="flex justify-center">
            <CircularProgress
              value={currentStrain}
              max={21}
              size={100}
              strokeWidth={6}
              color={getStrainColor(currentStrain)}
            >
              <div className="text-center">
                <span className="text-2xl text-[var(--neuro-text-primary)]">{currentStrain}</span>
                <p className="text-xs text-[var(--neuro-text-muted)]">/ 21</p>
              </div>
            </CircularProgress>
          </div>
          <p className="text-sm mt-3" style={{ color: getStrainColor(currentStrain) }}>
            Moderate intensity
          </p>
        </NeumorphicCard>

        {/* Recovery Score */}
        <NeumorphicCard className="text-center">
          <div className="neuro-circle w-16 h-16 mx-auto mb-4 flex items-center justify-center">
            <Shield className="w-8 h-8 text-green-500" />
          </div>
          <h3 className="text-lg mb-3 text-[var(--neuro-text-primary)]">Recovery Score</h3>
          <div className="flex justify-center">
            <CircularProgress
              value={currentRecovery}
              max={100}
              size={100}
              strokeWidth={6}
              color={recoveryStatus.color}
            >
              <div className="text-center">
                <span className="text-2xl text-[var(--neuro-text-primary)]">{currentRecovery}</span>
                <p className="text-xs text-[var(--neuro-text-muted)]">%</p>
              </div>
            </CircularProgress>
          </div>
          <p className="text-sm mt-3" style={{ color: recoveryStatus.color }}>
            {recoveryStatus.status}
          </p>
        </NeumorphicCard>
      </div>

      {/* Recovery Recommendation */}
      <NeumorphicCard>
        <div className="flex items-center space-x-3 mb-4">
          <div className="neuro-circle p-2">
            <Target className="w-5 h-5 text-blue-500" />
          </div>
          <h3 className="text-lg text-[var(--neuro-text-primary)]">Today's Recommendation</h3>
        </div>
        
        <div className="neuro-card-inset p-4 rounded-2xl">
          <div className="flex items-start space-x-3">
            <div className="w-3 h-3 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
            <div>
              <h4 className="text-sm mb-2 text-[var(--neuro-text-primary)]">Moderate Training Recommended</h4>
              <p className="text-sm text-[var(--neuro-text-secondary)]">
                Your recovery score of {currentRecovery}% suggests you're ready for moderate intensity training. 
                Consider cardio or strength training at 70-80% effort.
              </p>
              <div className="flex items-center space-x-2 mt-3">
                <Clock className="w-4 h-4 text-blue-500" />
                <p className="text-sm text-blue-600">Optimal window: {optimalTrainingWindow}</p>
              </div>
            </div>
          </div>
        </div>
      </NeumorphicCard>

      {/* Weekly Strain Balance */}
      <NeumorphicCard>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg text-[var(--neuro-text-primary)]">7-Day Strain Balance</h3>
          <div className="neuro-circle p-2">
            <Zap className="w-4 h-4 text-orange-500" />
          </div>
        </div>
        
        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={weeklyStrain}>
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
              <Bar 
                dataKey="strain" 
                radius={[4, 4, 0, 0]}
                fill="url(#gradientStrain)"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
        
        <div className="flex justify-between text-center mt-4">
          <div>
            <p className="text-sm text-[var(--neuro-text-muted)]">Weekly Average</p>
            <p className="text-lg text-[var(--neuro-text-primary)]">14.9</p>
          </div>
          <div>
            <p className="text-sm text-[var(--neuro-text-muted)]">Peak Day</p>
            <p className="text-lg text-[var(--neuro-text-primary)]">Saturday</p>
          </div>
          <div>
            <p className="text-sm text-[var(--neuro-text-muted)]">Recovery Day</p>
            <p className="text-lg text-[var(--neuro-text-primary)]">Sunday</p>
          </div>
        </div>
      </NeumorphicCard>

      {/* Training Zones */}
      <NeumorphicCard>
        <h3 className="text-lg mb-4 text-[var(--neuro-text-primary)]">Strain Zones</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 neuro-card-inset rounded-xl">
            <div className="flex items-center space-x-3">
              <div className="w-4 h-4 bg-green-500 rounded-full"></div>
              <span className="text-sm text-[var(--neuro-text-primary)]">Light (0-9)</span>
            </div>
            <span className="text-sm text-[var(--neuro-text-muted)]">Recovery & wellness</span>
          </div>
          
          <div className="flex items-center justify-between p-3 neuro-card-inset rounded-xl">
            <div className="flex items-center space-x-3">
              <div className="w-4 h-4 bg-yellow-500 rounded-full"></div>
              <span className="text-sm text-[var(--neuro-text-primary)]">Moderate (9-14)</span>
            </div>
            <span className="text-sm text-[var(--neuro-text-muted)]">Base building</span>
          </div>
          
          <div className="flex items-center justify-between p-3 neuro-card-inset rounded-xl">
            <div className="flex items-center space-x-3">
              <div className="w-4 h-4 bg-orange-500 rounded-full"></div>
              <span className="text-sm text-[var(--neuro-text-primary)]">High (14-18)</span>
            </div>
            <span className="text-sm text-[var(--neuro-text-muted)]">Performance gains</span>
          </div>
          
          <div className="flex items-center justify-between p-3 neuro-card-inset rounded-xl">
            <div className="flex items-center space-x-3">
              <div className="w-4 h-4 bg-red-500 rounded-full"></div>
              <span className="text-sm text-[var(--neuro-text-primary)]">Peak (18-21)</span>
            </div>
            <span className="text-sm text-[var(--neuro-text-muted)]">Max effort</span>
          </div>
        </div>
      </NeumorphicCard>

      <svg width="0" height="0">
        <defs>
          <linearGradient id="gradientStrain" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ff9f43" />
            <stop offset="100%" stopColor="#ff6b6b" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};