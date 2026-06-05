import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppOpenAdManager } from './src/ads/AppOpenAdManager';
import { AppErrorBoundary } from './src/components/AppErrorBoundary';
import { AdFreeProvider } from './src/context/AdFreeContext';
import { DatabaseProvider } from './src/context/DatabaseContext';
import { RootNavigator } from './src/navigation/RootNavigator';

export default function App() {
  return (
    <SafeAreaProvider>
      <AppErrorBoundary>
        <AdFreeProvider>
          <AppOpenAdManager />
          <DatabaseProvider>
            <RootNavigator />
            <StatusBar style="dark" />
          </DatabaseProvider>
        </AdFreeProvider>
      </AppErrorBoundary>
    </SafeAreaProvider>
  );
}
