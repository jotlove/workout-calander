export type WorkoutExercise = {
  id: number;
  date: string;
  exerciseName: string;
  sets: number;
  repsPerSet: number;
  weight: string | null;
  notes: string | null;
  sortOrder: number;
};

export type WorkoutExerciseInput = {
  exerciseName: string;
  sets: number;
  repsPerSet: number;
  weight?: string | null;
  notes?: string | null;
};
