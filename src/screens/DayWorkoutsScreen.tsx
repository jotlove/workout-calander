import { useFocusEffect } from '@react-navigation/native';
import React, { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppButton } from '../components/AppButton';
import { ExerciseCard } from '../components/ExerciseCard';
import { getExercisesForDate } from '../db/workoutRepository';
import type { DayWorkoutsScreenProps } from '../navigation/types';
import type { WorkoutExercise } from '../types/workout';
import { colors } from '../theme/colors';
import { formatDayTitle } from '../utils/dateFormat';

export function DayWorkoutsScreen({ navigation, route }: DayWorkoutsScreenProps) {
  const { date } = route.params;
  const [items, setItems] = useState<WorkoutExercise[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const rows = await getExercisesForDate(date);
      setItems(rows);
    } finally {
      setLoading(false);
    }
  }, [date]);

  useFocusEffect(
    useCallback(() => {
      void load();
    }, [load]),
  );

  React.useLayoutEffect(() => {
    navigation.setOptions({
      title: formatDayTitle(date),
    });
  }, [navigation, date]);

  return (
    <SafeAreaView style={styles.safe} edges={['bottom', 'left', 'right']}>
      <View style={styles.header}>
        <AppButton title="Add exercise" onPress={() => navigation.navigate('ExerciseEditor', { date })} />
      </View>

      {loading ? (
        <View style={styles.centered}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      ) : items.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyTitle}>No workouts logged</Text>
          <Text style={styles.emptyBody}>
            Tap “Add exercise” to record sets, reps, and optional weight or notes for this day.
          </Text>
          <AppButton
            title="Add first exercise"
            style={styles.emptyBtn}
            onPress={() => navigation.navigate('ExerciseEditor', { date })}
          />
        </View>
      ) : (
        <FlatList
          data={items}
          keyExtractor={(item) => String(item.id)}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <ExerciseCard
              exercise={item}
              onPress={() =>
                navigation.navigate('ExerciseEditor', { date, exerciseId: item.id })
              }
            />
          )}
          ItemSeparatorComponent={() => <View style={{ height: 0 }} />}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 12,
  },
  list: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  empty: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'center',
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 8,
    textAlign: 'center',
  },
  emptyBody: {
    fontSize: 15,
    color: colors.textMuted,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 20,
  },
  emptyBtn: {
    alignSelf: 'stretch',
  },
});
