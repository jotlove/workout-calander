import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import type { WorkoutExercise } from '../types/workout';
import { colors } from '../theme/colors';

type Props = {
  exercise: WorkoutExercise;
  onPress: () => void;
};

export function ExerciseCard({ exercise, onPress }: Props) {
  const detail = `${exercise.sets}×${exercise.repsPerSet}${exercise.weight ? ` · ${exercise.weight}` : ''}`;
  return (
    <TouchableOpacity
      accessibilityRole="button"
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.header}>
        <Text style={styles.name} numberOfLines={2}>
          {exercise.exerciseName}
        </Text>
      </View>
      <Text style={styles.detail}>{detail}</Text>
      {exercise.notes ? (
        <Text style={styles.notes} numberOfLines={3}>
          {exercise.notes}
        </Text>
      ) : null}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  header: {
    marginBottom: 4,
  },
  name: {
    fontSize: 17,
    fontWeight: '600',
    color: colors.text,
  },
  detail: {
    fontSize: 15,
    color: colors.textMuted,
    marginTop: 2,
  },
  notes: {
    fontSize: 14,
    color: colors.textMuted,
    marginTop: 10,
    fontStyle: 'italic',
  },
});
