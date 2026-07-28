"use client";

import { useEffect, useState } from "react";
import { Exercise } from "@/types/workout";
import Link from "next/link";
import {
  Dumbbell,
  Search,
  Flame,
  ShieldAlert,
  RefreshCw,
  Layers,
  ArrowLeft,
  Filter,
  CheckCircle2
} from "lucide-react";

export default function ExercisesPage() {
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");

  const fetchExercises = async () => {
    setLoading(true);
    setError(null);
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";
      const res = await fetch(`${apiUrl}/exercises`);
      if (!res.ok) throw new Error(`Error HTTP: ${res.status}`);
      const json = await res.json();
      if (json.success) {
        setExercises(json.data);
      } else {
        setExercises([]);
      }
    } catch (err: any) {
      setError(err.message || "Error al conectar con la API de Backend");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExercises();
  }, []);

  const categories = Array.from(new Set(exercises.map((e) => e.category)));

  const filteredExercises = exercises.filter((ex) => {
    const matchesSearch =
      ex.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ex.primaryMuscles.some((m) => m.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === "ALL" || ex.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-center items-center p-6">
        <div className="relative w-16 h-16 mb-4">
          <div className="absolute inset-0 rounded-full border-4 border-cyan-500/20 animate-ping"></div>
          <div className="absolute inset-0 rounded-full border-4 border-t-cyan-400 border-r-transparent border-b-purple-500 border-l-transparent animate-spin"></div>
        </div>
        <p className="text-cyan-400 font-mono text-sm tracking-widest animate-pulse">CARGANDO BASE DE DATOS DE EJERCICIOS...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-center items-center p-6">
        <div className="bg-red-500/10 border border-red-500/30 rounded-2xl p-8 max-w-md text-center backdrop-blur-xl">
          <ShieldAlert className="w-12 h-12 text-red-400 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-slate-100 mb-2">Error de conexión</h2>
          <p className="text-sm text-slate-400 mb-6">{error}</p>
          <button
            onClick={fetchExercises}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold transition-all shadow-lg shadow-cyan-500/20"
          >
            <RefreshCw className="w-4 h-4" /> Reintentar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-cyan-500 selection:text-slate-950 pb-20">
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/3 -right-40 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-8">
        {/* Navegación y Encabezado */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-4 border-b border-slate-800/80">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="p-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-slate-200 transition-all"
              title="Volver al inicio"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <span className="text-xs font-mono text-cyan-400 tracking-wider uppercase font-semibold">
                BASE DE DATOS DE EJERCICIOS
              </span>
              <h1 className="text-xl font-bold text-slate-100">Catálogo General de Ejercicios</h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/routines"
              className="px-4 py-2 rounded-xl bg-slate-900 border border-purple-500/40 hover:border-purple-400 text-purple-300 font-semibold text-xs transition-all flex items-center gap-2"
            >
              <Layers className="w-4 h-4 text-purple-400" /> Ver Vista de Rutina
            </Link>
          </div>
        </div>

        {/* Barra de Búsqueda y Filtros */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-500 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Buscar por nombre o músculo principal..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-2xl pl-11 pr-4 py-3 text-sm text-slate-200 focus:outline-none focus:border-cyan-400 placeholder:text-slate-600 transition-all"
            />
          </div>

          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-slate-500 shrink-0" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-slate-900 border border-slate-800 text-slate-200 text-sm rounded-2xl px-4 py-3 focus:outline-none focus:border-cyan-400 font-mono"
            >
              <option value="ALL">Todas las Categorías</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Tabla de Ejercicios */}
        <div className="bg-slate-900/60 border border-slate-800 rounded-3xl overflow-hidden backdrop-blur-xl shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-300">
              <thead className="bg-slate-950/80 text-xs uppercase font-mono text-slate-400 border-b border-slate-800">
                <tr>
                  <th className="px-6 py-4">Ejercicio</th>
                  <th className="px-6 py-4">Categoría</th>
                  <th className="px-6 py-4">Músculos Principales</th>
                  <th className="px-6 py-4">Equipamiento</th>
                  <th className="px-6 py-4">Dificultad</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {filteredExercises.map((ex) => (
                  <tr key={ex.id} className="hover:bg-slate-900/80 transition-colors">
                    <td className="px-6 py-4 font-bold text-slate-100">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0">
                          <Dumbbell className="w-4 h-4" />
                        </div>
                        <div>
                          <span>{ex.name}</span>
                          {ex.description && (
                            <p className="text-xs font-normal text-slate-400 line-clamp-1">{ex.description}</p>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 font-mono text-xs border border-slate-700 font-medium">
                        {ex.category}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-wrap gap-1">
                        {ex.primaryMuscles.map((m, idx) => (
                          <span key={idx} className="bg-cyan-950/60 text-cyan-300 border border-cyan-800/40 px-2 py-0.5 rounded-md text-xs font-mono">
                            {m}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-wrap gap-1">
                        {Array.isArray(ex.equipment) ? (
                          ex.equipment.map((eq, idx) => (
                            <span key={idx} className="bg-purple-950/60 text-purple-300 border border-purple-800/40 px-2 py-0.5 rounded-md text-xs font-mono">
                              {eq}
                            </span>
                          ))
                        ) : (
                          <span className="bg-purple-950/60 text-purple-300 border border-purple-800/40 px-2 py-0.5 rounded-md text-xs font-mono">
                            {ex.equipment}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 font-mono text-xs font-semibold">
                      <span className="text-emerald-400 flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" /> {ex.difficulty || "Normal"}
                      </span>
                    </td>
                  </tr>
                ))}
                {filteredExercises.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center text-slate-500 font-mono">
                      No se encontraron ejercicios con los filtros seleccionados.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
