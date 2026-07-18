/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { Shield, Sparkles, Activity } from 'lucide-react';

interface SplashScreenProps {
  onComplete: () => void;
}

export default function SplashScreen({ onComplete }: SplashScreenProps) {
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState('Initializing Biometrics Engine...');

  useEffect(() => {
    const statuses = [
      'Initializing Biometrics Engine...',
      'Calibrating AR Overlays...',
      'Aligning 17-Point Skeleton...',
      'Ready to Lift Safely!'
    ];

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 500); // Trigger transition
          return 100;
        }
        
        // Update status text dynamically based on progress
        const index = Math.min(Math.floor((prev / 100) * statuses.length), statuses.length - 1);
        setStatusText(statuses[index]);
        return prev + 5;
      });
    }, 100);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div id="splash-screen-container" className="flex-1 flex flex-col items-center justify-between p-8 bg-[#0A0A0A] text-slate-100 relative overflow-hidden h-full tech-grid-dense">
      {/* Background Neon Glow Vectors */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-48 h-48 bg-lime-400/5 rounded-full blur-[60px]" />
      
      {/* Spacer */}
      <div className="h-4" />
 
      {/* Main Logo Content */}
      <div className="flex flex-col items-center text-center z-10 w-full">
        <div className="relative mb-6">
          {/* Animated Scanning Box effect around Logo icon */}
          <div className="absolute -inset-4 rounded-xl border-2 border-lime-400/35 animate-pulse" />
          <div className="absolute -inset-1 rounded-xl bg-lime-400/5" />
          
          <div className="w-20 h-20 bg-black rounded-lg border-2 border-[#1A1A1A] flex items-center justify-center relative overflow-hidden">
            <Activity className="w-12 h-12 text-lime-400 animate-pulse" />
            <div className="absolute inset-y-0 w-full bg-gradient-to-b from-transparent via-lime-400/20 to-transparent h-1/2 animate-[bounce_2s_infinite]" />
          </div>
        </div>
 
        {/* Brand Name with requested italic high contrast design styles */}
        <h1 className="text-4xl font-black tracking-tighter uppercase italic text-white flex items-center justify-center gap-1 leading-none mb-1">
          MeFit <span className="text-lime-400">AI</span>
        </h1>
        
        {/* Tagline */}
        <p className="text-[10px] text-lime-400 tracking-widest uppercase font-mono font-bold leading-tight">
          Train Smarter. Move Safer.
        </p>
 
        {/* Tech Accents with design theme look */}
        <div className="mt-5 flex items-center gap-2 bg-[#111111] px-4 py-2 rounded-full border border-zinc-800">
          <div className="w-1.5 h-1.5 bg-lime-400 rounded-full animate-pulse"></div>
          <span className="text-[9px] font-mono font-extrabold tracking-widest text-white uppercase">AI POSE ESTIMATION: ONLINE</span>
        </div>
      </div>
 
      {/* Progress Indicator Info */}
      <div className="w-full max-w-xs flex flex-col items-center gap-3 z-10 pb-8">
        <div className="w-full h-1.5 bg-zinc-900 rounded-full overflow-hidden border border-zinc-800">
          <div 
            className="h-full bg-lime-400 rounded-full transition-all duration-100"
            style={{ width: `${progress}%` }}
          />
        </div>
        
        <div className="flex flex-col items-center gap-1">
          <span className="text-xs font-mono font-bold text-lime-400">{progress}%</span>
          <span className="text-[10px] text-zinc-400 font-mono text-center tracking-tight min-h-[16px] uppercase font-bold">
            {statusText}
          </span>
        </div>
 
        <span className="text-[9px] text-zinc-650 font-mono uppercase tracking-[0.2em] mt-4">
          MeFit Systems // Biometric AI Engine v2.4.0
        </span>
      </div>
    </div>
  );
}
