/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { EXERCISES } from '../data';
import { Exercise } from '../types';
import { ChevronRight, ArrowLeft, Search, Dumbbell, ShieldAlert, Award } from 'lucide-react';

interface ExerciseSelectionProps {
  onSelect: (exercise: Exercise) => void;
  onBack: () => void;
}

export default function ExerciseSelection({ onSelect, onBack }: ExerciseSelectionProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState<'All' | 'Lower' | 'Upper'>('All');

  // Filter helper
  const filteredExercises = EXERCISES.filter((ex) => {
    const matchesSearch = ex.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          ex.targetedMuscles.some((m) => m.toLowerCase().includes(searchTerm.toLowerCase()));
    
    if (activeCategory === 'All') return matchesSearch;
    if (activeCategory === 'Lower') return matchesSearch && ex.category.includes('Lower');
    if (activeCategory === 'Upper') return matchesSearch && ex.category.includes('Upper');
    return matchesSearch;
  });

  const getDifficultyColor = (diff: Exercise['difficulty']) => {
    switch (diff) {
      case 'Beginner':
        return 'bg-emerald-950/50 border-emerald-500/30 text-emerald-400';
      case 'Intermediate':
        return 'bg-cyan-950/50 border-cyan-500/30 text-cyan-400';
      case 'Advanced':
        return 'bg-red-950/50 border-red-500/30 text-red-400';
      default:
        return 'bg-zinc-850 border-zinc-700 text-slate-300';
    }
  };

  return (
    <div id="exercise-selection-view" className="flex-1 bg-[#0A0A0A] p-5 flex flex-col gap-4 h-full tech-grid">
      {/* Header bar */}
      <div className="flex items-center gap-3 mt-2 z-10">
        <button 
          onClick={onBack}
          className="w-8 h-8 rounded-lg bg-[#111111] border border-zinc-800 flex items-center justify-center text-slate-400 active:text-white"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <h2 className="text-sm font-black uppercase text-white tracking-tight">Select Exercise</h2>
          <p className="text-[9px] text-[#CCFF00] font-mono leading-tight">ACTIVE CALIBRATED TRIPOD ANGLE</p>
        </div>
      </div>

      {/* Modern Search bar */}
      <div className="relative z-10">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
        <input 
          type="text" 
          placeholder="Search exercise..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full h-10 bg-[#111111] border border-zinc-800 rounded-lg pl-9 pr-4 text-xs font-mono text-slate-200 placeholder:text-zinc-600 focus:outline-none focus:border-lime-400 transition-colors"
        />
      </div>

      {/* Interactive Category filter pills */}
      <div className="flex items-center gap-2 z-10">
        {(['All', 'Lower', 'Upper'] as const).map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`flex-1 py-1.5 rounded-lg text-[10.5px] font-black uppercase font-mono tracking-wider border transition-all ${
              activeCategory === cat 
                ? 'bg-[#CCFF00] border-lime-400 text-black shadow-md' 
                : 'bg-[#111111] border-zinc-800 text-slate-400 hover:text-white'
            }`}
          >
            {cat} {cat !== 'All' ? 'Body' : ''}
          </button>
        ))}
      </div>

      {/* Exercises List items */}
      <div className="flex-1 overflow-y-auto space-y-3 pr-0.5 scrollbar-none z-10">
        {filteredExercises.length > 0 ? (
          filteredExercises.map((ex) => (
            <div 
              key={ex.id}
              onClick={() => onSelect(ex)}
              className="bg-[#111111] border border-zinc-805 hover:border-lime-500/40 rounded-lg p-4 flex flex-col gap-3 cursor-pointer hover:bg-zinc-900 transition-all group"
            >
              {/* Exercise Meta Title */}
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-xs font-black uppercase text-slate-100 group-hover:text-lime-400 transition-colors">
                    {ex.name}
                  </h3>
                  <span className="text-[9px] text-zinc-500 uppercase tracking-widest font-mono">
                    {ex.category}
                  </span>
                </div>
                
                <span className={`text-[9px] border px-2 py-0.5 rounded font-mono ${getDifficultyColor(ex.difficulty)}`}>
                  {ex.difficulty}
                </span>
              </div>

              {/* Short subtext */}
              <p className="text-[10.5px] text-zinc-400 leading-normal">
                {ex.description}
              </p>

              {/* Targeted muscles tags */}
              <div className="flex flex-wrap gap-1.5 mt-1">
                {ex.targetedMuscles.map((muscle) => (
                  <span 
                    key={muscle}
                    className="text-[9px] font-bold font-mono uppercase bg-black border border-zinc-805 text-zinc-400 rounded px-2 py-0.5"
                  >
                    {muscle}
                  </span>
                ))}
              </div>

              {/* Direct Action Indicator */}
              <div className="border-t border-zinc-805 pt-2 flex items-center justify-between text-[11px] text-lime-400 font-black group-hover:text-lime-400 font-mono uppercase tracking-wider">
                <span className="flex items-center gap-1.5">
                  <Dumbbell className="w-3.5 h-3.5" />
                  <span>Start Biometrics</span>
                </span>
                <ChevronRight className="w-4 h-4 translate-x-0 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))
        ) : (
          <div className="h-40 flex flex-col items-center justify-center text-center gap-2 border border-dashed border-zinc-850 rounded-lg">
            <Search className="w-6 h-6 text-zinc-650" />
            <p className="text-xs text-zinc-500">No exercise match found.</p>
          </div>
        )}
      </div>

      {/* Tripod Coaching Prompt Alert */}
      <div className="bg-[#111111] border border-zinc-805 rounded-lg p-3 flex items-center gap-3 z-10">
        <div className="w-8 h-8 rounded bg-zinc-800 border border-zinc-700 flex items-center justify-center shrink-0">
          <Award className="w-4 h-4 text-lime-400" />
        </div>
        <p className="text-[10px] text-zinc-400 leading-tight">
          <strong>Tip:</strong> Position your phone vertically on a <strong>1.2m tripod</strong>, 3 meters away for high-integrity tracking.
        </p>
      </div>
    </div>
  );
}
