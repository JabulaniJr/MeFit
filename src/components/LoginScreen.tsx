/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Activity, Mail, Lock, Sparkles, LogIn } from 'lucide-react';

interface LoginScreenProps {
  onLoginSuccess: () => void;
}

export default function LoginScreen({ onLoginSuccess }: LoginScreenProps) {
  const [email, setEmail] = useState('host@mefit-pitch.com');
  const [password, setPassword] = useState('•••••••••');
  const [isLoading, setIsLoading] = useState(false);

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onLoginSuccess();
    }, 600);
  };

  const handleDemoLogin = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onLoginSuccess();
    }, 400);
  };

  return (
    <div id="login-screen-view" className="flex-1 flex flex-col justify-between p-6 bg-[#0A0A0A] text-slate-100 h-full tech-grid">
      {/* Upper Logo header */}
      <div className="flex flex-col items-center text-center mt-6 z-10 animate-fade-in">
        <div className="w-12 h-12 bg-black rounded-lg border-2 border-zinc-800 flex items-center justify-center relative">
          <Activity className="w-6 h-6 text-lime-400" />
        </div>
        <h1 className="text-2xl font-black uppercase italic mt-3 tracking-tighter text-white">
          MeFit <span className="text-lime-400">AI</span>
        </h1>
        <p className="text-[10px] text-lime-400 tracking-widest uppercase font-mono font-bold leading-normal mt-0.5">
          High-Performance CV Coaching
        </p>
      </div>

      {/* Main Login Form Elements */}
      <form onSubmit={handleEmailSubmit} className="my-auto py-4 space-y-3.5 z-10">
        <div>
          <label className="block text-[10px] font-mono font-bold text-zinc-500 uppercase tracking-widest mb-1.5 ml-1">
            Sign-in Email
          </label>
          <div className="relative">
            <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-zinc-450" />
            <input 
              type="text" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full h-11 bg-[#111111] border border-zinc-800 rounded-lg pl-10 pr-4 text-xs font-medium text-slate-200 focus:outline-none focus:border-lime-400 transition-colors"
              placeholder="name@domain.com"
            />
          </div>
        </div>

        <div>
          <label className="block text-[10px] font-mono font-bold text-zinc-500 uppercase tracking-widest mb-1.5 ml-1">
            Access Password
          </label>
          <div className="relative">
            <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-zinc-450" />
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full h-11 bg-[#111111] border border-zinc-800 rounded-lg pl-10 pr-4 text-xs font-medium text-slate-200 focus:outline-none focus:border-lime-400 transition-colors"
            />
          </div>
        </div>

        <button 
          type="submit"
          className="w-full h-11 bg-zinc-800 hover:bg-zinc-750 border border-zinc-700 rounded-lg font-bold text-xs uppercase tracking-widest text-white flex items-center justify-center gap-2 transition-all cursor-pointer"
        >
          {isLoading ? (
            <span className="w-4 h-4 border-2 border-slate-500 border-t-white rounded-full animate-spin" />
          ) : (
            <>
              <LogIn className="w-4 h-4 text-lime-400" />
              <span>Login with Email</span>
            </>
          )}
        </button>

        <div className="relative py-2 flex items-center justify-center">
          <div className="absolute inset-x-0 h-px bg-zinc-800" />
          <span className="relative px-3 bg-[#0A0A0A] text-[9px] font-mono font-bold text-zinc-500 tracking-wider">OR</span>
        </div>

        {/* Google auth mock button */}
        <button 
          type="button"
          onClick={handleDemoLogin}
          className="w-full h-11 bg-[#111111] hover:bg-zinc-900 rounded-lg font-bold text-xs text-slate-300 flex items-center justify-center gap-2.5 transition-all border border-zinc-800 cursor-pointer"
        >
          {/* Mock Google Logo using SVG */}
          <svg className="w-4.5 h-4.5 shrink-0" viewBox="0 0 24 24">
            <path
              fill="#ea4335"
              d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.114-5.136 4.114A5.59 5.59 0 0 1 8.4 12.928a5.59 5.59 0 0 1 5.59-5.586c2.478 0 4.417 1.343 5.319 3.25l3.864-2.25C21.362 5.094 17.925 3 13.99 3 8.471 3 4 7.472 4 12.928c0 5.457 4.471 9.93 9.99 9.93 5.761 0 10.155-4.048 10.155-10.125 0-.546-.063-1.077-.168-1.583H12.24z"
            />
          </svg>
          <span className="uppercase tracking-wide">Continue with Google</span>
        </button>
      </form>

      {/* Demo / Pitch Presentation Special Button */}
      <div className="pb-4 mt-auto z-10 w-full">
        <div className="bg-[#111111] border border-zinc-800 rounded-xl p-4 flex flex-col items-center text-center relative overflow-hidden">
          {/* Animated pulsing neon dot */}
          <div className="absolute top-2 right-2 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-lime-400 animate-pulse" />
            <span className="text-[8px] font-mono text-lime-400 uppercase tracking-widest font-bold">PITCH DEMO</span>
          </div>
          
          <Sparkles className="w-5 h-5 text-lime-400 mb-1" />
          <h3 className="text-xs font-black uppercase tracking-tight text-white mb-0.5">Reviewer Immediate Access</h3>
          <p className="text-[10px] text-zinc-400 leading-normal max-w-[240px] mt-0.5 mb-3">
            Skip setup to verify all screens, biomechanics curves, and pricing tiers immediately.
          </p>

          <button 
            type="button"
            onClick={handleDemoLogin}
            className="w-full h-10 bg-lime-400 hover:bg-lime-500 text-black font-black text-xs tracking-wider uppercase rounded-lg shadow-[0_4px_12px_rgba(204,255,0,0.15)] flex items-center justify-center gap-1.5 transition-all cursor-pointer"
          >
            <span>Enter Pitch Demo Profile</span>
          </button>
        </div>
      </div>
    </div>
  );
}
