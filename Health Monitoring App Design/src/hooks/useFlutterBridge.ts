import { useState, useEffect, useCallback, useRef } from 'react';
import { flutterBridge, HealthData, DeviceStatus } from './flutter-bridge';

/**
 * React Hook for Flutter Bridge Integration
 * Provides real-time health data and device status with React state management
 */

interface UseFlutterBridgeOptions {
  enableMockData?: boolean;
  updateInterval?: number;
}

interface UseFlutterBridgeReturn {
  // Health Data
  healthData: HealthData | null;
  isHealthDataLoading: boolean;
  healthDataError: string | null;
  refreshHealthData: () => Promise<void>;
  
  // Device Status
  deviceStatus: DeviceStatus | null;
  isDeviceStatusLoading: boolean;
  deviceStatusError: string | null;
  refreshDeviceStatus: () => Promise<void>;
  
  // Bridge Status
  isBridgeAvailable: boolean;
  isConnected: boolean;
  lastUpdateTime: number | null;
  
  // Bridge Actions
  sendDataToFlutter: (data: any) => Promise<any>;
  navigateInFlutter: (screen: string) => void;
  updateFlutterSettings: (settings: Record<string, any>) => void;
  requestCalibration: (sensor: 'ppg' | 'imu' | 'temperature') => void;
}

export const useFlutterBridge = (options: UseFlutterBridgeOptions = {}): UseFlutterBridgeReturn => {
  const {
    enableMockData = false,
    updateInterval = 1000, // 1 second
  } = options;

  // Health Data State
  const [healthData, setHealthData] = useState<HealthData | null>(null);
  const [isHealthDataLoading, setIsHealthDataLoading] = useState(false);
  const [healthDataError, setHealthDataError] = useState<string | null>(null);

  // Device Status State
  const [deviceStatus, setDeviceStatus] = useState<DeviceStatus | null>(null);
  const [isDeviceStatusLoading, setIsDeviceStatusLoading] = useState(false);
  const [deviceStatusError, setDeviceStatusError] = useState<string | null>(null);

  // Bridge Status State
  const [isBridgeAvailable, setIsBridgeAvailable] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [lastUpdateTime, setLastUpdateTime] = useState<number | null>(null);

  // Refs for cleanup
  const healthDataUnsubscribe = useRef<(() => void) | null>(null);
  const deviceStatusUnsubscribe = useRef<(() => void) | null>(null);
  const mockDataInterval = useRef<NodeJS.Timeout | null>(null);

  // Initialize bridge and subscriptions
  useEffect(() => {
    const initializeBridge = () => {
      setIsBridgeAvailable(flutterBridge.isInFlutterWebView());

      // Subscribe to health data updates
      healthDataUnsubscribe.current = flutterBridge.onHealthDataUpdate((data: HealthData) => {
        setHealthData(data);
        setLastUpdateTime(Date.now());
        setHealthDataError(null);
        setIsHealthDataLoading(false);
      });

      // Subscribe to device status updates
      deviceStatusUnsubscribe.current = flutterBridge.onDeviceStatusUpdate((data: DeviceStatus) => {
        setDeviceStatus(data);
        setIsConnected(data.isConnected);
        setLastUpdateTime(Date.now());
        setDeviceStatusError(null);
        setIsDeviceStatusLoading(false);
      });

      // Request initial data
      refreshHealthData();
      refreshDeviceStatus();
    };

    const setupMockData = () => {
      if (enableMockData && !flutterBridge.isInFlutterWebView()) {
        // Generate mock data for development
        const generateMockData = () => {
          const mockHealthData = flutterBridge.getMockHealthData();
          const mockDeviceStatus = flutterBridge.getMockDeviceStatus();
          
          setHealthData(mockHealthData);
          setDeviceStatus(mockDeviceStatus);
          setIsConnected(mockDeviceStatus.isConnected);
          setLastUpdateTime(Date.now());
          setHealthDataError(null);
          setDeviceStatusError(null);
        };

        // Initial mock data
        generateMockData();
        
        // Setup interval for mock data updates
        mockDataInterval.current = setInterval(generateMockData, updateInterval);
      }
    };

    initializeBridge();
    setupMockData();

    // Cleanup on unmount
    return () => {
      if (healthDataUnsubscribe.current) {
        healthDataUnsubscribe.current();
      }
      if (deviceStatusUnsubscribe.current) {
        deviceStatusUnsubscribe.current();
      }
      if (mockDataInterval.current) {
        clearInterval(mockDataInterval.current);
      }
    };
  }, [enableMockData, updateInterval]);

  // Refresh health data
  const refreshHealthData = useCallback(async () => {
    if (enableMockData && !flutterBridge.isInFlutterWebView()) {
      // Use mock data in development
      setHealthData(flutterBridge.getMockHealthData());
      setLastUpdateTime(Date.now());
      return;
    }

    setIsHealthDataLoading(true);
    setHealthDataError(null);

    try {
      const data = await flutterBridge.requestHealthData();
      if (data) {
        setHealthData(data);
        setLastUpdateTime(Date.now());
      } else {
        setHealthDataError('No health data available');
      }
    } catch (error) {
      setHealthDataError(error instanceof Error ? error.message : 'Failed to fetch health data');
    } finally {
      setIsHealthDataLoading(false);
    }
  }, [enableMockData]);

  // Refresh device status
  const refreshDeviceStatus = useCallback(async () => {
    if (enableMockData && !flutterBridge.isInFlutterWebView()) {
      // Use mock data in development
      const mockStatus = flutterBridge.getMockDeviceStatus();
      setDeviceStatus(mockStatus);
      setIsConnected(mockStatus.isConnected);
      setLastUpdateTime(Date.now());
      return;
    }

    setIsDeviceStatusLoading(true);
    setDeviceStatusError(null);

    try {
      const data = await flutterBridge.requestDeviceStatus();
      if (data) {
        setDeviceStatus(data);
        setIsConnected(data.isConnected);
        setLastUpdateTime(Date.now());
      } else {
        setDeviceStatusError('No device status available');
      }
    } catch (error) {
      setDeviceStatusError(error instanceof Error ? error.message : 'Failed to fetch device status');
    } finally {
      setIsDeviceStatusLoading(false);
    }
  }, [enableMockData]);

  // Send data to Flutter
  const sendDataToFlutter = useCallback(async (data: any) => {
    try {
      return await flutterBridge.sendDataToFlutter(data);
    } catch (error) {
      console.error('Failed to send data to Flutter:', error);
      throw error;
    }
  }, []);

  // Navigation methods
  const navigateInFlutter = useCallback((screen: string) => {
    flutterBridge.navigateInFlutter(screen);
  }, []);

  const updateFlutterSettings = useCallback((settings: Record<string, any>) => {
    flutterBridge.updateFlutterSettings(settings);
  }, []);

  const requestCalibration = useCallback((sensor: 'ppg' | 'imu' | 'temperature') => {
    flutterBridge.requestCalibration(sensor);
  }, []);

  return {
    // Health Data
    healthData,
    isHealthDataLoading,
    healthDataError,
    refreshHealthData,
    
    // Device Status
    deviceStatus,
    isDeviceStatusLoading,
    deviceStatusError,
    refreshDeviceStatus,
    
    // Bridge Status
    isBridgeAvailable,
    isConnected,
    lastUpdateTime,
    
    // Bridge Actions
    sendDataToFlutter,
    navigateInFlutter,
    updateFlutterSettings,
    requestCalibration,
  };
};

/**
 * Hook for specific health metrics with computed values
 */
interface UseHealthMetricsReturn {
  currentHeartRate: number | null;
  averageHeartRate: number | null;
  stressLevel: 'low' | 'moderate' | 'high' | null;
  recoveryScore: number | null;
  sleepQuality: 'poor' | 'fair' | 'good' | 'excellent' | null;
  activityLevel: string | null;
  temperatureStatus: 'normal' | 'elevated' | 'fever' | null;
}

export const useHealthMetrics = (): UseHealthMetricsReturn => {
  const { healthData } = useFlutterBridge({ enableMockData: true });

  const currentHeartRate = healthData?.heartRate ?? null;
  
  const averageHeartRate = healthData ? 
    Math.round((healthData.heartRate + (healthData.hrv.rmssd * 1.5)) / 2) : null;

  const stressLevel = healthData?.hrv.stressScore ? 
    (healthData.hrv.stressScore < 20 ? 'low' : 
     healthData.hrv.stressScore < 40 ? 'moderate' : 'high') : null;

  const recoveryScore = healthData?.hrv ? 
    Math.round(100 - healthData.hrv.stressScore) : null;

  const sleepQuality = healthData?.sleep?.efficiency ? 
    (healthData.sleep.efficiency < 70 ? 'poor' :
     healthData.sleep.efficiency < 80 ? 'fair' :
     healthData.sleep.efficiency < 90 ? 'good' : 'excellent') : null;

  const activityLevel = healthData?.motion.activity ?? null;

  const temperatureStatus = healthData?.temperature ? 
    (healthData.temperature < 37.5 ? 'normal' :
     healthData.temperature < 38.5 ? 'elevated' : 'fever') : null;

  return {
    currentHeartRate,
    averageHeartRate,
    stressLevel,
    recoveryScore,
    sleepQuality,
    activityLevel,
    temperatureStatus,
  };
};
