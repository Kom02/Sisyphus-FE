"use client";

import Link from "next/link";
import { Dumbbell, Layers, Database, ArrowRight, Flame, Shield, Award } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-cyan-500 selection:text-slate-950 flex flex-col justify-center items-center p-6 relative overflow-hidden">
      {/* Glow Orbs decorativos */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-4xl w-full text-center space-y-8 py-12">
        {/* Badge Header */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono text-cyan-400 font-semibold shadow-xl">
          <Dumbbell className="w-4 h-4 text-cyan-400" /> SISYPHUS GYM OS PLATFORM
        </div>

        {/* Hero Title */}
        <div className="space-y-4">
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-slate-100 via-slate-200 to-slate-400">
            Panel de Control Principal
          </h1>
          <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Selecciona el módulo al que deseas acceder: explora el visor de rutinas de entrenamiento o consulta el catálogo completo de la base de datos de ejercicios.
          </p>
        </div>

        {/* 2 BOTONES PRINCIPALES DE NAVEGACIÓN */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl mx-auto pt-6">
          {/* BOTÓN 1: VISTA DE RUTINAS */}
          <Link
            href="/routines"
            className="group relative p-8 rounded-3xl bg-slate-900/60 border border-slate-800 hover:border-cyan-500/50 transition-all duration-300 backdrop-blur-xl flex flex-col items-start justify-between text-left hover:shadow-2xl hover:shadow-cyan-500/10"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-xl group-hover:bg-cyan-500/10 transition-colors"></div>

            <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mb-6 group-hover:scale-110 transition-transform">
              <Layers className="w-7 h-7" />
            </div>

            <div className="space-y-2 mb-6">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider font-semibold">
                  MÓDULO 1
                </span>
                <span className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-cyan-500/20 text-cyan-300">
                  Niveles 1-3
                </span>
              </div>
              <h2 className="text-2xl font-bold text-slate-100 group-hover:text-cyan-300 transition-colors">
                Vista de Rutinas
              </h2>
              <p className="text-xs text-slate-400 leading-relaxed">
                Accede a las sesiones estructuradas por días, bloques intercalados y la romana interactiva para registrar tus pesos.
              </p>
            </div>

            <div className="w-full pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono font-bold text-cyan-400 group-hover:text-cyan-300">
              <span>Ingresar al Visor</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          {/* BOTÓN 2: VISTA DE LA BASE DE DATOS DE EJERCICIOS */}
          <Link
            href="/exercises"
            className="group relative p-8 rounded-3xl bg-slate-900/60 border border-slate-800 hover:border-purple-500/50 transition-all duration-300 backdrop-blur-xl flex flex-col items-start justify-between text-left hover:shadow-2xl hover:shadow-purple-500/10"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 rounded-full blur-xl group-hover:bg-purple-500/10 transition-colors"></div>

            <div className="w-14 h-14 rounded-2xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400 mb-6 group-hover:scale-110 transition-transform">
              <Database className="w-7 h-7" />
            </div>

            <div className="space-y-2 mb-6">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-purple-400 uppercase tracking-wider font-semibold">
                  MÓDULO 2
                </span>
                <span className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-purple-500/20 text-purple-300">
                  Catálogo DB
                </span>
              </div>
              <h2 className="text-2xl font-bold text-slate-100 group-hover:text-purple-300 transition-colors">
                Base de Datos (DB)
              </h2>
              <p className="text-xs text-slate-400 leading-relaxed">
                Consulta el catálogo completo de ejercicios registrados con filtros por categoría, músculos afectados y equipamiento.
              </p>
            </div>

            <div className="w-full pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono font-bold text-purple-400 group-hover:text-purple-300">
              <span>Ver Base de Datos</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
