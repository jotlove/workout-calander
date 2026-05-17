import React, { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { Calendar } from 'react-native-calendars';
import type { DateData, MarkedDates } from 'react-native-calendars/src/types';
import { colors } from '../theme/colors';

type Props = {
  markedDates: MarkedDates;
  selectedDate: string;
  onSelectDate: (isoDate: string) => void;
};

export function WorkoutCalendarView({ markedDates, selectedDate, onSelectDate }: Props) {
  const marked = useMemo((): MarkedDates => {
    const next: MarkedDates = { ...markedDates };
    const existing = next[selectedDate];
    next[selectedDate] = {
      ...(existing ?? {}),
      selected: true,
      selectedColor: colors.primary,
    };
    return next;
  }, [markedDates, selectedDate]);

  return (
    <View style={styles.wrap}>
      <Calendar
        markingType="dot"
        markedDates={marked}
        onDayPress={(day: DateData) => onSelectDate(day.dateString)}
        theme={{
          backgroundColor: colors.surface,
          calendarBackground: colors.surface,
          textSectionTitleColor: colors.textMuted,
          selectedDayBackgroundColor: colors.primary,
          selectedDayTextColor: '#ffffff',
          todayTextColor: colors.primary,
          dayTextColor: colors.text,
          textDisabledColor: '#cbd5e1',
          dotColor: colors.calendarDot,
          selectedDotColor: '#ffffff',
          arrowColor: colors.primary,
          monthTextColor: colors.text,
          textDayFontWeight: '500',
          textMonthFontWeight: '700',
          textDayHeaderFontWeight: '600',
          stylesheet: {
            calendar: {
              header: {
                week: {
                  marginTop: 5,
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                },
              },
            },
          },
        }}
        style={styles.calendar}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  calendar: {
    paddingBottom: 8,
  },
});
