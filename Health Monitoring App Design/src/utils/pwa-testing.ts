/**
 * PWA Installation and Testing Utilities
 * Provides comprehensive testing for PWA features across platforms
 */

class PWATestingService {
  private installPrompt: any = null;
  private isStandalone = false;
  private testResults: string[] = [];

  constructor() {
    this.initializePWATesting();
  }

  private initializePWATesting() {
    // Check if running as PWA
    this.isStandalone = window.matchMedia('(display-mode: standalone)').matches ||
                       (window.navigator as any).standalone ||
                       document.referrer.includes('android-app://');

    // Listen for install prompt
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      this.installPrompt = e;
      this.logTest('Install prompt available');
    });

    // Listen for app installation
    window.addEventListener('appinstalled', () => {
      this.logTest('PWA successfully installed');
      this.installPrompt = null;
    });

    // Test Service Worker
    this.testServiceWorker();
    
    // Test PWA features
    this.testPWAFeatures();
  }

  private async testServiceWorker() {
    if ('serviceWorker' in navigator) {
      try {
        const registration = await navigator.serviceWorker.register('/sw.js');
        this.logTest('Service Worker registered successfully');
        
        registration.addEventListener('updatefound', () => {
          this.logTest('Service Worker update found');
        });

        // Test caching
        const cache = await caches.open('whoop-alt-v1.0.0');
        const cachedResponse = await cache.match('/');
        if (cachedResponse) {
          this.logTest('Cache working correctly');
        }
      } catch (error) {
        this.logTest(`Service Worker registration failed: ${error}`);
      }
    } else {
      this.logTest('Service Worker not supported');
    }
  }

  private testPWAFeatures() {
    // Test Web App Manifest
    const manifestLink = document.querySelector('link[rel="manifest"]');
    if (manifestLink) {
      this.logTest('Web App Manifest detected');
    }

    // Test if running as PWA
    if (this.isStandalone) {
      this.logTest('Running as standalone PWA');
    } else {
      this.logTest('Running in browser mode');
    }

    // Test notification support
    if ('Notification' in window) {
      this.logTest(`Notifications supported - Permission: ${Notification.permission}`);
    }

    // Test background sync
    if ('serviceWorker' in navigator && 'sync' in window.ServiceWorkerRegistration.prototype) {
      this.logTest('Background Sync supported');
    }

    // Test push messaging
    if ('serviceWorker' in navigator && 'PushManager' in window) {
      this.logTest('Push Messaging supported');
    }

    // Test device orientation
    if (screen.orientation) {
      this.logTest(`Screen orientation: ${screen.orientation.type}`);
    }

    // Test viewport
    const viewport = document.querySelector('meta[name="viewport"]');
    if (viewport) {
      this.logTest('Viewport meta tag configured');
    }
  }

  public async installPWA(): Promise<boolean> {
    if (!this.installPrompt) {
      this.logTest('Install prompt not available');
      return false;
    }

    try {
      const result = await this.installPrompt.prompt();
      this.logTest(`Install prompt result: ${result.outcome}`);
      
      if (result.outcome === 'accepted') {
        this.installPrompt = null;
        return true;
      }
      return false;
    } catch (error) {
      this.logTest(`Install error: ${error}`);
      return false;
    }
  }

  public testOfflineMode(): void {
    // Simulate offline mode
    window.dispatchEvent(new Event('offline'));
    this.logTest('Testing offline mode...');
    
    setTimeout(() => {
      window.dispatchEvent(new Event('online'));
      this.logTest('Back online');
    }, 5000);
  }

  public testPushNotification(): void {
    if ('Notification' in window) {
      if (Notification.permission === 'granted') {
        new Notification('PWA Test', {
          body: 'Push notification test successful!',
          icon: '/icons/icon-192x192.png',
          badge: '/icons/icon-72x72.png',
        });
        this.logTest('Push notification sent');
      } else if (Notification.permission !== 'denied') {
        Notification.requestPermission().then((permission) => {
          if (permission === 'granted') {
            this.testPushNotification();
          } else {
            this.logTest('Notification permission denied');
          }
        });
      }
    }
  }

  public async testCachePerformance(): Promise<void> {
    const startTime = performance.now();
    
    try {
      // Test cache retrieval speed
      const cache = await caches.open('whoop-alt-v1.0.0');
      const response = await cache.match('/');
      
      const endTime = performance.now();
      const loadTime = endTime - startTime;
      
      if (response) {
        this.logTest(`Cache retrieval: ${loadTime.toFixed(2)}ms`);
      } else {
        this.logTest('No cached content found');
      }
    } catch (error) {
      this.logTest(`Cache test error: ${error}`);
    }
  }

  public getTestResults(): string[] {
    return [...this.testResults];
  }

  public clearTestResults(): void {
    this.testResults = [];
  }

  private logTest(message: string): void {
    const timestamp = new Date().toLocaleTimeString();
    const logEntry = `[${timestamp}] ${message}`;
    this.testResults.push(logEntry);
    console.log(`PWA Test: ${logEntry}`);
    
    // Dispatch custom event for UI updates
    window.dispatchEvent(new CustomEvent('pwaTestUpdate', {
      detail: { message: logEntry, results: this.testResults }
    }));
  }

  public generateTestReport(): string {
    const report = {
      timestamp: new Date().toISOString(),
      userAgent: navigator.userAgent,
      isStandalone: this.isStandalone,
      hasInstallPrompt: !!this.installPrompt,
      features: {
        serviceWorker: 'serviceWorker' in navigator,
        notifications: 'Notification' in window,
        backgroundSync: 'serviceWorker' in navigator && 'sync' in window.ServiceWorkerRegistration.prototype,
        pushMessaging: 'serviceWorker' in navigator && 'PushManager' in window,
        offlineSupport: 'caches' in window,
      },
      testResults: this.testResults,
    };

    return JSON.stringify(report, null, 2);
  }
}

// Global PWA testing instance
const pwaTestingService = new PWATestingService();

// Export for use in React components
(window as any).pwaTestingService = pwaTestingService;

export default pwaTestingService;
