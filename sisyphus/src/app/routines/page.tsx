"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { WorkoutRoutine, WorkoutSession, SessionExercise } from "@/types/workout";
import WeightScalePicker from "@/components/WeightScalePicker";
import {
  Dumbbell,
  Calendar,
  Clock,
  Flame,
  ShieldAlert,
  Zap,
  Scale,
  Repeat,
  Building2,
  Info,
  Check,
  RefreshCw,
  Layers,
  Award,
  ArrowLeft,
  Database
} from "lucide-react";

export default function RoutineViewPage() {
  const [routines, setRoutines] = useState<WorkoutRoutine[]>([]);
  const [selectedRoutine, setSelectedRoutine] = useState<WorkoutRoutine | null>(null);
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Estado para la romana interactiva de edición de peso
  const [pickerExercise, setPickerExercise] = useState<SessionExercise | null>(null);

  const fetchRoutines = async () => {
    setLoading(true);
    setError(null);
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";
      const res = await fetch(`${apiUrl}/workouts`);
      if (!res.ok) throw new Error(`Error HTTP: ${res.status}`);
      const json = await res.json();
      if (json.success && json.data.length > 0) {
        setRoutines(json.data);
        setSelectedRoutine(json.data[0]);
        if (json.data[0].sessions && json.data[0].sessions.length > 0) {
          setActiveSessionId(json.data[0].sessions[0].id);
        }
      } else {
        setRoutines([]);
      }
    } catch (err: any) {
      setError(err.message || "Error al conectar con la API de Backend");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRoutines();
  }, []);

  const handleWeightSave = async (exerciseId: string, newWeightKg: number) => {
    if (!selectedRoutine) return;
    try {
      const weightStr = newWeightKg.toString();
      const updatedRoutines = routines.map((r) => {
        if (r.id !== selectedRoutine.id) return r;
        return {
          ...r,
          sessions: r.sessions.map((s) => ({
            ...s,
            sessionExercises: s.sessionExercises.map((se) =>
              se.id === exerciseId ? { ...se, userWeightKg: weightStr } : se
            ),
          })),
        };
      });
      setRoutines(updatedRoutines);
      const newSel = updatedRoutines.find((r) => r.id === selectedRoutine.id);
      if (newSel) setSelectedRoutine(newSel);
    } catch (err) {
      console.error("Error al guardar peso:", err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-center items-center p-6">
        <div className="relative w-16 h-16 mb-4">
          <div className="absolute inset-0 rounded-full border-4 border-cyan-500/20 animate-ping"></div>
          <div className="absolute inset-0 rounded-full border-4 border-t-cyan-400 border-r-transparent border-b-purple-500 border-l-transparent animate-spin"></div>
        </div>
        <p className="text-cyan-400 font-mono text-sm tracking-widest animate-pulse">CARGANDO RUTINA SISYPHUS...</p>
      </div>
    );
  }

  if (error || !selectedRoutine) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-center items-center p-6">
        <div className="bg-red-500/10 border border-red-500/30 rounded-2xl p-8 max-w-md text-center backdrop-blur-xl">
          <ShieldAlert className="w-12 h-12 text-red-400 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-slate-100 mb-2">No se pudo cargar la rutina</h2>
          <p className="text-sm text-slate-400 mb-6">{error || "No hay rutinas disponibles en el sistema."}</p>
          <button
            onClick={fetchRoutines}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold transition-all shadow-lg shadow-cyan-500/20"
          >
            <RefreshCw className="w-4 h-4" /> Reintentar Conexión
          </button>
        </div>
      </div>
    );
  }

  const activeSession = selectedRoutine.sessions.find((s) => s.id === activeSessionId) || selectedRoutine.sessions[0];

  const groupedExercises: { [key: number]: SessionExercise[] } = {};
  if (activeSession) {
    activeSession.sessionExercises.forEach((se) => {
      if (!groupedExercises[se.orderIndex]) {
        groupedExercises[se.orderIndex] = [];
      }
      groupedExercises[se.orderIndex].push(se);
    });
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-cyan-500 selection:text-slate-950 pb-20">
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/3 -right-40 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-4 border-b border-slate-800/80">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="p-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-slate-200 transition-all"
              title="Volver al inicio"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-purple-600 p-0.5 flex items-center justify-center shadow-lg shadow-cyan-500/20">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <Dumbbell className="w-5 h-5 text-cyan-400" />
              </div>
            </div>
            <div>
              <span className="text-xs font-mono text-cyan-400 tracking-wider uppercase font-semibold">SISYPHUS GYM OS</span>
              <h1 className="text-lg font-bold text-slate-100">Visor de Rutinas de Entrenamiento</h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/exercises"
              className="px-4 py-2 rounded-xl bg-slate-900 border border-purple-500/40 hover:border-purple-400 text-purple-300 font-semibold text-xs transition-all flex items-center gap-2"
            >
              <Database className="w-4 h-4 text-purple-400" /> Base de Datos (DB)
            </Link>
          </div>

          {routines.length > 1 && (
            <select
              value={selectedRoutine.id}
              onChange={(e) => {
                const r = routines.find((item) => item.id === e.target.value);
                if (r) {
                  setSelectedRoutine(r);
                  if (r.sessions.length > 0) setActiveSessionId(r.sessions[0].id);
                }
              }}
              className="bg-slate-900 border border-slate-700/80 text-slate-200 text-sm rounded-xl px-4 py-2 focus:outline-none focus:border-cyan-400"
            >
              {routines.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name.replace(/\s*\([^)]*\)/g, "")}
                </option>
              ))}
            </select>
          )}
        </div>

        {/* NIVEL 1: CABECERA Y FICHA DE RUTINA */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-slate-900/90 to-slate-900/40 border border-slate-800/80 p-6 sm:p-8 backdrop-blur-xl shadow-2xl mb-8">
          <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-2xl pointer-events-none"></div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 flex items-center gap-1.5">
                  <Flame className="w-3.5 h-3.5" />
                  {selectedRoutine.purpose || "Aumento de Rendimiento"}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-purple-500/10 text-purple-300 border border-purple-500/30 flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5 text-purple-400" />
                  Rutina #{selectedRoutine.routineNumber}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-slate-800 text-slate-300 border border-slate-700 flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5 text-slate-400" />
                  {selectedRoutine.gymName || "Gimnasio Principal"}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-slate-100 via-slate-200 to-slate-400 tracking-tight">
                {selectedRoutine.name.replace(/\s*\([^)]*\)/g, "")}
              </h1>

              {selectedRoutine.description && (
                <p className="text-slate-400 text-sm leading-relaxed">{selectedRoutine.description}</p>
              )}
            </div>

            <div className="flex items-center gap-4 bg-slate-950/60 p-4 rounded-2xl border border-slate-800/80 self-start lg:self-center">
              <div className="text-center px-3 border-r border-slate-800">
                <div className="flex items-center justify-center gap-1 text-slate-400 text-xs mb-1">
                  <Calendar className="w-3.5 h-3.5 text-cyan-400" /> Días/sem
                </div>
                <span className="text-2xl font-black text-slate-100">{selectedRoutine.targetDaysPerWeek}</span>
              </div>
              <div className="text-center px-3">
                <div className="flex items-center justify-center gap-1 text-slate-400 text-xs mb-1">
                  <Clock className="w-3.5 h-3.5 text-purple-400" /> Duración
                </div>
                <span className="text-2xl font-black text-slate-100">
                  {selectedRoutine.durationWeeks} <span className="text-xs text-slate-500 font-normal">sem</span>
                </span>
              </div>
            </div>
          </div>

          {selectedRoutine.recommendations && (
            <div className="mt-6 pt-6 border-t border-slate-800/60 flex items-start gap-3 text-xs text-slate-300 bg-cyan-950/20 -mx-6 -mb-6 p-4 sm:p-6 sm:rounded-b-3xl">
              <Info className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-cyan-300 font-semibold uppercase tracking-wider block mb-0.5">
                  Recomendaciones del Entrenador:
                </strong>
                <p className="text-slate-300/90 leading-relaxed">{selectedRoutine.recommendations}</p>
              </div>
            </div>
          )}
        </div>

        {/* NIVEL 2: PESTAÑAS DE SESIONES */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-2">
              <Layers className="w-4 h-4 text-cyan-400" /> Sesiones de la Semana
            </h2>
            <span className="text-xs text-slate-500 font-mono">{selectedRoutine.sessions.length} Días programados</span>
          </div>

          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-none">
            {selectedRoutine.sessions.map((session) => {
              const isActive = session.id === activeSessionId;
              return (
                <button
                  key={session.id}
                  onClick={() => setActiveSessionId(session.id)}
                  className={`flex-1 min-w-[240px] text-left p-4 rounded-2xl border transition-all relative ${
                    isActive
                      ? "bg-slate-900 border-cyan-500/60 shadow-lg shadow-cyan-500/10"
                      : "bg-slate-900/40 border-slate-800/80 hover:bg-slate-900/80 hover:border-slate-700"
                  }`}
                >
                  {isActive && (
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-1 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-b-full"></div>
                  )}
                  <div className="flex items-center justify-between mb-1">
                    <span
                      className={`text-xs font-bold font-mono px-2 py-0.5 rounded-md ${
                        isActive ? "bg-cyan-500/20 text-cyan-300" : "bg-slate-800 text-slate-400"
                      }`}
                    >
                      DÍA {session.dayOrder}
                    </span>
                    <span className="text-xs text-slate-400 flex items-center gap-1">
                      <Clock className="w-3 h-3 text-slate-500" /> ~{session.estimatedDurationHours} hrs
                    </span>
                  </div>
                  <h3 className={`text-base font-bold truncate ${isActive ? "text-slate-100" : "text-slate-400"}`}>
                    {session.name}
                  </h3>
                  {session.description && (
                    <p className="text-xs text-slate-500 line-clamp-1 mt-1">{session.description}</p>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* NIVEL 3: EJERCICIOS Y BLOQUES INTERCALADOS */}
        {activeSession && (
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
              <h3 className="text-lg font-bold text-slate-200 flex items-center gap-2">
                <Dumbbell className="w-5 h-5 text-purple-400" />
                {activeSession.name}
              </h3>
              <span className="text-xs font-mono text-slate-400 bg-slate-900 border border-slate-800 px-3 py-1 rounded-full">
                {activeSession.sessionExercises.length} Ejercicios programados
              </span>
            </div>

            {Object.keys(groupedExercises).map((orderIdxStr) => {
              const orderIdx = parseInt(orderIdxStr);
              const items = groupedExercises[orderIdx];
              const isSuperset = items.length > 1;

              return (
                <div
                  key={orderIdx}
                  className={`rounded-3xl border transition-all ${
                    isSuperset
                      ? "bg-gradient-to-b from-purple-950/20 to-slate-900/60 border-purple-500/30 p-5 sm:p-6 shadow-xl"
                      : "bg-slate-900/40 border-slate-800/80 p-5 sm:p-6"
                  }`}
                >
                  {isSuperset && (
                    <div className="flex items-center justify-between mb-5 pb-3 border-b border-purple-500/20">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-lg bg-purple-500/20 border border-purple-500/40 flex items-center justify-center text-purple-300">
                          <Zap className="w-4 h-4" />
                        </div>
                        <div>
                          <span className="text-xs font-bold font-mono text-purple-400 uppercase tracking-wider">
                            BLOQUE INTERCALADO / SUPERSERIE #{orderIdx}
                          </span>
                          <p className="text-xs text-slate-400">Ejecutar estos ejercicios alternadamente en cada serie</p>
                        </div>
                      </div>
                      <span className="text-xs font-mono bg-purple-500/20 text-purple-300 px-2.5 py-1 rounded-full border border-purple-500/30 font-semibold">
                        {items.length} Ejercicios alternados
                      </span>
                    </div>
                  )}

                  <div className="space-y-4">
                    {items.map((se) => (
                      <div
                        key={se.id}
                        className={`rounded-2xl border p-4 sm:p-5 transition-all ${
                          isSuperset
                            ? "bg-slate-950/80 border-purple-500/20 hover:border-purple-500/40"
                            : "bg-slate-900/80 border-slate-800 hover:border-slate-700"
                        }`}
                      >
                        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                          <div className="space-y-2 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="px-2.5 py-0.5 rounded-md bg-slate-800 text-slate-300 font-mono text-xs border border-slate-700 font-medium">
                                {se.exercise.category}
                              </span>
                              {se.equipment && (
                                <span className="px-2.5 py-0.5 rounded-md bg-cyan-950/40 text-cyan-300 font-mono text-xs border border-cyan-800/50">
                                  ⚙️ {se.equipment}
                                </span>
                              )}
                            </div>

                            <h4 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                              {se.exercise.name}
                            </h4>

                            {se.exercise.primaryMuscles && (
                              <div className="flex flex-wrap gap-1.5 text-xs">
                                <span className="text-slate-500">Músculos:</span>
                                {se.exercise.primaryMuscles.map((m, idx) => (
                                  <span key={idx} className="bg-slate-800/80 text-slate-300 px-2 py-0.5 rounded-md text-[11px]">
                                    {m}
                                  </span>
                                ))}
                              </div>
                            )}

                            {se.alternativeExercise && (
                              <div className="inline-flex items-center gap-2 text-xs bg-slate-950 border border-slate-800 text-amber-300 px-3 py-1.5 rounded-xl">
                                <Repeat className="w-3.5 h-3.5 text-amber-400" />
                                <span>
                                  <strong className="text-amber-200">Alternativa:</strong> {se.alternativeExercise.name}
                                </span>
                              </div>
                            )}
                          </div>

                          <div className="grid grid-cols-3 gap-2 lg:gap-3 bg-slate-950 p-3 rounded-2xl border border-slate-800/80 shrink-0">
                            <div className="text-center p-2 rounded-xl bg-slate-900/50">
                              <span className="text-[10px] font-mono text-slate-500 uppercase block">Series</span>
                              <span className="text-lg font-black text-slate-100">{se.sets}</span>
                            </div>

                            <div className="text-center p-2 rounded-xl bg-slate-900/50">
                              <span className="text-[10px] font-mono text-slate-500 uppercase block">Reps</span>
                              <span className="text-lg font-black text-cyan-400">{se.reps}</span>
                            </div>

                            <div className="text-center p-2 rounded-xl bg-slate-900/50">
                              <span className="text-[10px] font-mono text-slate-500 uppercase block">Descanso</span>
                              <span className="text-lg font-black text-slate-300">{se.restSeconds}s</span>
                            </div>
                          </div>
                        </div>

                        {/* Texto plano: Peso y Patrón justo arriba de las notas */}
                        <div className="mt-3 pt-3 border-t border-slate-800/60 flex flex-wrap items-center gap-4 text-xs text-slate-300">
                          <div className="flex items-center gap-2 font-medium">
                            <span className="text-slate-400">Peso:</span>
                            <button
                              onClick={() => setPickerExercise(se)}
                              className="px-2.5 py-0.5 rounded-lg border border-purple-500/40 bg-purple-500/10 text-purple-300 font-bold hover:bg-purple-500/20 hover:border-purple-400 hover:text-purple-200 transition-all shadow-sm"
                              title="Haz clic para editar tu peso"
                            >
                              <span>{se.userWeightKg ? `${se.userWeightKg} Kg` : "0 Kg"}</span>
                            </button>
                          </div>

                          <span className="text-slate-700">|</span>

                          <div className="flex items-center gap-1.5 font-medium">
                            <Clock className="w-3.5 h-3.5 text-amber-400" />
                            <span className="text-slate-400">Patrón:</span>
                            <span className="font-mono text-amber-300 font-bold">{se.tempoPattern || "Normal"}</span>
                          </div>
                        </div>

                        {se.notes && (
                          <div className="mt-2 pt-2 border-t border-slate-800/40 text-xs text-slate-400 flex items-start gap-2">
                            <Info className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                            <span>
                              <strong className="text-slate-300">Nota:</strong> {se.notes}
                            </span>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Modal de Romana Interactiva */}
      {pickerExercise && (
        <WeightScalePicker
          initialWeight={parseFloat(pickerExercise.userWeightKg || "0")}
          exerciseName={pickerExercise.exercise.name}
          onSave={(newW) => handleWeightSave(pickerExercise.id, newW)}
          onClose={() => setPickerExercise(null)}
        />
      )}
    </div>
  );
}
