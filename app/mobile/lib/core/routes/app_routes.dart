import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import '../../screens/home_screen.dart';
import '../../screens/device_connection_screen.dart';
import '../../screens/health_dashboard_screen_simple.dart';
import '../../screens/sleep_analysis_screen.dart';
import '../../screens/settings_screen.dart';
import '../../screens/figma_webview_screen.dart';
import '../../screens/live_sensor_testing_screen.dart';

class AppRoutes {
  static final GoRouter router = GoRouter(
    initialLocation: '/',
    routes: [
      GoRoute(
        path: '/',
        name: 'home',
        builder: (context, state) => const HomeScreen(),
      ),
      GoRoute(
        path: '/device',
        name: 'device',
        builder: (context, state) => const DeviceConnectionScreen(),
      ),
      GoRoute(
        path: '/health',
        name: 'health',
        builder: (context, state) => const HealthDashboardScreen(),
      ),
      GoRoute(
        path: '/sleep',
        name: 'sleep',
        builder: (context, state) => const SleepAnalysisScreen(),
      ),
      GoRoute(
        path: '/settings',
        name: 'settings',
        builder: (context, state) => const SettingsScreen(),
      ),
      
      // Live Testing Screen for WebView Integration
      GoRoute(
        path: '/live-testing',
        name: 'live-testing',
        builder: (context, state) => const LiveSensorTestingScreen(),
      ),
      
      // Figma-designed advanced analytics screens
      GoRoute(
        path: '/figma/dashboard',
        name: 'figma-dashboard',
        builder: (context, state) => const FigmaWebViewScreen(
          screenName: 'dashboard',
          title: 'Advanced Dashboard',
        ),
      ),
      GoRoute(
        path: '/figma/hrv-analysis',
        name: 'figma-hrv',
        builder: (context, state) => const FigmaWebViewScreen(
          screenName: 'hrv-analysis',
          title: 'HRV Deep Analysis',
        ),
      ),
      GoRoute(
        path: '/figma/sleep-tracking',
        name: 'figma-sleep',
        builder: (context, state) => const FigmaWebViewScreen(
          screenName: 'sleep-tracking',
          title: 'Advanced Sleep Analysis',
        ),
      ),
      GoRoute(
        path: '/figma/strain-recovery',
        name: 'figma-strain',
        builder: (context, state) => const FigmaWebViewScreen(
          screenName: 'strain-recovery',
          title: 'Strain & Recovery',
        ),
      ),
      GoRoute(
        path: '/figma/health-insights',
        name: 'figma-insights',
        builder: (context, state) => const FigmaWebViewScreen(
          screenName: 'health-insights',
          title: 'Health Insights',
        ),
      ),
      GoRoute(
        path: '/figma/device-management',
        name: 'figma-device',
        builder: (context, state) => const FigmaWebViewScreen(
          screenName: 'device-management',
          title: 'Advanced Device Settings',
        ),
      ),
    ],
  );
}
