import React, { useEffect, useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppButton } from '../components/AppButton';
import { LabeledField } from '../components/LabeledField';
import {
  deleteExercise,
  getExerciseById,
  insertExercise,
  updateExercise,
} from '../db/workoutRepository';
import type { ExerciseEditorScreenProps } from '../navigation/types';
import { colors } from '../theme/colors';

function parsePositiveInt(raw: string, label: string): number | null {
  const n = Number.parseInt(raw.trim(), 10);
  if (!Number.isFinite(n) || n < 1) {
    Alert.alert('Check ' + label, `Enter a whole number of at least 1 for ${label}.`);
    return null;
  }
  return n;
}

export function ExerciseEditorScreen({ navigation, route }: ExerciseEditorScreenProps) {
  const { date, exerciseId } = route.params;
  const isEdit = exerciseId != null;

  const [name, setName] = useState('');
  const [sets, setSets] = useState('3');
  const [reps, setReps] = useState('10');
  const [weight, setWeight] = useState('');
  const [notes, setNotes] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let cancelled = false;
    if (!exerciseId) return;
    (async () => {
      const row = await getExerciseById(exerciseId);
      if (cancelled || !row) return;
      setName(row.exerciseName);
      setSets(String(row.sets));
      setReps(String(row.repsPerSet));
      setWeight(row.weight ?? '');
      setNotes(row.notes ?? '');
    })();
    return () => {
      cancelled = true;
    };
  }, [exerciseId]);

  React.useLayoutEffect(() => {
    navigation.setOptions({
      title: isEdit ? 'Edit exercise' : 'New exercise',
    });
  }, [navigation, isEdit]);

  async function onSave() {
    const trimmedName = name.trim();
    if (!trimmedName) {
      Alert.alert('Exercise name', 'Please enter an exercise name.');
      return;
    }
    const setsN = parsePositiveInt(sets, 'sets');
    if (setsN == null) return;
    const repsN = parsePositiveInt(reps, 'reps per set');
    if (repsN == null) return;

    setSaving(true);
    try {
      const payload = {
        exerciseName: trimmedName,
        sets: setsN,
        repsPerSet: repsN,
        weight: weight.trim() || null,
        notes: notes.trim() || null,
      };
      if (isEdit && exerciseId != null) {
        await updateExercise(exerciseId, date, payload);
      } else {
        await insertExercise(date, payload);
      }
      navigation.goBack();
    } finally {
      setSaving(false);
    }
  }

  function onDelete() {
    if (!exerciseId) return;
    Alert.alert('Delete exercise?', 'This cannot be undone.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          await deleteExercise(exerciseId);
          navigation.goBack();
        },
      },
    ]);
  }

  return (
    <SafeAreaView style={styles.safe} edges={['bottom', 'left', 'right']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 64 : 0}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.hint}>
            All data stays on this device. Fields marked optional can be left blank.
          </Text>

          <LabeledField label="Exercise name" value={name} onChangeText={setName} placeholder="e.g. Back squat" />

          <View style={styles.row}>
            <View style={styles.half}>
              <LabeledField
                label="Sets"
                value={sets}
                onChangeText={setSets}
                keyboardType="number-pad"
                placeholder="3"
              />
            </View>
            <View style={styles.half}>
              <LabeledField
                label="Reps per set"
                value={reps}
                onChangeText={setReps}
                keyboardType="number-pad"
                placeholder="10"
              />
            </View>
          </View>

          <LabeledField
            label="Weight (optional)"
            value={weight}
            onChangeText={setWeight}
            placeholder="e.g. 135 lb or 60 kg"
          />

          <LabeledField
            label="Notes (optional)"
            value={notes}
            onChangeText={setNotes}
            placeholder="Tempo, pain-free range, etc."
            multiline
            style={styles.notesInput}
          />

          <AppButton title={isEdit ? 'Save changes' : 'Save exercise'} loading={saving} onPress={onSave} />

          {isEdit ? (
            <AppButton
              title="Delete exercise"
              variant="danger"
              style={styles.deleteBtn}
              onPress={onDelete}
            />
          ) : null}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  flex: {
    flex: 1,
  },
  scroll: {
    padding: 16,
    paddingBottom: 32,
  },
  hint: {
    fontSize: 14,
    color: colors.textMuted,
    marginBottom: 16,
    lineHeight: 20,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  half: {
    flex: 1,
  },
  notesInput: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  deleteBtn: {
    marginTop: 12,
  },
});
