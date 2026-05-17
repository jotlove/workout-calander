import type { WorkoutExercise, WorkoutExerciseInput } from '../types/workout';
import { getDatabase } from './database';

type Row = {
  id: number;
  date: string;
  exercise_name: string;
  sets: number;
  reps_per_set: number;
  weight: string | null;
  notes: string | null;
  sort_order: number;
};

function mapRow(row: Row): WorkoutExercise {
  return {
    id: row.id,
    date: row.date,
    exerciseName: row.exercise_name,
    sets: row.sets,
    repsPerSet: row.reps_per_set,
    weight: row.weight,
    notes: row.notes,
    sortOrder: row.sort_order,
  };
}

export async function getDatesWithWorkouts(): Promise<string[]> {
  const database = await getDatabase();
  const rows = await database.getAllAsync<{ date: string }>(
    `SELECT DISTINCT date FROM workout_exercises ORDER BY date ASC`,
  );
  return rows.map((r) => r.date);
}

export async function getExercisesForDate(date: string): Promise<WorkoutExercise[]> {
  const database = await getDatabase();
  const rows = await database.getAllAsync<Row>(
    `SELECT * FROM workout_exercises WHERE date = ? ORDER BY sort_order ASC, id ASC`,
    date,
  );
  return rows.map(mapRow);
}

async function nextSortOrder(date: string): Promise<number> {
  const database = await getDatabase();
  const row = await database.getFirstAsync<{ m: number | null }>(
    `SELECT MAX(sort_order) as m FROM workout_exercises WHERE date = ?`,
    date,
  );
  return (row?.m ?? -1) + 1;
}

export async function insertExercise(date: string, input: WorkoutExerciseInput): Promise<number> {
  const database = await getDatabase();
  const sortOrder = await nextSortOrder(date);
  const result = await database.runAsync(
    `INSERT INTO workout_exercises (date, exercise_name, sets, reps_per_set, weight, notes, sort_order)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    date,
    input.exerciseName.trim(),
    input.sets,
    input.repsPerSet,
    input.weight?.trim() ? input.weight.trim() : null,
    input.notes?.trim() ? input.notes.trim() : null,
    sortOrder,
  );
  return result.lastInsertRowId;
}

export async function updateExercise(
  id: number,
  date: string,
  input: WorkoutExerciseInput,
): Promise<void> {
  const database = await getDatabase();
  await database.runAsync(
    `UPDATE workout_exercises SET
      exercise_name = ?,
      sets = ?,
      reps_per_set = ?,
      weight = ?,
      notes = ?
    WHERE id = ? AND date = ?`,
    input.exerciseName.trim(),
    input.sets,
    input.repsPerSet,
    input.weight?.trim() ? input.weight.trim() : null,
    input.notes?.trim() ? input.notes.trim() : null,
    id,
    date,
  );
}

export async function deleteExercise(id: number): Promise<void> {
  const database = await getDatabase();
  await database.runAsync(`DELETE FROM workout_exercises WHERE id = ?`, id);
}

export async function getExerciseById(id: number): Promise<WorkoutExercise | null> {
  const database = await getDatabase();
  const row = await database.getFirstAsync<Row>(`SELECT * FROM workout_exercises WHERE id = ?`, id);
  return row ? mapRow(row) : null;
}
