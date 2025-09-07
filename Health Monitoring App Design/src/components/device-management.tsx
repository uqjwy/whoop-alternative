import React, { useState } from 'react';
import { NeumorphicCard } from './neumorphic-card';
import { Smartphone, Battery, Wifi, Settings, Download, Check, AlertCircle } from 'lucide-react';

export const DeviceManagement: React.FC = () => {
  const [isConnected, setIsConnected] = useState(true);
  const [isCalibrating, setIsCalibrating] = useState(false);
  const [firmwareUpdate, setFirmwareUpdate] = useState(false);

  const handleCalibrate = () => {
    setIsCalibrating(true);
    setTimeout(() => setIsCalibrating(false), 3000);
  };

  const handleFirmwareUpdate = () => {
    setFirmwareUpdate(true);
    setTimeout(() => setFirmwareUpdate(false), 5000);
  };

  return (
    <div className="space-y-6 p-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl mb-2 text-[var(--neuro-text-primary)]">Device Management</h1>
        <p className="text-[var(--neuro-text-secondary)]">Connect and configure your wearables</p>
      </div>

      {/* Device Connection Status */}
      <NeumorphicCard>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <div className="neuro-circle p-4">
              <Smartphone className="w-8 h-8 text-blue-500" />
            </div>
            <div>
              <h3 className="text-lg text-[var(--neuro-text-primary)]">Health Band Pro</h3>
              <p className="text-sm text-[var(--neuro-text-secondary)]">Model: HB-2024</p>
            </div>
          </div>
          <div className="text-right">
            <div className="flex items-center space-x-2 mb-1">
              <div className={`w-3 h-3 rounded-full ${isConnected ? 'bg-green-500' : 'bg-red-500'}`}></div>
              <span className={`text-sm ${isConnected ? 'text-green-600' : 'text-red-600'}`}>
                {isConnected ? 'Connected' : 'Disconnected'}
              </span>
            </div>
            <p className="text-xs text-[var(--neuro-text-muted)]">
              {isConnected ? 'Last sync: 2 min ago' : 'Tap to reconnect'}
            </p>
          </div>
        </div>

        <div className="neuro-button p-4 rounded-xl cursor-pointer" onClick={() => setIsConnected(!isConnected)}>
          <div className="flex items-center justify-center space-x-2">
            <Wifi className="w-5 h-5 text-blue-500" />
            <span className="text-sm text-[var(--neuro-text-primary)]">
              {isConnected ? 'Disconnect Device' : 'Connect Device'}
            </span>
          </div>
        </div>
      </NeumorphicCard>

      {/* Battery Status */}
      <NeumorphicCard>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="neuro-circle p-2">
              <Battery className="w-5 h-5 text-green-500" />
            </div>
            <h3 className="text-lg text-[var(--neuro-text-primary)]">Battery Status</h3>
          </div>
          <span className="text-2xl gradient-text">87%</span>
        </div>

        <div className="space-y-4">
          <div className="neuro-card-inset p-4 rounded-xl">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-[var(--neuro-text-secondary)]">Current Level</span>
              <span className="text-sm text-[var(--neuro-text-primary)]">87%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3 neuro-card-inset">
              <div 
                className="h-3 rounded-full bg-gradient-to-r from-green-400 to-green-600 transition-all duration-500"
                style={{ width: '87%' }}
              ></div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="text-center">
              <p className="text-sm text-[var(--neuro-text-muted)]">Estimated remaining</p>
              <p className="text-lg text-[var(--neuro-text-primary)]">3.2 days</p>
            </div>
            <div className="text-center">
              <p className="text-sm text-[var(--neuro-text-muted)]">Last charged</p>
              <p className="text-lg text-[var(--neuro-text-primary)]">2 days ago</p>
            </div>
          </div>
        </div>
      </NeumorphicCard>

      {/* Sensor Calibration */}
      <NeumorphicCard>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="neuro-circle p-2">
              <Settings className="w-5 h-5 text-purple-500" />
            </div>
            <h3 className="text-lg text-[var(--neuro-text-primary)]">Sensor Calibration</h3>
          </div>
          {isCalibrating && (
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-blue-600">Calibrating...</span>
            </div>
          )}
        </div>

        <div className="space-y-3">
          <div className="neuro-card-inset p-4 rounded-xl">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-sm text-[var(--neuro-text-primary)]">Heart Rate Sensor</h4>
                <p className="text-xs text-[var(--neuro-text-muted)]">Last calibrated: 5 days ago</p>
              </div>
              <div className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-green-500" />
                <span className="text-xs text-green-600">Accurate</span>
              </div>
            </div>
          </div>

          <div className="neuro-card-inset p-4 rounded-xl">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-sm text-[var(--neuro-text-primary)]">Motion Sensor</h4>
                <p className="text-xs text-[var(--neuro-text-muted)]">Last calibrated: 12 days ago</p>
              </div>
              <div className="flex items-center space-x-2">
                <AlertCircle className="w-4 h-4 text-orange-500" />
                <span className="text-xs text-orange-600">Needs calibration</span>
              </div>
            </div>
          </div>

          <div className="neuro-card-inset p-4 rounded-xl">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-sm text-[var(--neuro-text-primary)]">Sleep Tracking</h4>
                <p className="text-xs text-[var(--neuro-text-muted)]">Last calibrated: 2 days ago</p>
              </div>
              <div className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-green-500" />
                <span className="text-xs text-green-600">Accurate</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4">
          <button
            onClick={handleCalibrate}
            disabled={isCalibrating}
            className="w-full neuro-button p-4 rounded-xl transition-all"
          >
            <div className="flex items-center justify-center space-x-2">
              <Settings className={`w-5 h-5 text-purple-500 ${isCalibrating ? 'animate-spin' : ''}`} />
              <span className="text-sm text-[var(--neuro-text-primary)]">
                {isCalibrating ? 'Calibrating Sensors...' : 'Calibrate All Sensors'}
              </span>
            </div>
          </button>
        </div>
      </NeumorphicCard>

      {/* Firmware Update */}
      <NeumorphicCard>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="neuro-circle p-2">
              <Download className="w-5 h-5 text-blue-500" />
            </div>
            <h3 className="text-lg text-[var(--neuro-text-primary)]">Firmware Update</h3>
          </div>
          {firmwareUpdate && (
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-blue-600">Updating...</span>
            </div>
          )}
        </div>

        <div className="neuro-card-inset p-4 rounded-xl mb-4">
          <div className="flex justify-between items-center mb-2">
            <div>
              <h4 className="text-sm text-[var(--neuro-text-primary)]">Current Version</h4>
              <p className="text-xs text-[var(--neuro-text-muted)]">v2.1.4</p>
            </div>
            <div>
              <h4 className="text-sm text-[var(--neuro-text-primary)]">Latest Version</h4>
              <p className="text-xs text-blue-600">v2.1.8 available</p>
            </div>
          </div>
          
          {firmwareUpdate && (
            <div className="mt-3">
              <div className="w-full bg-gray-200 rounded-full h-2 neuro-card-inset">
                <div 
                  className="h-2 rounded-full bg-gradient-to-r from-blue-400 to-blue-600 transition-all duration-300"
                  style={{ width: '45%' }}
                ></div>
              </div>
              <p className="text-xs text-blue-600 mt-1">45% complete</p>
            </div>
          )}
        </div>

        <div className="space-y-2 mb-4">
          <h4 className="text-sm text-[var(--neuro-text-primary)]">What's New in v2.1.8:</h4>
          <ul className="text-xs text-[var(--neuro-text-secondary)] space-y-1 ml-4">
            <li>• Improved heart rate accuracy</li>
            <li>• Better sleep stage detection</li>
            <li>• Extended battery life optimization</li>
            <li>• Bug fixes and performance improvements</li>
          </ul>
        </div>

        <button
          onClick={handleFirmwareUpdate}
          disabled={firmwareUpdate}
          className="w-full neuro-button p-4 rounded-xl transition-all"
        >
          <div className="flex items-center justify-center space-x-2">
            <Download className="w-5 h-5 text-blue-500" />
            <span className="text-sm text-[var(--neuro-text-primary)]">
              {firmwareUpdate ? 'Installing Update...' : 'Install Update'}
            </span>
          </div>
        </button>
      </NeumorphicCard>

      {/* Device Information */}
      <NeumorphicCard>
        <h3 className="text-lg mb-4 text-[var(--neuro-text-primary)]">Device Information</h3>
        <div className="space-y-3">
          <div className="flex justify-between">
            <span className="text-sm text-[var(--neuro-text-secondary)]">Serial Number</span>
            <span className="text-sm text-[var(--neuro-text-primary)]">HB24-7821-9034</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-[var(--neuro-text-secondary)]">Bluetooth Version</span>
            <span className="text-sm text-[var(--neuro-text-primary)]">5.2</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-[var(--neuro-text-secondary)]">Memory Usage</span>
            <span className="text-sm text-[var(--neuro-text-primary)]">2.1GB / 8GB</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-[var(--neuro-text-secondary)]">Last Reset</span>
            <span className="text-sm text-[var(--neuro-text-primary)]">15 days ago</span>
          </div>
        </div>
      </NeumorphicCard>
    </div>
  );
};