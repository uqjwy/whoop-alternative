/**
 * Flutter Bridge for Health Monitoring App
 * Provides communication layer between Flutter WebView and React components
 */

interface HealthData {
  type: 'healthData';
  timestamp: number;
  heartRate: number;
  hrv: {
    rmssd: number;
    pnn50: number;
    stressScore: number;
  };
  temperature: number;
  motion: {
    activity: string;
    steps: number;
    calories: number;
  };
  sleep?: {
    stage: string;
    efficiency: number;
    duration: number;
  };
}

interface DeviceStatus {
  type: 'deviceStatus';
  timestamp: number;
  isConnected: boolean;
  batteryLevel: number;
  signalStrength: number;
  deviceName: string;
  firmwareVersion: string;
  lastSync?: number;
}

class FlutterBridge {
  private static instance: FlutterBridge;
  private healthDataCallbacks: ((data: HealthData) => void)[] = [];
  private deviceStatusCallbacks: ((data: DeviceStatus) => void)[] = [];

  constructor() {
    this.setupEventListeners();
    this.setupWindowMethods();
  }

  static getInstance(): FlutterBridge {
    if (!FlutterBridge.instance) {
      FlutterBridge.instance = new FlutterBridge();
    }
    return FlutterBridge.instance;
  }

  private setupEventListeners() {
    // Listen for Flutter data events
    window.addEventListener('flutterHealthData', (event: Event) => {
      const customEvent = event as CustomEvent<HealthData>;
      this.healthDataCallbacks.forEach(callback => callback(customEvent.detail));
    });

    window.addEventListener('flutterDeviceStatus', (event: Event) => {
      const customEvent = event as CustomEvent<DeviceStatus>;
      this.deviceStatusCallbacks.forEach(callback => callback(customEvent.detail));
    });
  }

  private setupWindowMethods() {
    // Make bridge available globally
    (window as any).flutterBridge = {
      sendData: this.sendDataToFlutter.bind(this),
      requestData: this.requestHealthData.bind(this),
      requestDeviceStatus: this.requestDeviceStatus.bind(this),
    };

    // Setup update methods that Flutter will call
    (window as any).updateHealthData = (data: HealthData) => {
      window.dispatchEvent(new CustomEvent('flutterHealthData', { detail: data }));
    };

    (window as any).updateDeviceStatus = (data: DeviceStatus) => {
      window.dispatchEvent(new CustomEvent('flutterDeviceStatus', { detail: data }));
    };
  }

  /**
   * Subscribe to health data updates from Flutter
   */
  onHealthDataUpdate(callback: (data: HealthData) => void): () => void {
    this.healthDataCallbacks.push(callback);
    
    // Return unsubscribe function
    return () => {
      const index = this.healthDataCallbacks.indexOf(callback);
      if (index > -1) {
        this.healthDataCallbacks.splice(index, 1);
      }
    };
  }

  /**
   * Subscribe to device status updates from Flutter
   */
  onDeviceStatusUpdate(callback: (data: DeviceStatus) => void): () => void {
    this.deviceStatusCallbacks.push(callback);
    
    return () => {
      const index = this.deviceStatusCallbacks.indexOf(callback);
      if (index > -1) {
        this.deviceStatusCallbacks.splice(index, 1);
      }
    };
  }

  /**
   * Send data from React to Flutter
   */
  sendDataToFlutter(data: any): Promise<any> {
    return new Promise((resolve, reject) => {
      try {
        if ((window as any).flutter_inappwebview) {
          (window as any).flutter_inappwebview.callHandler('sendHealthData', data)
            .then(resolve)
            .catch(reject);
        } else {
          console.warn('Flutter bridge not available, data:', data);
          resolve({ status: 'bridge_not_available' });
        }
      } catch (error) {
        reject(error);
      }
    });
  }

  /**
   * Request current health data from Flutter
   */
  async requestHealthData(): Promise<HealthData | null> {
    try {
      if ((window as any).flutter_inappwebview) {
        const data = await (window as any).flutter_inappwebview.callHandler('requestHealthData');
        return data;
      } else {
        console.warn('Flutter bridge not available for health data request');
        return null;
      }
    } catch (error) {
      console.error('Failed to request health data:', error);
      return null;
    }
  }

  /**
   * Request current device status from Flutter
   */
  async requestDeviceStatus(): Promise<DeviceStatus | null> {
    try {
      if ((window as any).flutter_inappwebview) {
        const data = await (window as any).flutter_inappwebview.callHandler('requestDeviceStatus');
        return data;
      } else {
        console.warn('Flutter bridge not available for device status request');
        return null;
      }
    } catch (error) {
      console.error('Failed to request device status:', error);
      return null;
    }
  }

  /**
   * Send navigation request to Flutter
   */
  navigateInFlutter(screen: string): void {
    this.sendDataToFlutter({
      type: 'navigation',
      screen: screen,
      timestamp: Date.now(),
    });
  }

  /**
   * Send settings update to Flutter
   */
  updateFlutterSettings(settings: Record<string, any>): void {
    this.sendDataToFlutter({
      type: 'settings',
      settings: settings,
      timestamp: Date.now(),
    });
  }

  /**
   * Request sensor calibration from Flutter
   */
  requestCalibration(sensor: 'ppg' | 'imu' | 'temperature'): void {
    this.sendDataToFlutter({
      type: 'calibration',
      sensor: sensor,
      timestamp: Date.now(),
    });
  }

  /**
   * Check if running inside Flutter WebView
   */
  isInFlutterWebView(): boolean {
    return !!(window as any).flutter_inappwebview;
  }

  /**
   * Get mock data for development/testing
   */
  getMockHealthData(): HealthData {
    return {
      type: 'healthData',
      timestamp: Date.now(),
      heartRate: 72 + Math.random() * 20 - 10,
      hrv: {
        rmssd: 45.2 + Math.random() * 10 - 5,
        pnn50: 12.5 + Math.random() * 5 - 2.5,
        stressScore: 23 + Math.random() * 20 - 10,
      },
      temperature: 36.6 + Math.random() * 0.4 - 0.2,
      motion: {
        activity: ['low', 'moderate', 'high'][Math.floor(Math.random() * 3)],
        steps: Math.floor(8000 + Math.random() * 2000),
        calories: Math.floor(200 + Math.random() * 100),
      },
      sleep: {
        stage: ['awake', 'light', 'deep', 'rem'][Math.floor(Math.random() * 4)],
        efficiency: 85 + Math.random() * 10 - 5,
        duration: 480 + Math.random() * 60 - 30,
      },
    };
  }

  /**
   * Get mock device status for development/testing
   */
  getMockDeviceStatus(): DeviceStatus {
    return {
      type: 'deviceStatus',
      timestamp: Date.now(),
      isConnected: true,
      batteryLevel: Math.floor(70 + Math.random() * 30),
      signalStrength: -45 + Math.random() * 10 - 5,
      deviceName: 'Whoop Alternative v1',
      firmwareVersion: '1.0.0',
      lastSync: Date.now() - Math.floor(Math.random() * 300000), // Last 5 minutes
    };
  }
}

// Export singleton instance
export const flutterBridge = FlutterBridge.getInstance();

// Make bridge available globally for non-module usage
(window as any).flutterBridge = flutterBridge;

export type { HealthData, DeviceStatus };
