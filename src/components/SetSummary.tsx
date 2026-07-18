/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  ArrowLeft, 
  Calendar, 
  ChevronRight, 
  ShieldAlert, 
  Dumbbell, 
  Award, 
  Flame,
  TrendingUp,
  RefreshCw,
  Clock
} from 'lucide-react';

interface SetSummaryProps {
  exerciseName: string;
  reps: number;
  goodReps: number;
  formScore: number;
  metrics: {
    totalReps: number;
    goodReps: number;
    formScore: number;
    rangeOfMotion: number;
    barPathStability: number;
    injuryRisk: 'Low' | 'Moderate' | 'High';
    mainIssue: string;
    recommendedCorrection: string;
  };
  onBackToDashboard: () => void;
  onRetry: () => void;
}

export default function SetSummary({ 
  exerciseName, 
  reps, 
  goodReps, 
  formScore, 
  metrics, 
  onBackToDashboard,
  onRetry
}: SetSummaryProps) {
  
  // Custom interactive SVG line chart coordinates for rep-by-rep score
  // Representing 8 standard reps. We'll map scores to Y coordinates.
  // X: rep 1=20, rep 2=40, rep 3=60, rep 4=80, rep 5=100, rep 6=120, rep 7=140, rep 8=160 (Width 180)
  // Y: Score 100=10, Score 50=50, Score 0=90 (Height 100)
  const repScores = formScore > 90 
    ? [94, 96, 95, 94, 95, 96, 95, 97] // Perfect lift
    : metrics.injuryRisk === 'High'
      ? [93, 91, 88, 62, 85, 87, 58, 89] // Spine curves (reps 4 & 7 severe dips)
      : [94, 92, 75, 91, 71, 93, 92, 94]; // Knee collapses (reps 3 & 5 caving dips)

  // Generate SVG path for line
  const pointsString = repScores.map((score, idx) => {
    const x = 20 + idx * 20;
    // Map score 50..100 to y coordinate 15..75
    const percent = (score - 50) / 50; // 0..1
    const y = 80 - (percent * 65);
    return `${x},${y}`;
  }).join(' ');

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'Low': return 'text-lime-400 bg-lime-950/40 border-lime-500/20';
      case 'Moderate': return 'text-amber-400 bg-amber-950/40 border-amber-500/20';
      case 'High': return 'text-red-400 bg-red-950/40 border-red-500/20';
      default: return 'text-slate-400 bg-slate-900 border-zinc-805';
    }
  };

  return (
    <div id="set-summary-view" className="flex-1 bg-[#0A0A0A] p-5 flex flex-col gap-4 h-full tech-grid">
      {/* Header screen */}
      <div className="flex items-center gap-3 mt-2">
        <div>
          <span className="text-[9px] uppercase font-mono tracking-widest text-[#CCFF00] font-black block mb-0.5">
            // BIOMETRIC METRICS PARALYSIS
          </span>
          <h2 className="text-sm font-black uppercase text-white tracking-tight">{exerciseName} Summary</h2>
        </div>
      </div>

      {/* Giant Score Summary Ring */}
      <div className="bg-[#111111] border border-zinc-800 rounded-lg p-4 flex items-center justify-between shadow-lg relative overflow-hidden">
        <div>
          <span className="text-[9px] uppercase font-mono tracking-wider text-zinc-500 font-bold">Aggregate Form Score</span>
          <div className="flex items-baseline gap-1 mt-1">
            <span className="text-3xl font-black text-white">{metrics.formScore}</span>
            <span className="text-xs text-zinc-500 font-mono">/100</span>
          </div>
          <span className={`text-[9px] border px-2 py-0.5 rounded font-mono font-bold mt-2.5 inline-block ${getRiskColor(metrics.injuryRisk)}`}>
            RISK PARADIGM: {metrics.injuryRisk}
          </span>
        </div>

        {/* Dynamic Micro Achievement Circle */}
        <div className="w-16 h-16 rounded-lg border-2 border-dashed border-lime-400/35 flex flex-col items-center justify-center relative">
          <Award className="w-6 h-6 text-[#CCFF00] animate-pulse" />
          <span className="text-[7.5px] font-mono text-zinc-500 mt-1 uppercase font-bold">Symmetry</span>
          <span className="text-[9.5px] font-black text-white font-mono leading-none">94%</span>
        </div>
      </div>

      {/* Specs metrics quadrant (Reps, ROM, Stability) */}
      <div className="grid grid-cols-2 gap-3">
        {/* Metric 1: Reps ratio */}
        <div className="bg-[#111111] border border-zinc-805 px-3.5 py-3 rounded-lg">
          <span className="text-[9px] text-[#CCFF00] uppercase font-mono font-bold">Valid Rep Ratio</span>
          <div className="flex items-baseline gap-1 mt-1.5 leading-none">
            <span className="text-xl font-bold font-mono text-white">{metrics.goodReps}</span>
            <span className="text-xs font-mono text-zinc-650">/ {metrics.totalReps}</span>
          </div>
          {/* Progress bar inside */}
          <div className="w-full h-1 bg-black rounded-full overflow-hidden mt-3">
            <div 
              className="h-full bg-[#CCFF00] rounded-full"
              style={{ width: `${(metrics.goodReps / metrics.totalReps) * 100}%` }}
            />
          </div>
        </div>

        {/* Metric 2: ROM */}
        <div className="bg-[#111111] border border-zinc-805 px-3.5 py-3 rounded-lg">
          <span className="text-[9px] text-zinc-500 uppercase font-mono font-bold">Range of Motion</span>
          <div className="flex items-baseline gap-1 mt-1.5 leading-none">
            <span className="text-xl font-bold font-mono text-slate-100">{metrics.rangeOfMotion}%</span>
          </div>
          <div className="w-full h-1 bg-black rounded-full overflow-hidden mt-3">
            <div 
              className="h-full bg-lime-400 rounded-full"
              style={{ width: `${metrics.rangeOfMotion}%` }}
            />
          </div>
        </div>

        {/* Metric 3: Stability */}
        <div className="bg-[#111111] border border-zinc-805 px-3.5 py-3 rounded-lg">
          <span className="text-[9px] text-zinc-500 uppercase font-mono font-bold">Bar Path Stability</span>
          <div className="flex items-baseline gap-1 mt-1.5 leading-none">
            <span className="text-xl font-bold font-mono text-slate-100">{metrics.barPathStability}%</span>
          </div>
          <div className="w-full h-1 bg-black rounded-full overflow-hidden mt-3">
            <div 
              className="h-full bg-cyan-400 rounded-full"
              style={{ width: `${metrics.barPathStability}%` }}
            />
          </div>
        </div>

        {/* Metric 4: Pace */}
        <div className="bg-[#111111] border border-zinc-805 px-3.5 py-3 rounded-lg flex flex-col justify-between">
          <div>
            <span className="text-[9px] text-[#CCFF00] uppercase font-mono font-bold block">Temporal Pace</span>
            <span className="text-[11px] font-mono font-black text-slate-200 mt-1 block">3.2S CONCENTRIC</span>
          </div>
          <span className="text-[8.5px] text-[#CCFF00] font-mono uppercase tracking-tight font-black leading-none mt-1">OPTIMAL SYNC</span>
        </div>
      </div>

      {/* Form Score Line Chart (SVG custom rendering) */}
      <div className="bg-[#111111] border border-zinc-805 rounded-lg p-3.5">
        <span className="text-[9px] uppercase font-mono tracking-widest text-[#CCFF00] font-bold block mb-1">
          // REP-BY-REP COMPLIANCE SCALES
        </span>
        
        {/* Draw graph */}
        <div className="relative h-24 w-full flex items-center justify-center mt-2 bg-black border border-zinc-805 rounded-lg overflow-hidden">
          <svg className="w-full h-full text-zinc-800" viewBox="0 0 170 85">
            {/* Grid references lines */}
            <line x1="10" y1="15" x2="160" y2="15" stroke="#1c1c1c" strokeWidth="0.5" />
            <line x1="10" y1="47.5" x2="160" y2="47.5" stroke="#1c1c1c" strokeWidth="0.5" />
            <line x1="10" y1="80" x2="160" y2="80" stroke="#333333" strokeWidth="1" />

            {/* Threshold guide line (Yellow boundary for poor form) */}
            <line x1="10" y1="50" x2="160" y2="50" stroke="#ea580c" strokeWidth="1" strokeDasharray="3 3" className="opacity-40" />

            {/* Area gradient under line */}
            <path 
              d={`M 20 80 L ${pointsString} L 160 80 Z`} 
              fill="url(#score-grad)" 
              className="opacity-15"
            />

            {/* The actual drawn line */}
            <polyline 
              fill="none" 
              stroke="#CCFF00" 
              strokeWidth="2" 
              points={pointsString} 
            />

            {/* Glowing circle points on graph */}
            {repScores.map((score, index) => {
              const x = 20 + index * 20;
              const percent = (score - 50) / 50;
              const y = 80 - (percent * 65);
              const isBadPoint = score < 80;
              return (
                <circle 
                  key={index}
                  cx={x} 
                  cy={y} 
                  r="2.5" 
                  fill={isBadPoint ? '#ef4444' : '#CCFF00'} 
                  stroke={isBadPoint ? '#7f1d1d' : '#22c55e'}
                  strokeWidth="1"
                />
              );
            })}

            {/* Sub-label indices */}
            {repScores.map((score, index) => (
              <text key={index} x={20 + index * 20} y="84" fill="#64748b" fontSize="5.5" textAnchor="middle" fontFamily="monospace">
                R{index + 1}
              </text>
            ))}

            {/* Gradients declaration inside SVG */}
            <defs>
              <linearGradient id="score-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#CCFF00" stopOpacity="0.3" />
                <stop offset="100%" stopColor="transparent" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>

      {/* Biomechanical critical flaw summary card */}
      <div className="bg-red-950/15 border border-red-500/30 rounded-lg p-3.5">
        <div className="flex items-center gap-2 text-red-400 font-mono font-bold uppercase tracking-wider text-[10px]">
          <ShieldAlert className="w-4.5 h-4.5 shrink-0 text-red-500" />
          <span>Biomechanical Discrepancies</span>
        </div>
        <p className="text-[10.5px] text-red-300 mt-2 leading-relaxed">
          {metrics.mainIssue}
        </p>
        <div className="border-t border-red-900/40 mt-3 pt-2.5">
          <span className="text-[9px] font-mono text-[#CCFF00] uppercase tracking-wider block font-bold">Correction Procedure</span>
          <p className="text-[10.5px] text-slate-200 font-bold mt-1">
            {metrics.recommendedCorrection}
          </p>
        </div>
      </div>

      {/* Standard Summary Action row buttons */}
      <div className="grid grid-cols-2 gap-3 pb-6 mt-2">
        <button 
          onClick={onRetry}
          className="h-11 rounded-lg bg-[#111111] hover:bg-zinc-900 border border-zinc-800 text-slate-350 font-black font-mono uppercase tracking-wider text-[10.5px] flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <RefreshCw className="w-4 h-4 text-lime-400" />
          <span>Retry Set</span>
        </button>

        <button 
          onClick={onBackToDashboard}
          className="h-11 rounded-lg bg-[#CCFF00] hover:bg-lime-400 text-black font-black uppercase text-[10.5px] tracking-wider flex items-center justify-center gap-1 cursor-pointer"
        >
          <span>Dashboard</span>
          <ChevronRight className="w-4 h-4 text-black" />
        </button>
      </div>
    </div>
  );
}
