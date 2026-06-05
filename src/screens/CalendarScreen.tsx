import { useFocusEffect } from '@react-navigation/native';
import React, { useCallback, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppButton } from '../components/AppButton';
import { WorkoutCalendarView } from '../components/WorkoutCalendarView';
import { useAdFree } from '../context/AdFreeContext';
import { getDatesWithWorkouts } from '../db/workoutRepository';
import type { CalendarScreenProps } from '../navigation/types';
import { colors } from '../theme/colors';
import type { MarkedDates } from 'react-native-calendars/src/types';
import { formatDayTitle, todayIsoDate } from '../utils/dateFormat';

export function CalendarScreen({ navigation }: CalendarScreenProps) {
  const { isAdFree } = useAdFree();
  const [selectedDate, setSelectedDate] = useState(todayIsoDate());
  const [markedDates, setMarkedDates] = useState<MarkedDates>({});

  const refreshMarks = useCallback(async () => {
    const dates = await getDatesWithWorkouts();
    const next: MarkedDates = {};
    for (const d of dates) {
      next[d] = { marked: true, dotColor: colors.calendarDot };
    }
    setMarkedDates(next);
  }, []);

  useFocusEffect(
    useCallback(() => {
      void refreshMarks();
    }, [refreshMarks]),
  );

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <View style={styles.titleRow}>
          <Text style={styles.title}>Workout calendar</Text>
          {!isAdFree ? (
            <Pressable
              accessibilityRole="button"
              onPress={() => navigation.navigate('AdFree')}
              hitSlop={8}
            >
              <Text style={styles.adFreeLink}>Remove ads</Text>
            </Pressable>
          ) : null}
        </View>
        <Text style={styles.subtitle}>Days with logged exercises show a dot. Tap a day to view or edit.</Text>

        <WorkoutCalendarView
          markedDates={markedDates}
          selectedDate={selectedDate}
          onSelectDate={(iso) => {
            setSelectedDate(iso);
            navigation.navigate('DayWorkouts', { date: iso });
          }}
        />

        <View style={styles.preview}>
          <Text style={styles.previewLabel}>Selected</Text>
          <Text style={styles.previewDate}>{formatDayTitle(selectedDate)}</Text>
          <AppButton
            title="Open this day"
            onPress={() => navigation.navigate('DayWorkouts', { date: selectedDate })}
          />
          <AppButton
            title="Log workout for today"
            variant="outline"
            style={styles.secondaryBtn}
            onPress={() => {
              const t = todayIsoDate();
              setSelectedDate(t);
              navigation.navigate('DayWorkouts', { date: t });
            }}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scroll: {
    padding: 20,
    paddingBottom: 32,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 8,
  },
  title: {
    flex: 1,
    fontSize: 28,
    fontWeight: '700',
    color: colors.text,
  },
  adFreeLink: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.primary,
  },
  subtitle: {
    fontSize: 15,
    color: colors.textMuted,
    marginBottom: 20,
    lineHeight: 22,
  },
  preview: {
    marginTop: 24,
    padding: 16,
    backgroundColor: colors.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },
  previewLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  previewDate: {
    fontSize: 17,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 16,
  },
  secondaryBtn: {
    marginTop: 12,
  },
});
