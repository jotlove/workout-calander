import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { AdFreeScreen } from '../screens/AdFreeScreen';
import { CalendarScreen } from '../screens/CalendarScreen';
import { DayWorkoutsScreen } from '../screens/DayWorkoutsScreen';
import { ExerciseEditorScreen } from '../screens/ExerciseEditorScreen';
import { colors } from '../theme/colors';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

const navTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: colors.background,
    card: colors.surface,
    text: colors.text,
    border: colors.border,
    primary: colors.primary,
  },
};

export function RootNavigator() {
  return (
    <NavigationContainer theme={navTheme}>
      <Stack.Navigator
        initialRouteName="Calendar"
        screenOptions={{
          headerShadowVisible: false,
          headerStyle: { backgroundColor: colors.background },
          headerTitleStyle: { fontWeight: '700', color: colors.text },
          headerTintColor: colors.primary,
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        <Stack.Screen name="Calendar" component={CalendarScreen} options={{ headerShown: false }} />
        <Stack.Screen
          name="DayWorkouts"
          component={DayWorkoutsScreen}
          options={{ title: 'Day' }}
        />
        <Stack.Screen name="ExerciseEditor" component={ExerciseEditorScreen} />
        <Stack.Screen name="AdFree" component={AdFreeScreen} options={{ title: 'Ad-free' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
