/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Award, 
  Tv2, 
  Play, 
  HelpCircle, 
  Smartphone, 
  UserCheck, 
  LineChart, 
  TrendingUp, 
  VolumeX, 
  Dumbbell, 
  Check, 
  Sparkles,
  Globe,
  Briefcase
} from 'lucide-react';

interface PitchTourPanelProps {
  currentStep: number;
  onSetStep: (step: number) => void;
  onNavigateScreen: (screenName: any, extraData?: any) => void;
}

export default function PitchTourPanel({ 
  currentStep, 
  onSetStep, 
  onNavigateScreen 
}: PitchTourPanelProps) {
  
  const tourSteps = [
    {
      id: 1,
      title: 'Splash & Onboarding',
      screen: 'SPLASH',
      concept: 'Democratizing Elite Posture Coaching',
      talkingPoints: [
        'Gym memberships have surged by 45% post-covid, but personal trainers cost RM150-300/hour.',
        'MeFit bridges this gap with 60FPS AI biometrics on standard smartphones.',
        'Slides clarify core values immediately: AR skeleton bounds, bar path tracing, and real-time warnings.'
      ]
    },
    {
      id: 2,
      title: 'Startup Dashboard',
      screen: 'DASHBOARD',
      concept: 'CNS Readiness and Movement Telemetry',
      talkingPoints: [
        'Alex Mercer is greeted with dynamic Central Nervous System (CNS) recovery scores.',
        'MeFit synthesizes recent workout scores and safety metrics to tell them exactly what load is safe today.',
        'Prevents overtraining and soft tissue injuries before the athlete ever touches a barbell.'
      ]
    },
    {
      id: 3,
      title: 'Exercise Selection Calibration',
      screen: 'EXERCISE_SELECT',
      concept: 'Compound Lift Physics Calibration',
      talkingPoints: [
        'Focuses on major compound movements (Squats, Deadlifts, Overheads) which carry the highest injury risk profile.',
        'Explains optimal tripod setup angles (1.2m heights) to capture clean anatomical lines.',
        'Clicking any compound initializes immediate camera overlay trackers.'
      ]
    },
    {
      id: 4,
      title: 'Live AR Analysis (The Showstopper)',
      screen: 'LIVE_AR',
      extra: { exerciseId: 'squat' },
      concept: 'Real-Time Kinetic Joint Correction',
      talkingPoints: [
        'Visualizes the primary skeleton tracing 17 major node angles under sub-degree precision.',
        'Toggle controls (Skeleton, Heatmap, Bar Path) reveal premium levels instantly.',
        'Inject Form Flaws: Presenter can click "Round Spine" or "Knee Valgus" to force the AI to fire neon-red warnings, demonstrating immediate correction.'
      ]
    },
    {
      id: 5,
      title: 'Post-Workout Summary & Monetization',
      screen: 'SET_SUMMARY',
      concept: 'Clinical Quality Feedback & RM39 SaaS Conversion',
      talkingPoints: [
        'Displays detailed rep-by-rep graphs showing metric dips on caved reps.',
        'Outlines diagnostic remedies: e.g. "Use resistance knee band to warm up gluteus medius forces."',
        'Demonstrates conversion: Freemium Basic vs RM39 Pro and RM390 Annual Pass. Licensing model for Gym APIs completes the roadmap.'
      ]
    }
  ];

  const handleExecuteTourStep = (stepIdx: number) => {
    const step = tourSteps[stepIdx];
    onSetStep(step.id);
    
    if (step.screen === 'LIVE_AR') {
      // Create a default exercise to inject
      const squatEx = {
        id: 'squat',
        name: 'Barbell Deep Squat',
        category: 'Lower Body',
        difficulty: 'Intermediate' as const,
        targetedMuscles: ['Quadriceps', 'Glutes', 'Hamstrings'],
        secondaryMuscles: ['Core'],
        description: 'Deep hip hinge kinematics.',
        posePoints: [],
        iconName: 'Dumbbell'
      };
      onNavigateScreen('LIVE_AR', squatEx);
    } else {
      onNavigateScreen(step.screen);
    }
  };

  return (
    <div className="flex-1 max-w-[420px] w-full bg-[#0A0A0A] border-4 border-zinc-800 rounded-lg p-6 text-slate-100 flex flex-col gap-5 shadow-2xl relative overflow-hidden select-text tech-grid">
      {/* Subtle tech grid elements */}
      <div className="absolute inset-0 tech-grid opacity-20 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-32 h-32 bg-[#CCFF00]/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header with TV logo */}
      <div className="flex items-center justify-between border-b border-zinc-805 pb-4 z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#CCFF00] rounded flex items-center justify-center shrink-0">
            <Tv2 className="w-5 h-5 text-black font-extrabold animate-pulse" />
          </div>
          <div>
            <h1 className="text-lg font-black tracking-tighter uppercase italic text-white leading-none font-mono">
              MeFit <span className="text-[#CCFF00]">PITCH</span>
            </h1>
            <p className="text-[9px] text-[#CCFF00] font-mono tracking-widest uppercase mt-0.5 font-bold">// SaaS & B2B Licensing MVP Companion</p>
          </div>
        </div>
        <div className="flex items-center gap-2 bg-[#111111] px-3 py-1.5 rounded border border-zinc-805 shrink-0">
          <div className="w-2 h-2 bg-[#CCFF00] rounded-sm animate-pulse"></div>
          <span className="text-[9px] font-mono font-black text-white tracking-tight text-wrap">AI DECK: STATUS_ON</span>
        </div>
      </div>

      {/* Corporate Elevator pitch */}
      <div className="bg-[#111111] border border-zinc-805 p-3.5 rounded-lg z-10">
        <div className="flex items-center gap-1.5 text-[9px] uppercase font-mono tracking-wider font-bold text-[#CCFF00]">
          <Sparkles className="w-4 h-4 text-[#CCFF00]" />
          <span>Elevator Pitch Value</span>
        </div>
        <p className="text-[11px] text-slate-350 mt-1.5 leading-normal font-sans">
          “An affordable AI + AR coach that gives amateur weightlifters real-time postural diagnostics using only a smartphone, helping them improve execution and reduce healthcare risk.”
        </p>
      </div>

      {/* Interactive Tour Wizard Timeline */}
      <div className="flex-1 overflow-y-auto space-y-4 pr-1 scrollbar-none z-10">
        <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest block font-bold">
          // Automated Pitch Tour Guide
        </span>

        <div className="space-y-3.5 relative pl-3 border-l border-zinc-808">
          {tourSteps.map((step, idx) => {
            const isCurrent = currentStep === step.id;

            return (
              <div 
                key={step.id}
                className={`relative flex flex-col gap-1.5 p-3.5 rounded-lg transition-all border ${
                  isCurrent 
                    ? 'bg-[#111111] border-[#CCFF00] shadow-[0_0_15px_rgba(204,255,0,0.1)]' 
                    : 'bg-[#111111]/40 border-zinc-808 hover:border-[#zinc-700]'
                }`}
              >
                {/* Node indicator dot */}
                <div 
                  className={`absolute -left-[17px] top-[18px] w-2 h-2 rounded-sm border transition-colors ${
                    isCurrent ? 'bg-[#CCFF00] border-[#CCFF00] animate-pulse' : 'bg-[#0f172a] border-zinc-700'
                  }`}
                />
                
                {/* Step number & execute triggers */}
                <div className="flex items-center justify-between">
                  <span className="text-[8.5px] font-mono font-black text-zinc-500 tracking-wider">STEP {step.id} OF 5</span>
                  <button 
                    onClick={() => handleExecuteTourStep(idx)}
                    className={`h-6 px-2.5 rounded font-black text-[9px] font-mono uppercase tracking-widest flex items-center gap-1 transition-all cursor-pointer ${
                      isCurrent 
                        ? 'bg-[#CCFF00] text-black shadow-md' 
                        : 'bg-black border border-zinc-805 hover:bg-zinc-90s text-slate-300'
                    }`}
                  >
                    <Play className="w-2.5 h-2.5 fill-current" />
                    <span>Run Step</span>
                  </button>
                </div>

                {/* Concept and talking details */}
                <div>
                  <h4 className="text-[11px] font-black uppercase text-white font-mono leading-none">{step.title}</h4>
                  <p className="text-[9.5px] text-[#CCFF00] font-black font-mono mt-1">// {step.concept}</p>
                </div>

                {isCurrent && (
                  <ul className="space-y-1.5 mt-2.5 border-t border-zinc-808 pt-2 text-[10.5px] text-zinc-300 list-disc list-inside font-sans">
                    {step.talkingPoints.map((point, id) => (
                      <li key={id} className="leading-snug">
                        {point}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Commercial Summary overview block */}
      <div className="border-t border-zinc-808 pt-4 text-center z-10">
        <div className="grid grid-cols-3 gap-2 text-center text-zinc-450 text-[9px] font-mono">
          <div>
            <span className="text-[#CCFF00] font-black block text-xs">RM39/MO</span>
            <span className="text-zinc-600 uppercase text-[8px] tracking-wider font-bold">PRO SAAS</span>
          </div>
          <div>
            <span className="text-white font-black block text-xs">&lt;60MS</span>
            <span className="text-zinc-600 uppercase text-[8px] tracking-wider font-bold">EDGE SPEED</span>
          </div>
          <div>
            <span className="text-white font-black block text-xs">+38% ROI</span>
            <span className="text-zinc-600 uppercase text-[8px] tracking-wider font-bold">GYM RETENTION</span>
          </div>
        </div>
      </div>
    </div>
  );
}
