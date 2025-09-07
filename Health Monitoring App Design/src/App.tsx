import React, { useState, useEffect } from 'react';
import { Dashboard } from './components/dashboard';
import { HRVAnalysis } from './components/hrv-analysis';
import { SleepTracking } from './components/sleep-tracking';
import { StrainRecovery } from './components/strain-recovery';
import { HealthInsights } from './components/health-insights';
import { DeviceManagement } from './components/device-management';
import PWATestingPanel from './components/PWATestingPanel';
import { flutterBridge } from './flutter-bridge';
import { 
  Home, 
  Activity, 
  Moon, 
  Zap, 
  Brain, 
  Smartphone,
  TestTube
} from 'lucide-react';
import './styles/neumorphic.css';

type Screen = 'dashboard' | 'hrv' | 'sleep' | 'strain' | 'insights' | 'device' | 'pwa-testing';

interface TabItem {
  id: Screen;
  label: string;
  icon: React.ComponentType<any>;
}

const tabs: TabItem[] = [
  { id: 'dashboard', label: 'Home', icon: Home },
  { id: 'hrv', label: 'HRV', icon: Activity },
  { id: 'sleep', label: 'Sleep', icon: Moon },
  { id: 'strain', label: 'Strain', icon: Zap },
  { id: 'insights', label: 'Insights', icon: Brain },
  { id: 'device', label: 'Device', icon: Smartphone },
  { id: 'pwa-testing', label: 'PWA Test', icon: TestTube }
];

export default function App() {
  const [activeScreen, setActiveScreen] = useState<Screen>('dashboard');

  const renderScreen = () => {
    switch (activeScreen) {
      case 'dashboard':
        return <Dashboard />;
      case 'hrv':
        return <HRVAnalysis />;
      case 'sleep':
        return <SleepTracking />;
      case 'strain':
        return <StrainRecovery />;
      case 'insights':
        return <HealthInsights />;
      case 'device':
        return <DeviceManagement />;
      case 'pwa-testing':
        return <PWATestingPanel />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="neuro-container min-h-screen">
      {/* Main Content */}
      <div className="pb-20">
        {renderScreen()}
      </div>

      {/* Bottom Tab Navigation */}
      <div className="fixed bottom-0 left-0 right-0 tab-bar border-t border-gray-200">
        <div className="flex justify-around items-center py-2 px-4">
          {tabs.map((tab) => {
            const IconComponent = tab.icon;
            const isActive = activeScreen === tab.id;
            
            return (
              <button
                key={tab.id}
                onClick={() => setActiveScreen(tab.id)}
                className={`tab-button flex flex-col items-center py-2 px-3 ${
                  isActive ? 'active' : ''
                }`}
              >
                <IconComponent 
                  className={`w-5 h-5 mb-1 ${
                    isActive 
                      ? 'text-blue-600' 
                      : 'text-[var(--neuro-text-muted)]'
                  }`} 
                />
                <span 
                  className={`text-xs ${
                    isActive 
                      ? 'text-blue-600' 
                      : 'text-[var(--neuro-text-muted)]'
                  }`}
                >
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}