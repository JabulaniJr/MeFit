/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import React from 'react';
import { ANALYTICS_TRENDS, IMBALANCE_METRICS } from '../data';
import { ArrowLeft, Landmark, Zap, ShieldAlert, Award, ChevronRight, BarChart2 } from 'lucide-react';

interface PerformanceAnalyticsProps {
  onBack: () => void;
}

export default function PerformanceAnalytics({ onBack }: PerformanceAnalyticsProps) {
  
  // Custom multi-line SVG chart for Squat & Deadlift form trends across Mon-Sun.
  // Trends length = 7. Let's map X points at 15..155 (Width 170). Mon=15, Sun=155 (+23 per day)
  // Scores 70..100 map to Y 80..15.
  const getCoordinates = (scores: number[]) => {
    return scores.map((score, idx) => {
      const x = 15 + idx * 24;
      const rawY = 80 - ((score - 70) / 30) * 65;
      return `${x},${rawY}`;
    }).join(' ');
  };

  const squatCoords = getCoordinates(ANALYTICS_TRENDS.map((t) => t.squatScore));
  const deadliftCoords = getCoordinates(ANALYTICS_TRENDS.map((t) => t.deadliftScore));

  return (
    <div id="performance-analytics-view" className="flex-1 bg-[#0A0A0A] p-5 flex flex-col gap-4 h-full tech-grid">
      {/* Header bar */}
      <div className="flex items-center gap-3 mt-2">
        <button 
          onClick={onBack}
          className="w-8 h-8 rounded-lg bg-[#111111] border border-zinc-805 flex items-center justify-center text-slate-400 active:text-white"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <h2 className="text-sm font-black uppercase text-white tracking-tight">Biometric Analytics</h2>
          <p className="text-[9px] text-[#CCFF00] font-mono leading-none">WEEK-OVER-WEEK BIOMETRICS RECRUITMENT LOG</p>
        </div>
      </div>

      {/* Highlights Bento Row (Most Improved & Weakness Alert) */}
      <div className="grid grid-cols-2 gap-3.5">
        
        <div className="bg-[#111111] border border-zinc-805 rounded-lg p-3">
          <div className="flex items-center gap-1 text-[#CCFF00] font-mono text-[9px] uppercase tracking-wider font-bold">
            <Award className="w-3.5 h-3.5 text-[#CCFF00]" />
            <span>Most Improved</span>
          </div>
          <h4 className="text-[11.5px] font-black uppercase text-slate-100 mt-1.5 leading-tight font-mono">Conv. Deadlift</h4>
          <span className="text-[10px] text-[#CCFF00] font-mono font-black block mt-1">// +14.2% Bar Speed</span>
        </div>

        <div className="bg-[#111111] border border-red-500/25 rounded-lg p-3">
          <div className="flex items-center gap-1 text-red-400 font-mono text-[9px] uppercase tracking-wider font-bold">
            <ShieldAlert className="w-3.5 h-3.5 text-red-500 animate-pulse" />
            <span>Weakness Alert</span>
          </div>
          <h4 className="text-[11.5px] font-black uppercase text-slate-100 mt-1.5 leading-tight font-mono">Squat Stance</h4>
          <span className="text-[10px] text-red-400 font-bold font-mono block mt-1">// KNEE COLLAPSE ERROR</span>
        </div>

      </div>

      {/* Graph Card: Weekly Form Trend */}
      <div className="bg-[#111111] border border-zinc-805 rounded-lg p-4 shadow-md">
        <div className="flex items-center justify-between mb-3">
          <span className="text-[9px] uppercase font-mono tracking-widest text-zinc-500 font-bold">
            Weekly Form Trend Overview
          </span>
          {/* Legend */}
          <div className="flex items-center gap-3 text-[9px] font-mono font-bold">
            <span className="flex items-center gap-1 text-[#CCFF00]">
              <span className="w-2 h-2 rounded bg-[#CCFF00] inline-block" />
              <span>SQUAT</span>
            </span>
            <span className="flex items-center gap-1 text-cyan-400">
              <span className="w-2 h-2 rounded bg-cyan-400 inline-block" />
              <span>DEADLIFT</span>
            </span>
          </div>
        </div>

        {/* Drawn Double-Line SVG Plot */}
        <div className="h-28 w-full flex items-center justify-center mt-2.5 bg-black border border-zinc-805 rounded-lg overflow-hidden relative">
          <svg className="w-full h-full text-zinc-850" viewBox="0 0 170 90">
            {/* Grid references */}
            <line x1="10" y1="20" x2="160" y2="20" stroke="#1c1c1c" strokeWidth="0.5" />
            <line x1="10" y1="50" x2="160" y2="50" stroke="#1c1c1c" strokeWidth="0.5" />
            <line x1="10" y1="80" x2="160" y2="80" stroke="#333333" strokeWidth="1" />

            {/* Squat Line */}
            <polyline 
              fill="none" 
              stroke="#CCFF00" 
              strokeWidth="1.8" 
              points={squatCoords} 
              strokeLinecap="round"
            />
            {/* Squat point marks */}
            {ANALYTICS_TRENDS.map((t, idx) => (
              <circle key={`s-${idx}`} cx={15 + idx * 24} cy={80 - ((t.squatScore - 70) / 30) * 65} r="1.8" fill="#CCFF00" />
            ))}

            {/* Deadlift Line */}
            <polyline 
              fill="none" 
              stroke="#22d3ee" 
              strokeWidth="1.8" 
              points={deadliftCoords} 
              strokeLinecap="round"
            />
            {/* Deadlift point marks */}
            {ANALYTICS_TRENDS.map((t, idx) => (
              <circle key={`d-${idx}`} cx={15 + idx * 24} cy={80 - ((t.deadliftScore - 70) / 30) * 65} r="1.8" fill="#22d3ee" />
            ))}

            {/* Daily text labels indicators */}
            {ANALYTICS_TRENDS.map((t, idx) => (
              <text key={`l-${idx}`} x={15 + idx * 24} y="88" fill="#64748b" fontSize="5.5" textAnchor="middle" fontFamily="monospace" fontWeight="bold">
                {t.day}
              </text>
            ))}
          </svg>
        </div>
      </div>

      {/* Imbalance Checker (Lateral Left/Right force differences) */}
      <div className="bg-[#111111] border border-zinc-805 rounded-lg p-4 flex-1 overflow-y-auto space-y-3.5 scrollbar-none">
        
        <div className="flex items-center justify-between border-b border-zinc-808 pb-2">
          <span className="text-[9px] uppercase font-mono tracking-widest text-zinc-500 font-bold">
            LATERAL SYMMETRY ANALYSIS
          </span>
          <span className="text-[9px] font-mono text-cyan-400 font-extrabold bg-[#111111] border border-cyan-800/40 px-2 py-0.5 rounded">
            BIOMEDICAL CALIBRATORS
          </span>
        </div>

        <p className="text-[10px] text-zinc-400 font-sans leading-normal">
          Peak force output comparisons modeled from interactive high-velocity skeletal rotation points.
        </p>

        {/* Force bars stack */}
        <div className="space-y-3 pt-1">
          {IMBALANCE_METRICS.map((metric) => {
            const imbalancePct = Math.abs(metric.leftSide - metric.rightSide);
            const isCritical = imbalancePct > 5;

            return (
              <div key={metric.muscleGroup} className="space-y-1">
                {/* Labels row */}
                <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-tight">
                  <span className="font-extrabold text-slate-200">{metric.muscleGroup}</span>
                  <span className={`text-[9px] font-mono font-black ${isCritical ? 'text-amber-400' : 'text-zinc-500'}`}>
                    {isCritical ? `⚠️ ${imbalancePct}% DELTA` : 'SYMMETRIC'}
                  </span>
                </div>

                {/* Split Center Bar */}
                <div className="h-3 flex items-center justify-between relative bg-black rounded-lg overflow-hidden border border-zinc-850/50">
                  
                  {/* Left Side (0 to 50% slider going right to left) */}
                  <div className="w-1/2 flex justify-end pr-0.5 border-r border-[#1e293b]/50">
                    <div 
                      className="h-2 bg-gradient-to-l from-[#CCFF00] to-[#1e40af] rounded-l"
                      style={{ width: `${(metric.leftSide / 50) * 100}%` }}
                    />
                  </div>

                  {/* Right Side (50 to 100% slider going left to right) */}
                  <div className="w-1/2 flex justify-start pl-0.5">
                    <div 
                      className={`h-2 rounded-r bg-gradient-to-r ${
                        isCritical 
                          ? 'from-amber-400 to-orange-500 shadow-[0_0_8px_rgba(245,158,11,0.2)]' 
                          : 'from-[#CCFF00] to-[#1e40af]'
                      }`}
                      style={{ width: `${(metric.rightSide / 50) * 100}%` }}
                    />
                  </div>

                  {/* Absolute % indicators overlay */}
                  <span className="absolute left-1.5 text-[8px] text-zinc-400 font-mono font-bold">
                    L: {metric.leftSide}%
                  </span>
                  <span className="absolute right-1.5 text-[8px] text-zinc-400 font-mono font-bold">
                    R: {metric.rightSide}%
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
