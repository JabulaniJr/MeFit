/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ArrowLeft, Eye, VolumeX, Smartphone, AlertTriangle, Accessibility, Sparkles, Check } from 'lucide-react';

interface AccessibilityScreenProps {
  onBack: () => void;
  isVisualCoachingOn: boolean;
  onToggleVisualCoaching: (val: boolean) => void;
}

export default function AccessibilityScreen({ 
  onBack, 
  isVisualCoachingOn, 
  onToggleVisualCoaching 
}: AccessibilityScreenProps) {
  const [isHapticOn, setIsHapticOn] = useState(true);
  const [isHighContrastOn, setIsHighContrastOn] = useState(false);
  const [isRumbling, setIsRumbling] = useState(false);

  // Trigger a visual rumble shake on the mock phone for the presentation!
  const triggerDemoRumble = () => {
    setIsRumbling(true);
    
    // Simulate haptic buzz by shaking the parent container wrapper if available,
    // we can temporarily add a custom shake class to the body or the frame container.
    const frame = document.getElementById('splash-screen-container') || 
                  document.getElementById('mefit-dashboard-view') || 
                  document.getElementById('accessibility-view-container');
    
    if (frame) {
      frame.classList.add('animate-[bounce_0.2s_infinite]');
      setTimeout(() => {
        frame.classList.remove('animate-[bounce_0.2s_infinite]');
      }, 500);
    }

    setTimeout(() => {
      setIsRumbling(false);
    }, 600);
  };

  return (
    <div id="accessibility-view-container" className="flex-1 bg-[#0A0A0A] p-5 flex flex-col gap-4 h-full relative tech-grid">
      
      {/* Header bar */}
      <div className="flex items-center gap-3 mt-2">
        <button 
          onClick={onBack}
          className="w-8 h-8 rounded-lg bg-[#111111] border border-zinc-805 flex items-center justify-center text-slate-400 active:text-white"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <h2 className="text-sm font-black uppercase text-white tracking-tight">Inclusivity Mode</h2>
          <p className="text-[9px] text-[#CCFF00] font-mono leading-none font-bold uppercase">// DESIGNED FOR HEARING-IMPAIRED ATHLETES</p>
        </div>
      </div>

      {/* Overview Pitch Banner explaining the USP */}
      <div className="bg-[#111111] border border-zinc-805 rounded-lg p-4 flex flex-col gap-2 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-24 h-24 bg-[#CCFF00]/5 rounded-full blur-2xl pointer-events-none" />
        
        <div className="flex items-center gap-2">
          <Accessibility className="w-5 h-5 text-[#CCFF00]" />
          <h3 className="text-xs font-black uppercase text-[#CCFF00] font-mono">// Equitable Coaching Design</h3>
        </div>
        
        <p className="text-[10.5px] text-zinc-300 leading-normal mt-0.5 font-sans normal-case">
          Traditional fitness apps rely exclusively on voice guidance. MeFit’s <strong>Visual-First Mode</strong> eliminates sound dependency entirely: deploying flashing border flashes, screen rumbling, and color-coded HUD annotations.
        </p>
      </div>

      {/* Main Settings Toggles stack */}
      <div className="space-y-4 flex-1">
        
        {/* Toggle 1: Visual Coaching Mode */}
        <div className="bg-[#111111] border border-zinc-808 rounded-lg p-4 flex items-center justify-between">
          <div className="flex items-start gap-3 max-w-[70%]">
            <VolumeX className="w-5 h-5 text-[#CCFF00] shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-black uppercase text-white font-mono">Visual-First Coaching HUD</h4>
              <p className="text-[10px] text-slate-450 mt-0.5">Overrides sound alerts with large high-visibility flashing safety messages.</p>
            </div>
          </div>
          
          {/* Custom iOS Toggle Swticher */}
          <button 
            type="button"
            onClick={() => onToggleVisualCoaching(!isVisualCoachingOn)}
            className={`w-11 h-6 rounded px-0.5 transition-colors cursor-pointer ${
              isVisualCoachingOn ? 'bg-[#CCFF00]' : 'bg-zinc-800'
            }`}
          >
            <div className={`w-5 h-5 rounded-sm bg-slate-950 shadow-md transform transition-transform ${
              isVisualCoachingOn ? 'translate-x-[20px]' : 'translate-x-[2px]'
            }`} />
          </button>
        </div>

        {/* Toggle 2: Haptic Vibration */}
        <div className="bg-[#111111] border border-zinc-808 rounded-lg p-4 flex items-center justify-between">
          <div className="flex items-start gap-3 max-w-[70%] text-left">
            <Smartphone className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-black uppercase text-white font-mono">Tactile Metronome Rumble</h4>
              <p className="text-[10px] text-slate-450 mt-0.5">Vibrates the phone on squat descent milestones and lockouts.</p>
            </div>
          </div>
          
          <button 
            type="button"
            onClick={() => setIsHapticOn(!isHapticOn)}
            className={`w-11 h-6 rounded px-0.5 transition-colors cursor-pointer ${
              isHapticOn ? 'bg-[#CCFF00]' : 'bg-zinc-800'
            }`}
          >
            <div className={`w-5 h-5 rounded-sm bg-slate-950 shadow-md transform transition-transform ${
              isHapticOn ? 'translate-x-[20px]' : 'translate-x-[2px]'
            }`} />
          </button>
        </div>

        {/* Toggle 3: Contrast overlays */}
        <div className="bg-[#111111] border border-zinc-808 rounded-lg p-4 flex items-center justify-between">
          <div className="flex items-start gap-3 max-w-[70%]">
            <Eye className="w-5 h-5 text-[#CCFF00] shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-black uppercase text-white font-mono">Contrast Bone Lines</h4>
              <p className="text-[10px] text-slate-450 mt-0.5">Thicker high-impact overlay bars for bright outdoor environments.</p>
            </div>
          </div>
          
          <button 
            type="button"
            onClick={() => setIsHighContrastOn(!isHighContrastOn)}
            className={`w-11 h-6 rounded px-0.5 transition-colors cursor-pointer ${
              isHighContrastOn ? 'bg-[#CCFF00]' : 'bg-zinc-800'
            }`}
          >
            <div className={`w-5 h-5 rounded-sm bg-slate-950 shadow-md transform transition-transform ${
              isHighContrastOn ? 'translate-x-[20px]' : 'translate-x-[2px]'
            }`} />
          </button>
        </div>

        {/* Demo trigger mechanism (The Haptic rumble simulator) */}
        <div className="bg-[#111111] border border-dashed border-zinc-805 rounded-lg p-4 flex flex-col items-center text-center">
          <Smartphone className={`w-6 h-6 text-[#CCFF00] mb-1.5 ${isRumbling ? 'animate-[bounce_0.2s_infinite]' : ''}`} />
          <h5 className="text-xs font-black uppercase text-white font-mono">// Inspect Haptic Cue Cues</h5>
          <p className="text-[9.5px] text-slate-400 mt-0.5 mb-3 leading-normal max-w-[240px]">
            Click below to simulate how the smartphone body pulses to suggest reps start and lockout alignments silently.
          </p>

          <button 
            onClick={triggerDemoRumble}
            className={`h-9 px-4 rounded-lg text-xs font-black font-mono tracking-wide uppercase transition-all flex items-center gap-1.5 cursor-pointer ${
              isRumbling 
                ? 'bg-[#CCFF00] scale-95 text-slate-950 shadow-inner' 
                : 'bg-black text-[#CCFF00] border border-[#CCFF00]/30 hover:border-[#CCFF00]/50'
            }`}
          >
            <span>{isRumbling ? 'BUZZ BUZZ (RUMBLING...)' : 'Simulate Vibration buzz'}</span>
          </button>
        </div>
      </div>

      {/* Footer disclaimer */}
      <p className="text-[9px] text-zinc-500 text-center font-mono py-2">
        Co-developed with the Association of Deaf Athletes.
      </p>
    </div>
  );
}
