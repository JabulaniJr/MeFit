/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ArrowLeft, Check, Sparkles, Star, Award, ShieldCheck } from 'lucide-react';

interface PremiumScreenProps {
  onBack: () => void;
}

export default function PremiumScreen({ onBack }: PremiumScreenProps) {
  const [selectedTier, setSelectedTier] = useState<'MONTHLY' | 'ANNUAL'>('MONTHLY');
  const [upgraded, setUpgraded] = useState(false);

  const handleUpgrade = () => {
    setUpgraded(true);
    setTimeout(() => {
      setUpgraded(false);
    }, 3000);
  };

  return (
    <div id="premium-plans-view" className="flex-1 bg-[#0A0A0A] p-5 flex flex-col gap-4 h-full relative overflow-y-auto scrollbar-none tech-grid">
      {/* Background radial highlight */}
      <div className="absolute top-0 right-0 w-40 h-40 bg-[#CCFF00]/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header bar */}
      <div className="flex items-center gap-3 mt-2">
        <button 
          onClick={onBack}
          className="w-8 h-8 rounded-lg bg-[#111111] border border-zinc-805 flex items-center justify-center text-slate-400 active:text-white"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <h2 className="text-sm font-black uppercase text-white tracking-tight">Upgrade Plans</h2>
          <p className="text-[9px] text-[#CCFF00] font-mono leading-none font-bold uppercase">// CALIBRATING 3D BIOMETRICS LEVEL</p>
        </div>
      </div>

      {/* Sales Pitch Copy */}
      <div className="text-center my-1 z-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-black border border-zinc-808 text-[8px] text-[#CCFF00] font-mono font-bold mb-2">
          <Star className="w-3.5 h-3.5 text-[#CCFF00] animate-pulse" />
          <span>JOIN OVER 12,000 ACTIVE CALIBRATORS</span>
        </div>
        <h3 className="text-sm font-black uppercase text-white tracking-tight leading-tight">Olympic Form Protocol</h3>
        <p className="text-[10.5px] text-zinc-400 max-w-[280px] mx-auto mt-1 leading-normal font-sans">
          Unlock sub-degree skeletal joint tracking, automatic balance checks, and real-time posture adjustments.
        </p>
      </div>

      {/* Pricing Toggle selectors */}
      <div className="flex bg-[#111111] border border-zinc-805 rounded-lg p-1 items-center">
        <button
          onClick={() => setSelectedTier('MONTHLY')}
          className={`flex-1 py-2 text-[10px] font-mono uppercase tracking-wider font-black rounded transition-all cursor-pointer ${
            selectedTier === 'MONTHLY' ? 'bg-[#CCFF00] text-black shadow-md' : 'text-zinc-500 hover:text-white'
          }`}
        >
          Monthly (RM39)
        </button>
        <button
          onClick={() => setSelectedTier('ANNUAL')}
          className={`flex-1 py-2 text-[10px] font-mono uppercase tracking-wider font-black rounded transition-all flex items-center justify-center gap-1 cursor-pointer ${
            selectedTier === 'ANNUAL' ? 'bg-[#CCFF00] text-black shadow-md' : 'text-zinc-500 hover:text-white'
          }`}
        >
          <span>Annual Pass (RM390)</span>
          <span className="text-[8px] bg-black text-[#CCFF00] px-1 rounded">Save 17%</span>
        </button>
      </div>

      {/* Plans comparison list */}
      <div className="space-y-3 mt-1 pb-4">
        
        {/* PREMIUM PRO Tier Box (Highly styled in SportTech look) */}
        <div className="bg-[#111111] border-2 border-[#CCFF00] rounded-lg p-4.5 relative overflow-hidden shadow-xl">
          <div className="absolute top-0 right-0 bg-[#CCFF00] text-black text-[8px] font-black uppercase font-mono px-3 py-1 rounded-bl tracking-widest leading-none">
            HI-METRICS PRO
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-black uppercase text-white font-mono">MeFit PRO PLUS</span>
            <span className="text-[8px] font-mono text-[#CCFF00] font-bold uppercase tracking-wider bg-black border border-zinc-808 px-1.5 py-0.5 rounded">3D AR CORE</span>
          </div>

          {/* Dynamic Pricing displays */}
          <div className="flex items-baseline gap-1 mt-2.5">
            <span className="text-3xl font-black text-[#CCFF00] font-mono">
              {selectedTier === 'MONTHLY' ? 'RM39' : 'RM390'}
            </span>
            <span className="text-xs text-slate-400 font-mono font-bold uppercase">
              / {selectedTier === 'MONTHLY' ? 'month' : 'year'}
            </span>
          </div>

          {/* Features list */}
          <ul className="space-y-2 mt-4 text-[10px] border-t border-zinc-808 pt-3 font-mono text-zinc-300">
            <li className="flex items-start gap-2.5">
              <Check className="w-4 h-4 text-[#CCFF00] shrink-0 mt-0.5" />
              <span className="uppercase tracking-tight leading-none">Full-body 3D skeleton pose tracking</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Check className="w-4 h-4 text-[#CCFF00] shrink-0 mt-0.5" />
              <span className="uppercase tracking-tight font-black text-white leading-none">Real-time AR posture correction alerts</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Check className="w-4 h-4 text-[#CCFF00] shrink-0 mt-0.5" />
              <span className="uppercase tracking-tight leading-none">Interactive muscle activation heatmaps</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Check className="w-4 h-4 text-[#CCFF00] shrink-0 mt-0.5" />
              <span className="uppercase tracking-tight font-black text-white leading-none">Left/Right bilateral imbalance checks</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Check className="w-4 h-4 text-[#CCFF00] shrink-0 mt-0.5" />
              <span className="uppercase tracking-tight leading-none">Comprehensive biometric trend curves</span>
            </li>
          </ul>

          <button
            onClick={handleUpgrade}
            disabled={upgraded}
            className={`w-full h-11 rounded-lg text-xs font-black tracking-widest uppercase transition-all mt-5 border flex items-center justify-center gap-1.5 cursor-pointer ${
              upgraded 
                ? 'bg-emerald-600 border-emerald-600 text-white shadow-md' 
                : 'bg-[#CCFF00] hover:bg-lime-400 border-none text-black'
            }`}
          >
            {upgraded ? (
              <>
                <ShieldCheck className="w-4.5 h-4.5 stroke-[2.5]" />
                <span>UPGRADED COMPLETED</span>
              </>
            ) : (
              <>
                <Award className="w-4.5 h-4.5" />
                <span>Upgrade to MeFit Pro Now</span>
              </>
            )}
          </button>
        </div>

        {/* FREE Basic Tier details Card */}
        <div className="bg-[#111111] border border-zinc-805 rounded-lg p-4">
          <div className="flex items-center justify-between font-mono">
            <span className="text-xs font-bold uppercase text-slate-350">MeFit Basic (Free Tier)</span>
            <span className="text-[10px] text-zinc-500 font-bold">RM 0.00</span>
          </div>
          <ul className="space-y-1.5 mt-3 text-[10px] text-slate-400 font-sans list-disc list-inside">
            <li>Standard offline workout logging index</li>
            <li>Basic manual sets and mechanical reps logging</li>
            <li>Raw 2D line barbell tracking representation</li>
          </ul>
        </div>

      </div>
    </div>
  );
}
