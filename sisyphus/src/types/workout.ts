export interface Exercise {
  id: string;
  name: string;
  description?: string;
  category: string;
  equipment: string[];
  difficulty: string;
  primaryMuscles: string[];
  secondaryMuscles?: string[];
  instructions?: string[];
  videoUrl?: string;
  imageUrl?: string;
}

export interface SessionExercise {
  id: string;
  sessionId: string;
  exerciseId: string;
  alternativeExerciseId?: string | null;
  orderIndex: number;
  sequenceOrder: number;
  sets: number;
  reps: string;
  userWeightKg: string;
  equipment?: string;
  restSeconds: number;
  tempoPattern?: string | null;
  notes?: string | null;
  exercise: Exercise;
  alternativeExercise?: Exercise | null;
}

export interface WorkoutSession {
  id: string;
  routineId: string;
  name: string;
  dayOrder: number;
  estimatedDurationHours: string;
  description?: string;
  sessionExercises: SessionExercise[];
}

export interface WorkoutRoutine {
  id: string;
  name: string;
  description?: string;
  purpose?: string;
  targetDaysPerWeek: number;
  routineNumber: number;
  durationWeeks: number;
  gymName?: string;
  recommendations?: string;
  createdBy?: string;
  createdAt: string;
  updatedAt: string;
  sessions: WorkoutSession[];
}
