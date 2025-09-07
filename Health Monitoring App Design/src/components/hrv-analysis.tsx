import React, { useState } from 'react';
import { NeumorphicCard, CircularProgress } from './neumorphic-card';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { Brain, Shield, TrendingUp, Calendar } from 'lucide-react';

const hrvData7Days = [
  { day: 'Mon', value: 38 }, { day: 'Tue', value: 42 }, { day: 'Wed', value: 35 }, 
  { day: 'Thu', value: 45 }, { day: 'Fri', value: 40 }, { day: 'Sat', value: 47 }, 
  { day: 'Sun', value: 42 }
];

const hrvData30Days = [
  { day: '1', value: 38 }, { day: '5', value: 42 }, { day: '10', value: 35 }, 
  { day: '15', value: 45 }, { day: '20', value: 40 }, { day: '25', value: 47 }, 
  { day: '30', value: 42 }
];

export const HRVAnalysis: React.FC = () => {
  const [timeframe, setTimeframe] = useState<'7day' | '30day'>('7day');
  const currentData = timeframe === '7day' ? hrvData7Days : hrvData30Days;

  return (
    <div className="space-y-6 p-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl mb-2 text-[var(--neuro-text-primary)]">HRV Analysis</h1>
        <p className="text-[var(--neuro-text-secondary)]">Heart Rate Variability insights</p>
      </div>

      {/* Time Period Selector */}
      <div className="flex justify-center mb-6">
        <div className="neuro-card-inset rounded-full p-1 flex">
          <button
            onClick={() => setTimeframe('7day')}
            className={`px-4 py-2 rounded-full transition-all ${
              timeframe === '7day' ? 'neuro-button text-[var(--neuro-text-primary)]' : 'text-[var(--neuro-text-secondary)]'
            }`}
          >
            7 Days
          </button>
          <button
            onClick={() => setTimeframe('30day')}
            className={`px-4 py-2 rounded-full transition-all ${
              timeframe === '30day' ? 'neuro-button text-[var(--neuro-text-primary)]' : 'text-[var(--neuro-text-secondary)]'
            }`}
          >
            30 Days
          </button>
        </div>
      </div>

      {/* HRV Trend Chart */}
      <NeumorphicCard>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg text-[var(--neuro-text-primary)]">HRV Trend</h3>
          <div className="neuro-circle p-2">
            <TrendingUp className="w-4 h-4 text-blue-500" />
          </div>
        </div>
        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={currentData}>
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
                dataKey="value" 
                stroke="url(#gradientBlue)" 
                strokeWidth={3}
                dot={{ fill: '#667eea', strokeWidth: 0, r: 4 }}
                activeDot={{ r: 6, fill: '#764ba2' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </NeumorphicCard>

      {/* Status Cards Grid */}
      <div className="grid grid-cols-2 gap-4">
        {/* Stress Score */}
        <NeumorphicCard className="text-center">
          <div className="neuro-circle w-12 h-12 mx-auto mb-3 flex items-center justify-center">
            <Brain className="w-6 h-6 text-orange-500" />
          </div>
          <h4 className="mb-2 text-[var(--neuro-text-primary)]">Stress Score</h4>
          <div className="flex justify-center">
            <CircularProgress
              value={25}
              max={100}
              size={60}
              strokeWidth={4}
              color="#ff9f43"
            >
              <span className="text-lg text-[var(--neuro-text-primary)]">25</span>
            </CircularProgress>
          </div>
          <p className="text-xs text-green-500 mt-2">Low stress</p>
        </NeumorphicCard>

        {/* Recovery Score */}
        <NeumorphicCard className="text-center">
          <div className="neuro-circle w-12 h-12 mx-auto mb-3 flex items-center justify-center">
            <Shield className="w-6 h-6 text-green-500" />
          </div>
          <h4 className="mb-2 text-[var(--neuro-text-primary)]">Recovery</h4>
          <div className="flex justify-center">
            <CircularProgress
              value={82}
              max={100}
              size={60}
              strokeWidth={4}
              color="#26de81"
            >
              <span className="text-lg text-[var(--neuro-text-primary)]">82</span>
            </CircularProgress>
          </div>
          <p className="text-xs text-green-500 mt-2">Excellent</p>
        </NeumorphicCard>
      </div>

      {/* Insights Panel */}
      <NeumorphicCard>
        <div className="flex items-center space-x-3 mb-4">
          <div className="neuro-circle p-2">
            <Brain className="w-5 h-5 text-purple-500" />
          </div>
          <h3 className="text-lg text-[var(--neuro-text-primary)]">Insights & Recommendations</h3>
        </div>
        <div className="space-y-3">
          <div className="neuro-card-inset p-4 rounded-2xl">
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
              <div>
                <p className="text-sm text-[var(--neuro-text-primary)]">
                  Your HRV has improved by 12% over the last week, indicating better recovery.
                </p>
                <p className="text-xs text-[var(--neuro-text-muted)] mt-1">Based on sleep and activity patterns</p>
              </div>
            </div>
          </div>
          
          <div className="neuro-card-inset p-4 rounded-2xl">
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
              <div>
                <p className="text-sm text-[var(--neuro-text-primary)]">
                  Consider light activity today. Your recovery score suggests optimal training readiness.
                </p>
                <p className="text-xs text-[var(--neuro-text-muted)] mt-1">Personalized recommendation</p>
              </div>
            </div>
          </div>
          
          <div className="neuro-card-inset p-4 rounded-2xl">
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-orange-500 rounded-full mt-2"></div>
              <div>
                <p className="text-sm text-[var(--neuro-text-primary)]">
                  Try deep breathing exercises to maintain low stress levels throughout the day.
                </p>
                <p className="text-xs text-[var(--neuro-text-muted)] mt-1">Wellness tip</p>
              </div>
            </div>
          </div>
        </div>
      </NeumorphicCard>

      <svg width="0" height="0">
        <defs>
          <linearGradient id="gradientBlue" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#667eea" />
            <stop offset="100%" stopColor="#764ba2" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};