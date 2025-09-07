import React from 'react';
import { NeumorphicCard, CircularProgress } from './neumorphic-card';
import { Heart, Activity, Battery, Wifi, TrendingUp, TrendingDown } from 'lucide-react';

export const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6 p-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl mb-2 text-[var(--neuro-text-primary)]">Health Dashboard</h1>
        <p className="text-[var(--neuro-text-secondary)]">Your wellness at a glance</p>
      </div>

      {/* Heart Rate Card */}
      <NeumorphicCard>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="neuro-circle p-3">
              <Heart className="w-6 h-6 text-red-500" />
            </div>
            <div>
              <h3 className="text-lg mb-1 text-[var(--neuro-text-primary)]">Heart Rate</h3>
              <p className="text-[var(--neuro-text-secondary)]">Real-time BPM</p>
            </div>
          </div>
          <div className="text-right">
            <div className="flex items-center space-x-2">
              <span className="text-3xl gradient-text">72</span>
              <div className="status-dot"></div>
            </div>
            <p className="text-sm text-[var(--neuro-text-muted)]">BPM</p>
          </div>
        </div>
      </NeumorphicCard>

      {/* HRV Status Card */}
      <NeumorphicCard>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="neuro-circle p-3">
              <Activity className="w-6 h-6 text-blue-500" />
            </div>
            <div>
              <h3 className="text-lg mb-1 text-[var(--neuro-text-primary)]">HRV Status</h3>
              <p className="text-[var(--neuro-text-secondary)]">Heart rate variability</p>
            </div>
          </div>
          <div className="text-right">
            <div className="flex items-center space-x-2">
              <span className="text-2xl text-[var(--neuro-text-primary)]">42ms</span>
              <TrendingUp className="w-4 h-4 text-green-500" />
            </div>
            <p className="text-sm text-green-500">+5% from yesterday</p>
          </div>
        </div>
      </NeumorphicCard>

      {/* Activity Status */}
      <NeumorphicCard>
        <div className="text-center">
          <div className="neuro-circle w-20 h-20 mx-auto mb-4 flex items-center justify-center">
            <Activity className="w-8 h-8 text-purple-500" />
          </div>
          <h3 className="text-lg mb-2 text-[var(--neuro-text-primary)]">Current Activity</h3>
          <div className="inline-block px-4 py-2 neuro-button">
            <span className="text-purple-600">Resting</span>
          </div>
        </div>
      </NeumorphicCard>

      {/* Device Status Grid */}
      <div className="grid grid-cols-2 gap-4">
        <NeumorphicCard className="text-center">
          <Battery className="w-8 h-8 mx-auto mb-3 text-green-500" />
          <h4 className="mb-1 text-[var(--neuro-text-primary)]">Battery</h4>
          <p className="text-2xl gradient-text">87%</p>
          <p className="text-xs text-[var(--neuro-text-muted)]">3 days remaining</p>
        </NeumorphicCard>
        
        <NeumorphicCard className="text-center">
          <Wifi className="w-8 h-8 mx-auto mb-3 text-blue-500" />
          <h4 className="mb-1 text-[var(--neuro-text-primary)]">Connection</h4>
          <p className="text-sm text-green-500">Connected</p>
          <p className="text-xs text-[var(--neuro-text-muted)]">Synced 2 min ago</p>
        </NeumorphicCard>
      </div>

      {/* Daily Progress */}
      <NeumorphicCard>
        <h3 className="text-lg mb-4 text-[var(--neuro-text-primary)]">Today's Progress</h3>
        <div className="flex justify-around">
          <div className="text-center">
            <CircularProgress
              value={8500}
              max={10000}
              size={80}
              strokeWidth={6}
              color="url(#gradient1)"
            >
              <div className="text-center">
                <p className="text-xs text-[var(--neuro-text-muted)]">Steps</p>
                <p className="text-sm text-[var(--neuro-text-primary)]">8.5K</p>
              </div>
            </CircularProgress>
          </div>
          
          <div className="text-center">
            <CircularProgress
              value={420}
              max={600}
              size={80}
              strokeWidth={6}
              color="#ff6b6b"
            >
              <div className="text-center">
                <p className="text-xs text-[var(--neuro-text-muted)]">Calories</p>
                <p className="text-sm text-[var(--neuro-text-primary)]">420</p>
              </div>
            </CircularProgress>
          </div>
          
          <div className="text-center">
            <CircularProgress
              value={6}
              max={8}
              size={80}
              strokeWidth={6}
              color="#4ecdc4"
            >
              <div className="text-center">
                <p className="text-xs text-[var(--neuro-text-muted)]">Sleep</p>
                <p className="text-sm text-[var(--neuro-text-primary)]">6h</p>
              </div>
            </CircularProgress>
          </div>
        </div>
      </NeumorphicCard>

      <svg width="0" height="0">
        <defs>
          <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#667eea" />
            <stop offset="100%" stopColor="#764ba2" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};