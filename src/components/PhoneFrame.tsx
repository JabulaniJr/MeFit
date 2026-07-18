/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Wifi, Battery, ShieldAlert, Zap, Globe } from 'lucide-react';

interface PhoneFrameProps {
  children: React.ReactNode;
  onHomePress?: () => void;
  isAccessibilityOn?: boolean;
}

export default function PhoneFrame({ children, onHomePress, isAccessibilityOn = false }: PhoneFrameProps) {
  const [time, setTime] = useState('09:41');

  useEffect(() => {
    // Standard static formatted time for pitch, but updating seconds if needed
    const updateClock = () => {
      const now = new Date();
      let hours = now.getHours();
      let minutes = now.getMinutes();
      const strHours = hours < 10 ? '0' + hours : hours.toString();
      const strMinutes = minutes < 10 ? '0' + minutes : minutes.toString();
      setTime(`${strHours}:${strMinutes}`);
    };
    updateClock();
    const interval = setInterval(updateClock, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative mx-auto my-4 max-w-[400px] w-full aspect-[9/19] rounded-[48px] bg-black p-3.5 shadow-[0_0_50px_rgba(204,255,0,0.08)] ring-12 ring-[#111111] border-2 border-[#333333] flex flex-col overflow-hidden select-none select-text">
      {/* Dynamic Glow Accents */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-lime-400/5 rounded-full blur-2xl pointer-events-none" />

      {/* Hardware Buttons - Left Volume */}
      <div className="absolute top-28 -left-4 w-1.5 h-12 bg-zinc-700 rounded-r-md border-r border-zinc-800" />
      <div className="absolute top-44 -left-4 w-1.5 h-12 bg-zinc-700 rounded-r-md border-r border-zinc-800" />
      {/* Hardware Buttons - Right Power */}
      <div className="absolute top-36 -right-4 w-1.5 h-16 bg-zinc-700 rounded-l-md border-l border-zinc-800" />

      {/* Screen Wrapper */}
      <div className="relative flex-1 rounded-[38px] bg-[#0A0A0A] flex flex-col overflow-hidden text-white border border-[#333333] shadow-inner tech-grid-dense">
        
        {/* Status Bar */}
        <div className="h-10 px-6 pt-2 flex items-center justify-between text-xs font-semibold z-50 text-slate-200">
          {/* Clock */}
          <span>{time}</span>

          {/* Dynamic Island Notch */}
          <div className="absolute top-2 left-1/2 -translate-x-1/2 w-28 h-6 bg-black rounded-2xl flex items-center justify-center gap-1.5 px-3 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] border border-neutral-900">
            {/* Camera dot */}
            <div className="w-2 h-2 bg-zinc-900 rounded-full border border-zinc-800 shadow-inner" />
            <div className="w-1 h-1 bg-blue-950 rounded-full relative">
              <div className="absolute inset-0 bg-blue-600/30 rounded-full blur-[1px]" />
            </div>
            {/* Glowing Indicator if accessibility or visual assistance modes are simulating */}
            {isAccessibilityOn && (
              <div className="w-1.5 h-1.5 rounded-full bg-lime-400 absolute right-3 animate-pulse" title="Visual coaching active" />
            )}
          </div>

          {/* Status Icons */}
          <div className="flex items-center gap-1.5">
            <Wifi className="w-3.5 h-3.5 text-slate-300" />
            <span className="text-[10px] scale-[0.9] tracking-tighter mr-0.5">5G</span>
            <div className="flex items-center gap-0.5">
              <span className="text-[10px]">98%</span>
              <Battery className="w-4 h-4 text-lime-400 rotate-0" />
            </div>
          </div>
        </div>

        {/* Real App Screen Body */}
        <div className="flex-1 overflow-y-auto flex flex-col overflow-x-hidden relative h-full scrollbar-none">
          {children}
        </div>

        {/* Navigation Home gesture Bar */}
        <div 
          onClick={onHomePress}
          className="h-6 w-full flex items-center justify-center relative cursor-pointer group active:opacity-75 z-50 bg-slate-950/60 backdrop-blur-sm"
        >
          <div className="w-32 h-1 bg-white/30 rounded-full group-hover:bg-white/50 transition-colors" />
        </div>
      </div>
    </div>
  );
}
