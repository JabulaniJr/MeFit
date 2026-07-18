/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { COMMERCIAL_B2B_TARGETS } from '../data';
import { ArrowLeft, Globe, Briefcase, ChevronRight, Activity, Users, ShieldCheck, Heart } from 'lucide-react';

interface B2BExpansionProps {
  onBack: () => void;
}

export default function B2BExpansion({ onBack }: B2BExpansionProps) {
  
  const getIcon = (name: string) => {
    switch (name) {
      case 'House': return <Briefcase className="w-4 h-4 text-lime-400" />;
      case 'ShieldAlert': return <ShieldCheck className="w-4 h-4 text-[#38bdf8]" />;
      case 'Users': return <Users className="w-4 h-4 text-violet-400" />;
      case 'Heart': return <Heart className="w-4 h-4 text-rose-400" />;
      default: return <Activity className="w-4 h-4 text-cyan-400" />;
    }
  };

  return (
    <div id="b2b-expansion-view" className="flex-1 bg-[#0A0A0A] p-5 flex flex-col gap-4 h-full overflow-y-auto scrollbar-none tech-grid">
      {/* Header bar */}
      <div className="flex items-center gap-3 mt-2">
        <button 
          onClick={onBack}
          className="w-8 h-8 rounded-lg bg-[#111111] border border-zinc-805 flex items-center justify-center text-slate-400 active:text-white"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <h2 className="text-sm font-black uppercase text-white tracking-tight">Commercial License</h2>
          <p className="text-[9px] text-[#CCFF00] font-mono leading-none font-bold uppercase">// EDGE COMPUTING SDK ACCESS INTEGRATION</p>
        </div>
      </div>

      {/* API Explanation Pitch Container */}
      <div className="bg-[#111111] border border-zinc-805 rounded-lg p-4">
        <div className="flex items-center gap-2 mb-2">
          <Globe className="w-5 h-5 text-[#CCFF00] shrink-0" />
          <h3 className="text-xs font-black uppercase text-white font-mono">MeFit Biomechanics API</h3>
        </div>
        <p className="text-[10.5px] text-zinc-350 leading-normal font-sans">
          We pack our state-of-the-art edge computing algorithms into a secure, low-latency <strong>SaaS Web SDK & API</strong>. Gyms, PT clinics, and remote telemetry providers can deploy professional-grade pose analysis under their own custom applications easily.
        </p>
      </div>

      <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest block mt-2 font-bold">
        // Market Opportunities & Partners
      </span>

      {/* Target Segments Cards List */}
      <div className="space-y-3 pb-6">
        {COMMERCIAL_B2B_TARGETS.map((target) => (
          <div 
            key={target.title}
            className="bg-[#111111] border border-zinc-808 rounded-lg p-4 flex flex-col gap-2 relative overflow-hidden group hover:border-[#CCFF00]/40 transition-colors"
          >
            {/* Header / Title */}
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded bg-black border border-zinc-808 flex items-center justify-center shrink-0">
                {getIcon(target.icon)}
              </div>
              <div>
                <h4 className="text-xs font-black uppercase text-slate-100 font-mono group-hover:text-[#CCFF00] transition-colors leading-tight">
                  {target.title}
                </h4>
                <p className="text-[9.5px] text-zinc-500 font-mono font-bold uppercase tracking-tight leading-none mt-0.5">{target.tagline}</p>
              </div>
            </div>

            {/* Explanatory bullet / metrics */}
            <p className="text-[10px] text-zinc-400 font-sans leading-normal mt-1 border-t border-zinc-808 pt-2">
              {target.details}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
