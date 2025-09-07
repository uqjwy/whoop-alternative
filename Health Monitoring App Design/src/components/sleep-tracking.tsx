import React from 'react';
import { NeumorphicCard, CircularProgress } from './neumorphic-card';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip, BarChart, Bar } from 'recharts';
import { Moon, Clock, Zap, TrendingUp } from 'lucide-react';

const sleepStages = [
  { time: '22:00', light: 60, deep: 20, rem: 0, awake: 20 },
  { time: '23:00', light: 80, deep: 20, rem: 0, awake: 0 },
  { time: '00:00', light: 40, deep: 60, rem: 0, awake: 0 },
  { time: '01:00', light: 20, deep: 80, rem: 0, awake: 0 },
  { time: '02:00', light: 30, deep: 50, rem: 20, awake: 0 },
  { time: '03:00', light: 40, deep: 30, rem: 30, awake: 0 },
  { time: '04:00', light: 60, deep: 20, rem: 20, awake: 0 },
  { time: '05:00', light: 70, deep: 10, rem: 20, awake: 0 },
  { time: '06:00', light: 80, deep: 0, rem: 0, awake: 20 },
];

const trendData = [
  { day: 'Mon', quality: 78, duration: 7.2 },
  { day: 'Tue', quality: 82, duration: 7.8 },
  { day: 'Wed', quality: 75, duration: 6.9 },
  { day: 'Thu', quality: 88, duration: 8.1 },
  { day: 'Fri', quality: 71, duration: 6.5 },
  { day: 'Sat', quality: 85, duration: 8.5 },
  { day: 'Sun', quality: 79, duration: 7.6 }
];

export const SleepTracking: React.FC = () => {
  return (
    <div className="space-y-6 p-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl mb-2 text-[var(--neuro-text-primary)]">Sleep Tracking</h1>
        <p className="text-[var(--neuro-text-secondary)]">Your rest and recovery insights</p>
      </div>

      {/* Sleep Quality Score */}
      <NeumorphicCard className="text-center">
        <div className="flex items-center justify-center space-x-4 mb-6">
          <div className="neuro-circle p-3">
            <Moon className="w-6 h-6 text-blue-500" />
          </div>
          <h2 className="text-xl text-[var(--neuro-text-primary)]">Last Night's Sleep</h2>
        </div>
        
        <div className="flex justify-center mb-4">
          <CircularProgress
            value={84}
            max={100}
            size={120}
            strokeWidth={8}
            color="url(#gradientSleep)"
          >
            <div className="text-center">
              <span className="text-3xl gradient-text">84</span>
              <p className="text-sm text-[var(--neuro-text-muted)]">Quality Score</p>
            </div>
          </CircularProgress>
        </div>
        
        <div className="flex justify-around text-center">
          <div>
            <p className="text-2xl text-[var(--neuro-text-primary)]">7h 42m</p>
            <p className="text-sm text-[var(--neuro-text-muted)]">Duration</p>
          </div>
          <div>
            <p className="text-2xl text-[var(--neuro-text-primary)]">89%</p>
            <p className="text-sm text-[var(--neuro-text-muted)]">Efficiency</p>
          </div>
        </div>
      </NeumorphicCard>

      {/* Hypnogram */}
      <NeumorphicCard>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg text-[var(--neuro-text-primary)]">Sleep Stages</h3>
          <div className="neuro-circle p-2">
            <Clock className="w-4 h-4 text-purple-500" />
          </div>
        </div>
        
        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={sleepStages} stackOffset="expand">
              <XAxis 
                dataKey="time" 
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: 'var(--neuro-text-muted)' }}
                interval={1}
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
              <Bar dataKey="awake" stackId="a" fill="#ff6b6b" radius={[2, 2, 0, 0]} />
              <Bar dataKey="rem" stackId="a" fill="#4ecdc4" radius={[2, 2, 0, 0]} />
              <Bar dataKey="light" stackId="a" fill="#45b7d1" radius={[2, 2, 0, 0]} />
              <Bar dataKey="deep" stackId="a" fill="#2c3e50" radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        
        <div className="flex justify-around text-xs mt-4">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-gray-800 rounded"></div>
            <span className="text-[var(--neuro-text-muted)]">Deep</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-blue-500 rounded"></div>
            <span className="text-[var(--neuro-text-muted)]">Light</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-teal-500 rounded"></div>
            <span className="text-[var(--neuro-text-muted)]">REM</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-red-500 rounded"></div>
            <span className="text-[var(--neuro-text-muted)]">Awake</span>
          </div>
        </div>
      </NeumorphicCard>

      {/* Sleep Metrics Grid */}
      <div className="grid grid-cols-3 gap-4">
        <NeumorphicCard className="text-center">
          <div className="neuro-circle w-12 h-12 mx-auto mb-3 flex items-center justify-center">
            <div className="w-6 h-6 bg-gray-800 rounded"></div>
          </div>
          <h4 className="text-sm mb-1 text-[var(--neuro-text-primary)]">Deep Sleep</h4>
          <p className="text-lg text-[var(--neuro-text-primary)]">1h 24m</p>
          <p className="text-xs text-[var(--neuro-text-muted)]">18%</p>
        </NeumorphicCard>
        
        <NeumorphicCard className="text-center">
          <div className="neuro-circle w-12 h-12 mx-auto mb-3 flex items-center justify-center">
            <div className="w-6 h-6 bg-teal-500 rounded"></div>
          </div>
          <h4 className="text-sm mb-1 text-[var(--neuro-text-primary)]">REM Sleep</h4>
          <p className="text-lg text-[var(--neuro-text-primary)]">1h 52m</p>
          <p className="text-xs text-[var(--neuro-text-muted)]">24%</p>
        </NeumorphicCard>
        
        <NeumorphicCard className="text-center">
          <div className="neuro-circle w-12 h-12 mx-auto mb-3 flex items-center justify-center">
            <Zap className="w-6 h-6 text-orange-500" />
          </div>
          <h4 className="text-sm mb-1 text-[var(--neuro-text-primary)]">Restfulness</h4>
          <p className="text-lg text-[var(--neuro-text-primary)]">92%</p>
          <p className="text-xs text-green-500">Excellent</p>
        </NeumorphicCard>
      </div>

      {/* 30-Day Trend */}
      <NeumorphicCard>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg text-[var(--neuro-text-primary)]">7-Day Sleep Trend</h3>
          <div className="neuro-circle p-2">
            <TrendingUp className="w-4 h-4 text-green-500" />
          </div>
        </div>
        
        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={trendData}>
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
                dataKey="quality" 
                stroke="url(#gradientSleep)" 
                strokeWidth={3}
                dot={{ fill: '#667eea', strokeWidth: 0, r: 4 }}
                activeDot={{ r: 6, fill: '#764ba2' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        
        <div className="text-center mt-4">
          <p className="text-sm text-[var(--neuro-text-muted)]">Average quality score: 78/100</p>
        </div>
      </NeumorphicCard>

      <svg width="0" height="0">
        <defs>
          <linearGradient id="gradientSleep" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#667eea" />
            <stop offset="100%" stopColor="#764ba2" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};