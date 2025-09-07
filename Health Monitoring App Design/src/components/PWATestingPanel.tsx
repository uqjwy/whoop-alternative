import React, { useState, useEffect } from 'react';
import pwaTestingService from '../utils/pwa-testing';

interface TestResult {
  message: string;
  timestamp: string;
}

export function PWATestingPanel() {
  const [testResults, setTestResults] = useState<string[]>([]);
  const [isInstalling, setIsInstalling] = useState(false);
  const [isStandalone, setIsStandalone] = useState(false);

  useEffect(() => {
    // Listen for PWA test updates
    const handleTestUpdate = (event: CustomEvent) => {
      setTestResults(event.detail.results);
    };

    window.addEventListener('pwaTestUpdate', handleTestUpdate as EventListener);
    
    // Initialize test results
    setTestResults(pwaTestingService.getTestResults());
    
    // Check PWA status
    setIsStandalone(
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as any).standalone ||
      document.referrer.includes('android-app://')
    );

    return () => {
      window.removeEventListener('pwaTestUpdate', handleTestUpdate as EventListener);
    };
  }, []);

  const handleInstallPWA = async () => {
    setIsInstalling(true);
    try {
      const installed = await pwaTestingService.installPWA();
      console.log('PWA install result:', installed);
    } catch (error) {
      console.error('Install failed:', error);
    } finally {
      setIsInstalling(false);
    }
  };

  const handleTestOffline = () => {
    pwaTestingService.testOfflineMode();
  };

  const handleTestNotifications = () => {
    pwaTestingService.testPushNotification();
  };

  const handleTestCache = () => {
    pwaTestingService.testCachePerformance();
  };

  const handleClearResults = () => {
    pwaTestingService.clearTestResults();
    setTestResults([]);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          PWA Testing Dashboard
        </h1>
        <p className="text-gray-600">
          Test Progressive Web App features and installation
        </p>
      </div>

      {/* Status Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white p-6 rounded-lg shadow-md border">
          <h3 className="text-lg font-semibold mb-2">App Mode</h3>
          <div className="text-2xl font-bold mb-2">
            {isStandalone ? 'Standalone' : 'Browser'}
          </div>
          <span className={`px-2 py-1 rounded text-sm ${
            isStandalone ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
          }`}>
            {isStandalone ? 'PWA Installed' : 'Web Browser'}
          </span>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md border">
          <h3 className="text-lg font-semibold mb-2">Service Worker</h3>
          <div className="text-2xl font-bold mb-2">
            {'serviceWorker' in navigator ? 'Supported' : 'Not Supported'}
          </div>
          <span className={`px-2 py-1 rounded text-sm ${
            'serviceWorker' in navigator ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
          }`}>
            {'serviceWorker' in navigator ? 'Active' : 'Inactive'}
          </span>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md border">
          <h3 className="text-lg font-semibold mb-2">Notifications</h3>
          <div className="text-2xl font-bold mb-2 capitalize">
            {Notification.permission}
          </div>
          <span className={`px-2 py-1 rounded text-sm ${
            Notification.permission === 'granted' ? 'bg-green-100 text-green-800' : 
            Notification.permission === 'denied' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'
          }`}>
            {Notification.permission}
          </span>
        </div>
      </div>

      {/* Testing Controls */}
      <div className="bg-white p-6 rounded-lg shadow-md border mb-6">
        <h2 className="text-xl font-semibold mb-4">PWA Testing Controls</h2>
        <p className="text-gray-600 mb-4">Test various PWA features and functionality</p>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {!isStandalone && (
            <button 
              onClick={handleInstallPWA}
              disabled={isInstalling}
              className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white px-4 py-2 rounded transition-colors"
            >
              {isInstalling ? 'Installing...' : 'Install PWA'}
            </button>
          )}
          
          <button 
            onClick={handleTestOffline}
            className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded transition-colors"
          >
            Test Offline
          </button>
          
          <button 
            onClick={handleTestNotifications}
            className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded transition-colors"
          >
            Test Notifications
          </button>
          
          <button 
            onClick={handleTestCache}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded transition-colors"
          >
            Test Cache
          </button>
        </div>
      </div>

      {/* Test Results */}
      <div className="bg-white p-6 rounded-lg shadow-md border">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Test Results</h2>
          <button 
            onClick={handleClearResults}
            className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-sm transition-colors"
          >
            Clear Log
          </button>
        </div>
        
        <div className="bg-gray-900 rounded p-4 h-64 overflow-y-auto">
          {testResults.length === 0 ? (
            <p className="text-gray-400 text-center py-8">
              No test results yet. Run some tests to see results here.
            </p>
          ) : (
            <div className="space-y-1">
              {testResults.map((result, index) => (
                <div 
                  key={index}
                  className="text-sm font-mono text-green-400 bg-gray-800 p-2 rounded"
                >
                  {result}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Installation Guide */}
      <div className="bg-white p-6 rounded-lg shadow-md border">
        <h2 className="text-xl font-semibold mb-4">Installation Guide</h2>
        <p className="text-gray-600 mb-4">How to install the PWA on different platforms</p>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold mb-2">📱 Mobile (iOS/Android)</h4>
            <ul className="text-sm space-y-1 text-gray-600">
              <li>• Open in Safari (iOS) or Chrome (Android)</li>
              <li>• Tap share button or browser menu</li>
              <li>• Select "Add to Home Screen"</li>
              <li>• Confirm installation</li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-2">💻 Desktop (Chrome/Edge)</h4>
            <ul className="text-sm space-y-1 text-gray-600">
              <li>• Look for install icon in address bar</li>
              <li>• Click "Install" button above</li>
              <li>• Or use browser menu → "Install App"</li>
              <li>• App will appear in applications</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PWATestingPanel;
