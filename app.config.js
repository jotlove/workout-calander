/** @type {import('expo/config').ExpoConfig} */
const expo = {
  name: 'workout-calendar',
  slug: 'workout-calendar',
  version: '1.0.0',
  orientation: 'portrait',
  icon: './assets/icon.png',
  userInterfaceStyle: 'light',
  newArchEnabled: true,
  splash: {
    image: './assets/splash-icon.png',
    resizeMode: 'contain',
    backgroundColor: '#ffffff',
  },
  ios: {
    supportsTablet: true,
    bundleIdentifier: 'com.lovejot02.workoutcalendar',
    developmentTeam: 'NW367UPBAB',
    infoPlist: {
      ITSAppUsesNonExemptEncryption: false,
      NSLocalNetworkUsageDescription:
        'Workout Calendar connects to your Mac to load the app while you are developing.',
      NSBonjourServices: ['_expo._tcp'],
    },
  },
  android: {
    package: 'com.lovejot02.workoutcalendar',
    adaptiveIcon: {
      foregroundImage: './assets/adaptive-icon.png',
      backgroundColor: '#ffffff',
    },
    edgeToEdgeEnabled: true,
    predictiveBackGestureEnabled: false,
  },
  web: {
    favicon: './assets/favicon.png',
  },
  plugins: [
    'expo-dev-client',
    'expo-sqlite',
    [
      'react-native-google-mobile-ads',
      {
        androidAppId: 'ca-app-pub-3940256099942544~3347511713',
        iosAppId: 'ca-app-pub-3940256099942544~1458002511',
      },
    ],
    'expo-iap',
  ],
  extra: {
    eas: {
      projectId: '36901d27-a1c3-4d38-9519-f95cb9dac08a',
    },
  },
};

module.exports = {
  expo,
  'react-native-google-mobile-ads': {
    android_app_id: 'ca-app-pub-3940256099942544~3347511713',
    ios_app_id: 'ca-app-pub-3940256099942544~1458002511',
  },
};
