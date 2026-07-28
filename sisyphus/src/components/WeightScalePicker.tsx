"use client";

import React, { useState, useRef, useEffect } from "react";
import { Scale, Check, X, Plus, Minus, Dumbbell, Edit3 } from "lucide-react";

interface WeightScalePickerProps {
  initialWeight: number;
  exerciseName: string;
  onSave: (newWeight: number) => void;
  onClose: () => void;
}

export default function WeightScalePicker({
  initialWeight,
  exerciseName,
  onSave,
  onClose,
}: WeightScalePickerProps) {
  const [weight, setWeight] = useState<number>(initialWeight || 0);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const startXRef = useRef<number>(0);
  const startWeightRef = useRef<number>(0);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    startXRef.current = e.clientX;
    startWeightRef.current = weight;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const deltaX = startXRef.current - e.clientX;
    // Calibración exacta: 96px recorridos = 1 Kg (24px por cada 0.25 Kg)
    const deltaKg = deltaX / 96;
    let rawWeight = startWeightRef.current + deltaKg;
    let newWeight = Math.max(0, Math.min(300, Math.round(rawWeight * 4) / 4));
    setWeight(newWeight);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    const handleGlobalMouseUp = () => setIsDragging(false);
    window.addEventListener("mouseup", handleGlobalMouseUp);
    return () => window.removeEventListener("mouseup", handleGlobalMouseUp);
  }, []);

  const calculatePlates = (totalKg: number) => {
    const weightPerSide = Math.max(0, (totalKg - 20) / 2);
    const plates = [];
    let rem = weightPerSide;

    const availablePlates = [
      { kg: 25, color: "bg-red-600 border-red-400 text-white" },
      { kg: 20, color: "bg-[#2563eb] border-blue-400 text-white" },
      { kg: 15, color: "bg-[#eab308] border-yellow-300 text-slate-950" },
      { kg: 10, color: "bg-[#16a34a] border-green-400 text-white" },
      { kg: 5, color: "bg-slate-200 border-white text-slate-950" },
      { kg: 2.5, color: "bg-purple-600 border-purple-300 text-white" },
      { kg: 1.25, color: "bg-cyan-600 border-cyan-300 text-white" },
    ];

    for (const p of availablePlates) {
      while (rem >= p.kg) {
        plates.push(p);
        rem -= p.kg;
      }
    }
    return plates;
  };

  const sidePlates = calculatePlates(weight);

  // Escala Optimizada Calibrada (+12.75 Kg)
  const stepWidthPx = 24; // 24px por cada paso de 0.25 Kg (96px = 1 Kg)
  const calibrationOffset = 12.75; // Offset de calibración solicitado
  const calibratedWeight = weight + calibrationOffset;

  const startKg = Math.max(0, Math.floor(calibratedWeight - 15));
  const endKg = Math.min(300, startKg + 30);

  const ticks = [];
  for (let i = startKg; i <= endKg; i += 0.25) {
    ticks.push(Number(i.toFixed(2)));
  }

  // Desplazamiento horizontal exacto relativo a startKg y peso calibrado
  const offsetPx = (calibratedWeight - startKg) * 96 + stepWidthPx / 2;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl shadow-purple-500/10 overflow-hidden">
        <div className="absolute -top-20 -left-20 w-48 h-48 bg-purple-500/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-20 -right-20 w-48 h-48 bg-cyan-500/20 rounded-full blur-3xl pointer-events-none"></div>

        {/* Encabezado */}
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-500/20 border border-purple-500/40 flex items-center justify-center text-purple-300">
              <Scale className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-mono text-purple-400 uppercase tracking-wider font-semibold">
                ROMANA INTERACTIVA
              </span>
              <h3 className="text-base font-bold text-slate-100 truncate max-w-[220px]">
                {exerciseName}
              </h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Display del Peso Actual */}
        <div className="text-center mb-6">
          <span className="text-xs font-mono text-slate-400 uppercase tracking-widest block mb-1">
            PESO SELECCIONADO
          </span>
          <div className="flex items-baseline justify-center gap-2">
            <span className="text-5xl sm:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-300 via-cyan-200 to-purple-400 tracking-tight font-mono">
              {weight}
            </span>
            <span className="text-xl font-bold text-cyan-400">Kg</span>
          </div>
        </div>

        {/* Carga Gráfica de Discos */}
        <div className="mb-6 p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-center min-h-[90px] overflow-x-auto">
          {weight >= 20 ? (
            <div className="flex items-center justify-center gap-0.5 relative py-2">
              <div className="flex items-center gap-0.5 flex-row-reverse">
                {sidePlates.map((p, idx) => (
                  <div
                    key={`left-${idx}`}
                    className={`${p.color} rounded-sm flex items-center justify-center font-mono font-bold text-[9px] shadow-md`}
                    style={{
                      width: `${Math.max(10, p.kg * 1.2)}px`,
                      height: `${Math.min(65, 30 + p.kg * 1.5)}px`,
                    }}
                    title={`${p.kg} Kg`}
                  ></div>
                ))}
              </div>

              <div className="w-16 sm:w-24 h-3 bg-gradient-to-r from-slate-400 via-slate-200 to-slate-400 rounded-sm relative flex items-center justify-center border border-slate-300 shadow-inner">
                <span className="text-[9px] font-bold text-slate-900 font-mono">BARRA 20Kg</span>
              </div>

              <div className="flex items-center gap-0.5">
                {sidePlates.map((p, idx) => (
                  <div
                    key={`right-${idx}`}
                    className={`${p.color} rounded-sm flex items-center justify-center font-mono font-bold text-[9px] shadow-md`}
                    style={{
                      width: `${Math.max(10, p.kg * 1.2)}px`,
                      height: `${Math.min(65, 30 + p.kg * 1.5)}px`,
                    }}
                    title={`${p.kg} Kg`}
                  ></div>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-2 text-slate-500 text-xs font-mono">
              <Dumbbell className="w-4 h-4 text-purple-400" /> Carga ligera / Mancuernas o Máquina
            </div>
          )}
        </div>

        {/* INPUT DE INGRESO DIRECTO DE PESO */}
        <div className="flex items-center justify-center gap-2 mb-4 bg-slate-950 p-3 rounded-2xl border border-slate-800">
          <Edit3 className="w-4 h-4 text-purple-400" />
          <input
            type="number"
            step="0.25"
            min="0"
            max="300"
            value={weight}
            onChange={(e) => {
              const val = parseFloat(e.target.value);
              setWeight(isNaN(val) ? 0 : Math.max(0, Math.min(300, val)));
            }}
            className="w-28 px-3 py-1 bg-slate-900 border border-purple-500/40 rounded-xl text-center text-sm font-bold text-cyan-300 font-mono focus:outline-none focus:border-cyan-400 shadow-inner"
          />
          <span className="text-xs font-bold text-cyan-400">Kg</span>
        </div>

        {/* ROMANA INTERACTIVA - OVERFLOW VISIBLE DE PRUEBA */}
        <div className="mb-6">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span className="flex items-center gap-1 font-mono text-cyan-400 font-medium">
              Desliza para ajustar
            </span>
            <span className="font-mono text-cyan-400 font-bold">Paso 0.25 Kg</span>
          </div>

          <div
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            className={`relative h-36 bg-slate-950 rounded-2xl border ${isDragging
              ? "border-cyan-400 cursor-grabbing shadow-lg shadow-cyan-500/20"
              : "border-slate-800 cursor-grab hover:border-slate-700"
              } overflow-hidden select-none flex items-start`}
          >
            {/* Guía Horizontal de Referencia en la Mitad */}
            <div className="absolute top-16 left-0 right-0 h-1 bg-slate-800 pointer-events-none"></div>

            {/* Aguja Indicadora Central Fija */}
            <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-1.5 bg-gradient-to-b from-cyan-400 via-purple-400 to-cyan-400 z-20 pointer-events-none">
              <div className="w-5 h-5 bg-cyan-400 rotate-45 -ml-1.75 mt-2 rounded-sm shadow-2xl shadow-cyan-400 border-2 border-white"></div>
            </div>

            {/* Escala Mecánica Optimizada en Rango GPU (2,880px) */}
            <div
              className={`flex items-start h-full pt-12 shrink-0 ${isDragging ? "" : "transition-transform duration-75 ease-out"
                }`}
              style={{
                transform: `translateX(calc(50% - ${offsetPx}px))`,
                width: "max-content",
              }}
            >
              {ticks.map((t) => {
                const isMajor = t % 5 === 0;
                const isInteger = Math.abs(t - Math.round(t)) < 0.01;
                const isHalf = Math.abs((t % 1) - 0.5) < 0.01;
                const isSelected = Math.abs(t - calibratedWeight) < 0.1;

                return (
                  <div
                    key={t}
                    className="flex flex-col items-center justify-start shrink-0"
                    style={{ width: `${stepWidthPx}px`, minWidth: `${stepWidthPx}px` }}
                  >
                    <div
                      className={`rounded-full transition-all ${isSelected
                        ? "bg-cyan-400 w-2.5 h-16 shadow-2xl shadow-cyan-400 z-10 border-2 border-white"
                        : isMajor
                          ? "bg-white w-2 h-14 shadow-md"
                          : isInteger
                            ? "bg-slate-200 w-1.5 h-11"
                            : isHalf
                              ? "bg-cyan-300 w-1 h-9"
                              : "bg-purple-300 w-1 h-7"
                        }`}
                    ></div>
                    <span
                      className={`text-[11px] font-mono font-bold mt-2 flex items-center justify-center ${isSelected
                        ? "text-cyan-300 font-black text-xs"
                        : isInteger
                          ? "text-slate-100"
                          : isHalf
                            ? "text-cyan-300 text-[10px]"
                            : "opacity-0"
                        }`}
                    >
                      {isInteger ? t : isHalf ? `${t}` : ""}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>



        {/* Acciones Finales */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-xs transition-colors"
          >
            Cancelar
          </button>
          <button
            onClick={() => {
              onSave(weight);
              onClose();
            }}
            className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-400 hover:to-cyan-400 text-slate-950 font-bold text-xs shadow-lg shadow-purple-500/25 transition-all flex items-center gap-2"
          >
            <Check className="w-4 h-4" /> Guardar Peso
          </button>
        </div>
      </div>
    </div>
  );
}
