/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ONBOARDING_ITEMS, OnboardingItem } from '../data';
import { ChevronRight, ShieldCheck, ArrowRight, Activity, Zap, ShieldAlert } from 'lucide-react';

interface OnboardingScreenProps {
  onComplete: () => void;
}

export default function OnboardingScreen({ onComplete }: OnboardingScreenProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleNext = () => {
    if (activeIndex < ONBOARDING_ITEMS.length - 1) {
      setActiveIndex((prev) => prev + 1);
    } else {
      onComplete();
    }
  };

  const currentItem = ONBOARDING_ITEMS[activeIndex];

  // Visual Renderer for the Tech illustrations
  const renderVisual = (type: OnboardingItem['visualType']) => {
    switch (type) {
      case 'pose':
        return (
          <div className="relative w-full h-44 bg-zinc-900/50 rounded-2xl border border-zinc-800/80 overflow-hidden flex items-center justify-center p-4">
            {/* Ambient Background Grid */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:14px_14px]" />
            <div className="absolute top-4 left-4 flex items-center gap-1.5 font-mono text-[9px] text-lime-400 bg-lime-950/40 px-2 py-0.5 rounded-full border border-lime-500/20">
              <Activity className="w-3 h-3 animate-pulse" />
              <span>POSE ESTIMATION LIVE</span>
            </div>
            
            {/* Schematic Vector Athlete */}
            <svg className="w-28 h-32 text-slate-500 overflow-visible z-10" viewBox="0 0 100 120">
              {/* Ground line */}
              <line x1="10" y1="110" x2="90" y2="110" stroke="#334155" strokeWidth="2" strokeDasharray="3 3" />
              
              {/* Torso & Head */}
              <circle cx="50" cy="30" r="7" fill="#475569" />
              <line x1="50" y1="37" x2="48" y2="65" stroke="#64748b" strokeWidth="4" />
              
              {/* Arm/shoulder press bar lines */}
              <line x1="30" y1="40" x2="70" y2="40" stroke="#c084fc" strokeWidth="2" />
              <circle cx="30" cy="40" r="3" fill="#a855f7" />
              <circle cx="70" cy="40" r="3" fill="#a855f7" />
              
              {/* AR Connective Bones & Joints */}
              {/* Left Leg: Hip(48,65)->Knee(35,85)->Ankle(40,108) */}
              <line x1="48" y1="65" x2="33" y2="85" stroke="#4ade80" strokeWidth="3" />
              <line x1="33" y1="85" x2="40" y2="108" stroke="#4ade80" strokeWidth="3" />
              {/* Right Leg: Hip(48,65)->Knee(63,85)->Ankle(58,108) */}
              <line x1="48" y1="65" x2="61" y2="85" stroke="#4ade80" strokeWidth="3" />
              <line x1="61" y1="85" x2="56" y2="108" stroke="#4ade80" strokeWidth="3" />

              {/* Glowing Overlay Keys (MediaPipe Nodes) */}
              <circle cx="48" cy="65" r="4" fill="#22c55e" className="animate-ping" />
              <circle cx="48" cy="65" r="3" fill="#4ade80" /> {/* Hip */}
              
              <circle cx="33" cy="85" r="3" fill="#4ade80" /> {/* Left Knee */}
              <circle cx="61" cy="85" r="3" fill="#4ade80" /> {/* Right Knee */}
              
              <circle cx="40" cy="108" r="3" fill="#4ade80" /> {/* Left Ankle */}
              <circle cx="56" cy="108" r="3" fill="#4ade80" /> {/* Right Ankle */}
              
              {/* Shoulder joints */}
              <circle cx="40" cy="42" r="2.5" fill="#22d3ee" />
              <circle cx="57" cy="42" r="2.5" fill="#22d3ee" />

              {/* Live biomechanics arc text info */}
              <text x="12" y="93" fill="#4ade80" fontSize="7" fontFamily="monospace" fontWeight="bold">L: 104°</text>
              <text x="68" y="93" fill="#4ade80" fontSize="7" fontFamily="monospace" fontWeight="bold">R: 102°</text>
            </svg>
            
            {/* Calibration Corner Marks */}
            <div className="absolute top-2 right-2 w-2 h-2 border-t border-r border-slate-700" />
            <div className="absolute bottom-2 left-2 w-2 h-2 border-b border-l border-slate-700" />
            <div className="absolute bottom-2 right-2 w-2 h-2 border-b border-r border-slate-700" />
          </div>
        );
      case 'barpath':
        return (
          <div className="relative w-full h-44 bg-zinc-900/50 rounded-2xl border border-zinc-800/80 overflow-hidden flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:14px_14px]" />
            <div className="absolute top-4 left-4 flex items-center gap-1.5 font-mono text-[9px] text-cyan-400 bg-cyan-950/40 px-2 py-0.5 rounded-full border border-cyan-500/20">
              <Zap className="w-3 h-3 text-cyan-400" />
              <span>BAR PATH LOGGING ACTIVE</span>
            </div>

            {/* Vertical Bar Tracing Wave Graph */}
            <svg className="w-48 h-32 overflow-visible z-10" viewBox="0 0 160 100">
              {/* Target Vertical Line (Perfect Lift) */}
              <line x1="80" y1="15" x2="80" y2="85" stroke="#475569" strokeWidth="1" strokeDasharray="4 2" />
              
              {/* Squiggle of actual bar path */}
              <path 
                d="M 80 85 Q 86 65 78 50 T 80 15" 
                fill="none" 
                stroke="#22d3ee" 
                strokeWidth="2.5" 
                strokeLinecap="round" 
                className="animate-pulse"
              />

              {/* Barbell plates symbol moving on the path */}
              <g transform="translate(78, 48)">
                <line x1="-15" y1="0" x2="15" y2="0" stroke="#f8fafc" strokeWidth="3" />
                {/* Weight weights */}
                <rect x="-20" y="-7" width="5" height="14" rx="1.5" fill="#3b82f6" />
                <rect x="15" y="-7" width="5" height="14" rx="1.5" fill="#3b82f6" />
              </g>

              {/* Bar velocity speed indicators */}
              <text x="105" y="42" fill="#22d3ee" fontSize="7" fontFamily="monospace">Path Dev: 2.1cm</text>
              <text x="105" y="54" fill="#38bdf8" fontSize="7" fontFamily="monospace">Velocity: 0.58m/s</text>
              <text x="105" y="66" fill="#4ade80" fontSize="7" fontFamily="monospace">Symmetry: 96%</text>

              {/* Box anchor */}
              <circle cx="80" cy="85" r="3" fill="#cbd5e1" />
              <circle cx="80" cy="15" r="3" fill="#22d3ee" />
            </svg>
          </div>
        );
      case 'warning':
        return (
          <div className="relative w-full h-44 bg-zinc-900/50 rounded-2xl border border-zinc-800/80 overflow-hidden flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:14px_14px]" />
            <div className="absolute top-4 left-4 flex items-center gap-1.5 font-mono text-[9px] text-red-400 bg-red-950/40 px-2 py-0.5 rounded-full border border-red-500/20">
              <ShieldAlert className="w-3 h-3 text-red-500" />
              <span>SAFETY SYSTEM ONLINE</span>
            </div>

            {/* Critical Rounding lower spine visualization */}
            <svg className="w-28 h-32 overflow-visible z-10" viewBox="0 0 100 120">
              {/* Neutral axis guidelines */}
              <path d="M 50 25 L 50 105" stroke="#334155" strokeWidth="1" strokeDasharray="3 3" />
              
              {/* Back Spine curvature bend */}
              <path 
                d="M 50 25 Q 38 65 52 105" 
                fill="none" 
                stroke="#ef4444" 
                strokeWidth="4.5" 
                strokeLinecap="round" 
                className="animate-pulse"
              />

              {/* Highlighting the risk vertex */}
              <circle cx="43" cy="62" r="10" fill="rgba(239, 68, 68, 0.15)" stroke="#ef4444" strokeWidth="1" strokeDasharray="2 1" />
              <circle cx="43" cy="62" r="3" fill="#ef4444" />

              {/* Warning flags */}
              <text x="5" y="50" fill="#ef4444" fontSize="6.5" fontFamily="sans-serif" fontWeight="bold">LUMBAR ROUNDING</text>
              <text x="5" y="58" fill="#ef4444" fontSize="6.5" fontFamily="sans-serif" fontWeight="bold">ANGLE LIMIT: +18° ERROR</text>

              {/* Head / hips */}
              <circle cx="50" cy="21" r="5" fill="#64748b" />
              <circle cx="52" cy="107" r="5" fill="#64748b" />
            </svg>

            {/* Floating warning alert banner */}
            <div className="absolute bottom-3 left-3 right-3 bg-red-950/80 border border-red-800/80 rounded-lg p-2 flex items-center gap-2 shadow-lg animate-bounce">
              <ShieldAlert className="w-4 h-4 text-red-400 shrink-0" />
              <span className="text-[9px] text-red-100 font-sans leading-tight">
                <strong>WARNING:</strong> Low back shear stress high. Elevate chest and tighten abdominal wall!
              </span>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div id="onboarding-carousel-container" className="flex-1 flex flex-col justify-between p-6 bg-[#0A0A0A] text-slate-100 h-full tech-grid">
      {/* Upper control step indicator & skip */}
      <div className="flex items-center justify-between mt-3 z-10">
        <div className="flex items-center gap-1.5 bg-[#111111] border border-zinc-800 rounded-full px-3 py-1">
          <Activity className="w-3.5 h-3.5 text-lime-400" />
          <span className="text-[9px] uppercase tracking-wider text-slate-400 font-mono font-bold">
            CALIBRATION {activeIndex + 1} OF 3
          </span>
        </div>
        
        <button 
          onClick={onComplete}
          className="text-xs text-slate-400 font-bold hover:text-white uppercase font-mono tracking-wider transition-colors"
        >
          Skip
        </button>
      </div>

      {/* Main Illustration Viewport */}
      <div className="my-6 z-10">
        {renderVisual(currentItem.visualType)}
      </div>

      {/* Meta Content & Copywriting */}
      <div className="flex-1 flex flex-col justify-end pb-4 z-10">
        <span className="text-[10px] font-bold tracking-widest uppercase text-lime-400 font-mono block mb-1">
          // {currentItem.tagline}
        </span>
        <h2 className="text-2xl font-black text-white tracking-tight leading-tight uppercase italic mb-3">
          {currentItem.title}
        </h2>
        <p className="text-xs text-zinc-450 leading-relaxed min-h-[64px]">
          {currentItem.description}
        </p>

        {/* Carousel indicators dots */}
        <div className="flex items-center gap-1.5 mt-6 mb-4">
          {ONBOARDING_ITEMS.map((_, idx) => (
            <div 
              key={idx}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === activeIndex ? 'w-8 bg-lime-400' : 'w-2 bg-zinc-850 border border-zinc-800'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Call To Action buttons */}
      <div className="flex items-center gap-3 pb-4 z-10">
        {activeIndex > 0 && (
          <button 
            onClick={() => setActiveIndex((prev) => prev - 1)}
            className="flex-1 h-11 bg-zinc-900 border border-zinc-800 rounded-lg text-xs font-bold uppercase tracking-wider text-slate-300 hover:text-white transition-colors"
          >
            Back
          </button>
        )}

        <button 
          onClick={handleNext}
          className="flex-3 h-11 bg-lime-400 hover:bg-lime-500 text-black font-black uppercase text-xs tracking-wider rounded-lg flex items-center justify-center gap-1.5 shadow-[0_4px_16px_rgba(204,255,0,0.15)] transition-all cursor-pointer"
        >
          <span>{activeIndex === ONBOARDING_ITEMS.length - 1 ? 'Calibrate Device' : 'Continue'}</span>
          <ArrowRight className="w-4 h-4 text-black" />
        </button>
      </div>
    </div>
  );
}
