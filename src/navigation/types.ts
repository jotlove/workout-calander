import type { NativeStackScreenProps } from '@react-navigation/native-stack';

export type RootStackParamList = {
  Calendar: undefined;
  DayWorkouts: { date: string };
  ExerciseEditor: { date: string; exerciseId?: number };
  AdFree: undefined;
};

export type CalendarScreenProps = NativeStackScreenProps<RootStackParamList, 'Calendar'>;
export type DayWorkoutsScreenProps = NativeStackScreenProps<RootStackParamList, 'DayWorkouts'>;
export type ExerciseEditorScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'ExerciseEditor'
>;
export type AdFreeScreenProps = NativeStackScreenProps<RootStackParamList, 'AdFree'>;
