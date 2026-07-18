/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  ArrowRight, 
  Flame, 
  Activity, 
  ShieldAlert, 
  TrendingUp, 
  Camera, 
  FileText, 
  User, 
  Eye, 
  Award,
  Sparkles,
  Globe
} from 'lucide-react';

interface HomeDashboardProps {
  onNavigate: (screen: any) => void;
  injuryRiskLevel?: 'Low' | 'Moderate' | 'High';
  recentMovementScore?: number;
}

export default function HomeDashboard({ 
  onNavigate, 
  injuryRiskLevel = 'Low',
  recentMovementScore = 86
}: HomeDashboardProps) {
  
  // Format current date
  const formattedDate = new Date().toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric'
  });

  return (
    <div id="mefit-dashboard-view" className="flex-1 bg-[#0A0A0A] p-5 flex flex-col gap-5 h-full overflow-y-auto scrollbar-none">
      {/* Header Profile Section */}
      <div className="flex items-center justify-between mt-2 z-10 animate-fade-in">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-zinc-800 border border-zinc-700 p-0.5 flex items-center justify-center">
            <div className="w-full h-full rounded bg-[#111111] flex items-center justify-center">
              <User className="w-5 h-5 text-lime-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-1.5 leading-none">
              <h2 className="text-sm font-black uppercase text-white tracking-tight">Alex Mercer</h2>
              <span className="text-[8px] bg-lime-400 text-black font-mono font-bold px-1 py-0.5 rounded uppercase">PRO</span>
            </div>
            <p className="text-[10px] text-zinc-500 font-mono tracking-wide mt-0.5">{formattedDate}</p>
          </div>
        </div>

        {/* Streak counter badge */}
        <div className="flex items-center gap-1 bg-[#111111] border border-zinc-800 rounded-lg px-2.5 py-1 text-xs font-mono font-bold">
          <Flame className="w-4 h-4 text-orange-500 fill-orange-500 animate-pulse" />
          <span className="text-white text-xs">5</span>
          <span className="text-[9px] text-zinc-500 uppercase tracking-tight">STREAK</span>
        </div>
      </div>

      {/* Main Readiness Score Giant Card */}
      <div className="bg-[#111111] border border-zinc-800 rounded-xl p-4 flex items-center gap-5 relative overflow-hidden">
        {/* Subtle grid accent inside card */}
        <div className="absolute inset-0 tech-grid opacity-10 pointer-events-none" />
        
        {/* Readiness Radial Ring representation */}
        <div className="relative w-16 h-16 shrink-0 flex items-center justify-center z-10">
          <svg className="w-full h-full transform -rotate-90">
            {/* outer dark track */}
            <circle cx="32" cy="32" r="26" stroke="#222" strokeWidth="5" fill="transparent" />
            {/* inner lime progress */}
            <circle 
              cx="32" 
              cy="32" 
              r="26" 
              stroke="#CCFF00" 
              strokeWidth="5" 
              fill="transparent" 
              strokeDasharray={2 * Math.PI * 26}
              strokeDashoffset={2 * Math.PI * 26 * (1 - 0.94)}
              strokeLinecap="square"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-base font-black font-mono text-white leading-none">94</span>
            <span className="text-[7.5px] uppercase text-lime-400 font-mono font-bold tracking-widest mt-0.5">READY</span>
          </div>
        </div>

        {/* Info detail */}
        <div className="flex-1 z-10">
          <div className="flex items-center gap-1.5">
            <span className="text-[9px] uppercase font-mono tracking-widest text-lime-400 font-bold">// USER READINESS</span>
            <Sparkles className="w-3 h-3 text-lime-400" />
          </div>
          <h3 className="text-sm font-extrabold text-white leading-tight uppercase tracking-tight mt-0.5">Optimal Muscle State</h3>
          <p className="text-[10.5px] text-zinc-400 leading-relaxed mt-1">
            Central Nervous System recovery is high. Peak day for <span className="font-bold text-slate-200">Barbell Squat</span> form checking.
          </p>
        </div>
      </div>

      {/* Grid: Movement Efficiency & Injury Risk Indices (Bento Cards) */}
      <div className="grid grid-cols-2 gap-3.5">
        
        {/* Card 1: Form Score */}
        <div className="bg-[#111111] border border-zinc-800 rounded-xl p-4 flex flex-col justify-between relative overflow-hidden transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-[9px] uppercase font-mono tracking-wider font-bold text-zinc-500">Form Score</span>
            <Activity className="w-4 h-4 text-lime-400" />
          </div>
          <div className="mt-4">
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-bold font-mono text-white">{recentMovementScore}</span>
              <span className="text-[10px] text-lime-400 font-mono">/100</span>
            </div>
            {/* Visual Mini Line Bar */}
            <div className="w-full bg-[#222121] h-1.5 mt-2 rounded-full overflow-hidden">
              <div 
                className="h-full bg-lime-400" 
                style={{ width: `${recentMovementScore}%` }}
              />
            </div>
            <p className="text-[8px] text-zinc-500 mt-1.5 font-mono uppercase font-bold tracking-wider">TOP 8% AMATEUR</p>
          </div>
        </div>

        {/* Card 2: Injury Risk Level */}
        <div className={`border rounded-xl p-4 flex flex-col justify-between relative overflow-hidden transition-colors ${
          injuryRiskLevel === 'Low' 
            ? 'bg-[#111111] border-zinc-800' 
            : 'bg-red-950/20 border-red-900/40'
        }`}>
          <div className="flex items-center justify-between">
            <span className="text-[9px] uppercase font-mono tracking-wider font-bold text-zinc-500">Injury Index</span>
            <ShieldAlert className={`w-4 h-4 ${injuryRiskLevel === 'Low' ? 'text-lime-400' : 'text-red-400 animate-pulse'}`} />
          </div>
          <div className="mt-4">
            <div className="flex items-baseline gap-1">
              <span className={`text-2xl font-bold uppercase font-mono ${injuryRiskLevel === 'Low' ? 'text-lime-400' : 'text-red-400'}`}>
                {injuryRiskLevel}
              </span>
            </div>
            
            <p className={`text-[9.5px] mt-2 leading-tight ${injuryRiskLevel === 'Low' ? 'text-zinc-400' : 'text-red-200'}`}>
              {injuryRiskLevel === 'Low' 
                ? 'Safe biomechanics. Spinal column aligned.' 
                : 'Spinal shear warnings triggers.'}
            </p>
          </div>
        </div>
      </div>

      {/* Main Core Actions Launcher */}
      <div className="flex flex-col gap-3">
        {/* Prominent CTA Button: Start AR Camera check */}
        <button 
          onClick={() => onNavigate('EXERCISE_SELECT')}
          className="w-full h-12 rounded-lg bg-lime-400 hover:bg-lime-500 text-black font-black text-xs tracking-wider uppercase flex items-center justify-center gap-2.5 shadow-[0_4px_12px_rgba(204,255,0,0.15)] active:scale-95 transition-transform cursor-pointer"
        >
          <Camera className="w-4.5 h-4.5 text-black" />
          <span>Start Live AR Form Check</span>
          <ArrowRight className="w-4 h-4 text-black" />
        </button>

        {/* Secondary Dashboard Action Card */}
        <div 
          onClick={() => onNavigate('ANALYTICS')}
          className="bg-[#111111] border border-zinc-805 rounded-lg p-3.5 flex items-center justify-between cursor-pointer hover:bg-zinc-900 hover:border-zinc-800 transition-all"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-zinc-800 flex items-center justify-center border border-zinc-700">
              <TrendingUp className="w-4 h-4 text-lime-400" />
            </div>
            <div>
              <h4 className="text-xs font-black uppercase text-white tracking-tight">Interactive Performance Analytics</h4>
              <p className="text-[9.5px] text-zinc-500 font-mono">Track muscle imbalance & joint angles</p>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-zinc-500" />
        </div>
      </div>

      {/* Row shortcuts: Accessibility, Subscription, B2B */}
      <div className="mt-2 space-y-2.5 pb-4">
        <h4 className="text-[9px] font-mono font-bold text-zinc-500 uppercase tracking-widest">// PROTOTYPE MODULE SHORTCUTS</h4>
        
        <div className="grid grid-cols-2 gap-2 text-[11px]">
          <button 
            onClick={() => onNavigate('ACCESSIBILITY')}
            className="h-10 rounded-lg bg-[#111111] hover:bg-zinc-900 border border-zinc-805 hover:border-zinc-800 text-left px-3 flex items-center gap-2 text-slate-300 transition-all cursor-pointer"
          >
            <Eye className="w-4 h-4 text-lime-400" />
            <span className="font-bold text-xs uppercase tracking-tight text-slate-300 leading-tight">Visual Coaching</span>
          </button>

          <button 
            onClick={() => onNavigate('PREMIUM')}
            className="h-10 rounded-lg bg-[#111111] hover:bg-zinc-900 border border-zinc-805 hover:border-zinc-800 text-left px-3 flex items-center gap-2 text-slate-300 transition-all cursor-pointer"
          >
            <Award className="w-4 h-4 text-lime-400" />
            <span className="font-bold text-xs uppercase tracking-tight text-slate-300 leading-tight">Premium Tier</span>
          </button>
        </div>

        <button 
          onClick={() => onNavigate('B2B_EXPANSION')}
          className="w-full h-10 rounded-lg bg-[#111111] hover:bg-zinc-900 border border-zinc-805 hover:border-zinc-800 px-3 flex items-center justify-between text-slate-300 transition-all cursor-pointer"
        >
          <div className="flex items-center gap-2">
            <Globe className="w-4 h-4 text-lime-400" />
            <span className="font-bold text-xs uppercase tracking-tight text-slate-300">B2B Expansion Licensing</span>
          </div>
          <ArrowRight className="w-4 h-4 text-zinc-500" />
        </button>
      </div>
    </div>
  );
}
