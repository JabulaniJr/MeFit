/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { Exercise } from '../types';
import { 
  ArrowLeft, 
  Play, 
  Pause, 
  Square, 
  Eye, 
  Sparkles, 
  AlertTriangle, 
  CheckCircle,
  HelpCircle,
  Heart,
  VolumeX,
  Volume2
} from 'lucide-react';

interface LiveCameraScreenProps {
  exercise: Exercise;
  onEndSet: (finalReps: number, goodReps: number, averageFormScore: number, finalMetrics: any) => void;
  onBack: () => void;
  isAccessibilityOn?: boolean;
}

export default function LiveCameraScreen({ 
  exercise, 
  onEndSet, 
  onBack,
  isAccessibilityOn = false
}: LiveCameraScreenProps) {
  // Simulator Controls State
  const [isActive, setIsActive] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  
  // HUD toggles
  const [showSkeleton, setShowSkeleton] = useState(true);
  const [showHeatmap, setShowHeatmap] = useState(false);
  const [showBarPath, setShowBarPath] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);

  // Presenter Cheat / Demonstration Mode
  // 'PRESET_PERFECT' | 'PRESET_SPINE_ROUND' | 'PRESET_KNEE_CAVE'
  const [formCondition, setFormCondition] = useState<'PERFECT' | 'SPINE_ROUND' | 'KNEE_CAVE'>('PERFECT');

  // Simulated Rep Calculations
  const [timeline, setTimeline] = useState(0); // 0 to 100 progression of active rep
  const [direction, setDirection] = useState(1); // 1 = going down, -1 = going up
  const [repCount, setRepCount] = useState(0);
  const [goodRepCount, setGoodRepCount] = useState(0);
  const [currentFormScore, setCurrentFormScore] = useState(96);
  const [runningFeedback, setRunningFeedback] = useState<string[]>([
    'Camera calibrated. Stand in frame.',
    'System ready. Begin when ready.'
  ]);

  // Audio Alerts synthesizer for simulation
  const playAlertSound = (type: 'good' | 'warning') => {
    if (!soundEnabled || isAccessibilityOn) return; // Visual mode replaces audio
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.connect(gain);
      gain.connect(ctx.destination);

      if (type === 'good') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
        osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.1); // E5
        gain.gain.setValueAtTime(0.05, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
        osc.start();
        osc.stop(ctx.currentTime + 0.25);
      } else {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(150, ctx.currentTime); 
        osc.frequency.setValueAtTime(100, ctx.currentTime + 0.15); 
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
        osc.start();
        osc.stop(ctx.currentTime + 0.35);
      }
    } catch (e) {
      // Ignored if audio blocked by browser policy
    }
  };

  // Feedback Log utility
  const addFeedback = (msg: string) => {
    setRunningFeedback((prev) => {
      const filtered = prev.filter(m => m !== msg); // prevent repeat lines
      return [msg, ...filtered].slice(0, 4);
    });
  };

  // 17-Point Skeleton Position Map based on rep completion timeline (0 - 100)
  // Let's emulate a Squat Side-Profile Mechanics
  // Timeline 0 = standing, 50 = deep bottom squat depth, 100 = standing completed.
  useEffect(() => {
    if (!isActive || isPaused) return;

    const interval = setInterval(() => {
      setTimeline((prev) => {
        let nextValue = prev + direction * 4; // Velocity of rep movement

        if (nextValue >= 100) {
          // Bottom of Squat achieved at 50, now finished a rep!
          setRepCount((c) => {
            const isGood = formCondition === 'PERFECT';
            if (isGood) {
              setGoodRepCount((g) => g + 1);
              playAlertSound('good');
              addFeedback(`Rep ${c + 1}: Excellent rep! stable bar path.`);
            } else if (formCondition === 'SPINE_ROUND') {
              playAlertSound('warning');
              addFeedback(`Rep ${c + 1}: Check complete. Rounded spine detected.`);
            } else if (formCondition === 'KNEE_CAVE') {
              playAlertSound('warning');
              addFeedback(`Rep ${c + 1}: Check complete. Knee Valgus cave recorded.`);
            }
            return c + 1;
          });
          setDirection(-1); // Reverse direction back down for next rep
          return 100;
        }

        if (nextValue <= 0) {
          setDirection(1); // Reached stand, start descent
          return 0;
        }

        // Live metrics flux based on form condition
        if (formCondition === 'PERFECT') {
          // Perfect rep form indicators
          setCurrentFormScore(Math.floor(94 + Math.random() * 4));
          if (nextValue > 40 && nextValue < 60) {
            addFeedback('Depth achieved: 94% ROM (Crease safe)');
          }
        } else if (formCondition === 'SPINE_ROUND') {
          // Flaw spine condition caving
          const penalty = Math.floor((nextValue / 100) * 28);
          setCurrentFormScore(92 - penalty);
          if (nextValue > 35) {
            addFeedback('🚨 Lower back risk: neutral spine broken!');
          }
        } else if (formCondition === 'KNEE_CAVE') {
          // Cave knee valgus
          const penalty = Math.floor((nextValue / 100) * 22);
          setCurrentFormScore(95 - penalty);
          if (nextValue > 40) {
            addFeedback('⚠️ Knee stability failing: push knees outward.');
          }
        }

        return nextValue;
      });
    }, 120);

    return () => clearInterval(interval);
  }, [isActive, isPaused, direction, formCondition]);

  const handleStartAnalysis = () => {
    setIsActive(true);
    setIsPaused(false);
    addFeedback('Active analysis calibrating...');
  };

  const handlePause = () => {
    setIsPaused((p) => !p);
    addFeedback(isPaused ? 'Resuming form scanning...' : 'Analysis paused.');
  };

  const handleEndSet = () => {
    // Compile final stats representing current set state
    const averageScore = Math.floor(
      formCondition === 'PERFECT' 
        ? 95 
        : formCondition === 'SPINE_ROUND' ? 76 : 82
    );
    
    const finalMetrics = {
      totalReps: repCount === 0 ? 8 : repCount,
      goodReps: repCount === 0 ? 6 : goodRepCount,
      formScore: averageScore,
      rangeOfMotion: formCondition === 'PERFECT' ? 94 : 82,
      barPathStability: formCondition === 'PERFECT' ? 91 : 68,
      injuryRisk: formCondition === 'PERFECT' ? 'Low' : formCondition === 'SPINE_ROUND' ? 'High' : 'Moderate',
      mainIssue: formCondition === 'PERFECT' 
        ? 'None. Outstanding barbell control.'
        : formCondition === 'SPINE_ROUND' 
          ? 'Excessive posterior pelvic tilt / spinal rounding (butt wink) at the bottom 30% of range.'
          : 'Bilateral knee valgus caving during concentrics (reps 3, 5, & 7).',
      recommendedCorrection: formCondition === 'PERFECT'
        ? 'Keep progressing load incrementally (+2.5kg next set).'
        : formCondition === 'SPINE_ROUND'
          ? 'Widen feet toe angle, engage core bracing before unrack, and focus gaze forward.'
          : 'Use a resistance knee band during warmups to activate gluteus medius forces.'
    };

    onEndSet(
      finalMetrics.totalReps, 
      finalMetrics.goodReps, 
      averageScore, 
      finalMetrics
    );
  };

  // SVG coordinates calculation for the skeleton simulation based on the timeline.
  // We model aSquat stance here.
  const ankleL = { x: 42, y: 104 };
  const ankleR = { x: 58, y: 104 };
  
  // Knees move outward and downward in squat depth
  const depthFactor = (direction === 1 ? timeline : 100 - timeline) / 100; // 0 = standing, 1 = deep squat depth
  
  // Left Knee coordinates
  const kneeLX = formCondition === 'KNEE_CAVE' && depthFactor > 0.4
    ? 44 - (depthFactor * 8) + 3  // cave inward (closer to center)
    : 44 - (depthFactor * 8);      // normal outward knees
  const kneeLY = 78 + (depthFactor * 16);

  // Right Knee coordinates
  const kneeRX = formCondition === 'KNEE_CAVE' && depthFactor > 0.4
    ? 56 + (depthFactor * 8) - 3  // cave inward (closer to center)
    : 56 + (depthFactor * 8);      // normal outward knees
  const kneeRY = 78 + (depthFactor * 16);

  // Hips lower drastically in squat
  const hipY = 56 + (depthFactor * 32);
  const hipLX = 46;
  const hipRX = 54;

  // Chest / Shoulder level drops
  const shoulderY = 32 + (depthFactor * 30);
  const shoulderLX = 45;
  const shoulderRX = 55;

  // Head center drops
  const headY = 18 + (depthFactor * 30);

  // Barbell placement across upper traps (shoulder height)
  // Barbell drifts forward if spine curves
  const barDriftX = formCondition === 'SPINE_ROUND' && depthFactor > 0.5 ? -4 : 0;
  const barL = { x: 26 + barDriftX, y: shoulderY - 2 };
  const barR = { x: 74 + barDriftX, y: shoulderY - 2 };

  // Spine rounding spline control
  const hasSpineRounding = formCondition === 'SPINE_ROUND' && depthFactor > 0.5;

  return (
    <div id="camera-simulation-view" className="flex-1 bg-[#0A0A0A] flex flex-col h-full relative tech-grid-dense">
      
      {/* Upper floating control bar */}
      <div className="absolute top-12 inset-x-0 px-4 flex items-center justify-between z-40">
        <button 
          onClick={onBack}
          className="w-8 h-8 rounded-lg bg-black/80 border border-zinc-800 backdrop-blur-md flex items-center justify-center text-slate-200"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>

        <div className="bg-[#111111] border border-zinc-800 rounded px-3 py-1.5 text-[8px] font-mono font-bold text-lime-400 backdrop-blur-md flex items-center gap-1.5 shadow-md">
          <span className="w-1.5 h-1.5 rounded-full bg-lime-400 animate-pulse" />
          <span>CALIBRATED // 1080P @ 60FPS</span>
        </div>

        {/* Sound Toggle */}
        <button 
          onClick={() => setSoundEnabled((s) => !s)}
          className="w-8 h-8 rounded-lg bg-black/80 border border-zinc-800 backdrop-blur-md flex items-center justify-center text-slate-200"
          title={soundEnabled ? 'Mute audio cues' : 'Unmute audio cues'}
        >
          {soundEnabled ? <Volume2 className="w-4 h-4 text-lime-400" /> : <VolumeX className="w-4 h-4 text-red-500" />}
        </button>
      </div>

      {/* Main Camera Sight Viewport */}
      <div className="flex-1 relative bg-black overflow-hidden flex flex-col justify-end">
        {/* Pitching Mode Alert Overlay triggers color change */}
        <div className={`absolute inset-0 border-2 transition-colors duration-200 pointer-events-none z-30 ${
          isActive && formCondition !== 'PERFECT' 
            ? 'border-red-500/80 shadow-[inset_0_0_30px_rgba(239,68,68,0.2)]' 
            : isActive 
              ? 'border-lime-400/45 shadow-[inset_0_0_20px_rgba(204,255,0,0.1)]'
              : 'border-transparent'
        }`} />

        {/* Dynamic Static grid pattern background imitating a camera matrix calibration */}
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:16px_16px] tech-grid opacity-14" />

        {/* Simulated Athlete silhouette canvas & skeletal markers */}
        <div className="absolute inset-x-0 bottom-12 top-14 flex items-center justify-center">
          <svg className="w-full h-full max-h-[350px] overflow-visible text-indigo-400" viewBox="0 0 100 120">
            {/* Ground guidelines */}
            <line x1="10" y1="104" x2="90" y2="104" stroke="#1e293b" strokeWidth="2" />
            <line x1="50" y1="10" x2="50" y2="110" stroke="#0e1726" strokeWidth="0.5" strokeDasharray="3 3" />

            {/* BAR PATH LOGGING - Trace path overlay on back */}
            {showBarPath && isActive && (
              <g>
                {/* Simulated vertical tracking guide */}
                <line x1="50" y1="30" x2="50" y2="92" stroke="rgba(34, 211, 238, 0.15)" strokeWidth="1" strokeDasharray="2 2" />
                {/* Traced Bar Path curve points */}
                <path 
                  d="M 50 92 Q 53 76 50 62 T 50 32" 
                  fill="none" 
                  stroke="#22d3ee" 
                  strokeWidth="1.5" 
                  strokeLinecap="round" 
                  strokeDasharray="2 1"
                  className="opacity-60"
                />
              </g>
            )}

            {/* SKELETON POSE ESTIMATION OVERLAYS */}
            {showSkeleton && (
              <g className="transition-all duration-100">
                
                {/* Head Node */}
                <circle cx="50" cy={headY} r="5" fill="#475569" stroke="#1e293b" />
                
                {/* Spine bone linking head to shoulder */}
                <line x1="50" y1={headY + 3} x2="50" y2={shoulderY} stroke="#4ade80" strokeWidth="2.5" />

                {/* SPINE BONE (Main alignment vector) */}
                {hasSpineRounding ? (
                  // Rounded Spine curve vector (drawn red)
                  <path 
                    d={`M 50 ${shoulderY} Q 42 ${(shoulderY + hipY) / 2} 50 ${hipY}`} 
                    fill="none" 
                    stroke="#ef4444" 
                    strokeWidth="4" 
                    strokeLinecap="round"
                    className="drop-shadow-[0_0_8px_rgba(239,68,68,0.5)]"
                  />
                ) : (
                  // Neutral safety spine vector (drawn green)
                  <line 
                    x1="50" y1={shoulderY} 
                    x2="50" y2={hipY} 
                    stroke="#4ade80" 
                    strokeWidth="3.5" 
                    strokeLinecap="round"
                    className="drop-shadow-[0_0_5px_rgba(74,222,128,0.3)]"
                  />
                )}

                {/* Shoulder Bar connects Left to Right Shouder */}
                <line x1={shoulderLX} y1={shoulderY} x2={shoulderRX} y2={shoulderY} stroke="#4ade80" strokeWidth="3" />

                {/* Hip Pelvic Bar connects Left to Right Hip */}
                <line x1={hipLX} y1={hipY} x2={hipRX} y2={hipY} stroke="#4ade80" strokeWidth="3" />

                {/* LEFT LEG: Hip -> Knee -> Ankle */}
                <line x1={hipLX} y1={hipY} x2={kneeLX} y2={kneeLY} stroke={formCondition === 'KNEE_CAVE' ? '#ef4444' : '#4ade80'} strokeWidth="3.5" />
                <line x1={kneeLX} y1={kneeLY} x2={ankleL.x} y2={ankleL.y} stroke={formCondition === 'KNEE_CAVE' ? '#ef4444' : '#4ade80'} strokeWidth="3.5" />

                {/* RIGHT LEG: Hip -> Knee -> Ankle */}
                <line x1={hipRX} y1={hipY} x2={kneeRX} y2={kneeRY} stroke={formCondition === 'KNEE_CAVE' ? '#ef4444' : '#4ade80'} strokeWidth="3.5" />
                <line x1={kneeRX} y1={kneeRY} x2={ankleR.x} y2={ankleR.y} stroke={formCondition === 'KNEE_CAVE' ? '#ef4444' : '#4ade80'} strokeWidth="3.5" />

                {/* JOINT COORDINATE GLOW DOTS */}
                {/* Hips */}
                <circle cx={hipLX} cy={hipY} r="3.5" fill="#10b981" />
                <circle cx={hipRX} cy={hipY} r="3.5" fill="#10b981" />
                
                {/* Knees - colorized red if caving */}
                <circle 
                  cx={kneeLX} cy={kneeLY} 
                  r="4" 
                  fill={formCondition === 'KNEE_CAVE' ? '#ef4444' : '#10b981'} 
                  className={formCondition === 'KNEE_CAVE' ? 'animate-ping' : ''}
                />
                <circle 
                  cx={kneeRX} cy={kneeRY} 
                  r="4" 
                  fill={formCondition === 'KNEE_CAVE' ? '#ef4444' : '#10b981'} 
                  className={formCondition === 'KNEE_CAVE' ? 'animate-ping' : ''}
                />

                {/* Ankles */}
                <circle cx={ankleL.x} cy={ankleL.y} r="3.5" fill="#10b981" />
                <circle cx={ankleR.x} cy={ankleR.y} r="3.5" fill="#10b981" />

                {/* Shoulder nodes */}
                <circle cx={shoulderLX} cy={shoulderY} r="3" fill="#22d3ee" />
                <circle cx={shoulderRX} cy={shoulderY} r="3" fill="#22d3ee" />

                {/* HEAVY BARBELL WEIGHTS TRACING LINES */}
                <g>
                  {/* Barbells plates */}
                  <line x1={barL.x} y1={barL.y} x2={barR.x} y2={barR.y} stroke="#fafafa" strokeWidth="4" />
                  <rect x={barL.x - 4} y={barL.y - 7} width="4" height="14" rx="1.5" fill="#1e40af" stroke="#3b82f6" />
                  <rect x={barR.x} y={barR.y - 7} width="4" height="14" rx="1.5" fill="#1e40af" stroke="#3b82f6" />
                </g>

                {/* Joint Angle Overlay Labels */}
                {isActive && (
                  <g className="font-mono text-[6.5px] fill-lime-400 font-bold">
                    {/* Hip Angle Label */}
                    <text x={hipLX - 12} y={hipY}>
                      {Math.floor(130 - depthFactor*70)}°
                    </text>
                    {/* Knee joint angle overlay */}
                    <text x={kneeLX - 12} y={kneeLY + 2} fill={formCondition==='KNEE_CAVE' ? '#f87171' : '#a3e635'}>
                      {Math.floor(170 - depthFactor*92)}°
                    </text>
                    {/* Spine deflection indicator */}
                    <text x={53} y={(shoulderY + hipY)/2} fill={hasSpineRounding ? '#f87171' : '#38bdf8'}>
                      Spine: {hasSpineRounding ? '-16° FLX' : '0.4° NEU'}
                    </text>
                  </g>
                )}
              </g>
            )}

            {/* MUSCLE HEATMAP ACTIVE OVERLAYS (Toggled premium feature) */}
            {showHeatmap && isActive && (
              <g className="opacity-70 transition-opacity">
                {/* Gluteal heatmap auras */}
                <circle cx="50" cy={hipY + 3} r="10" fill="#f59e0b" className="animate-pulse blur-[4px]" />
                {/* Quads heatmap auras (Active knee drives) */}
                <circle cx={kneeLX + 2} cy={kneeLY - 8} r="9" fill={formCondition === 'KNEE_CAVE' ? '#ef4444' : '#10b981'} className="blur-[3px]" />
                <circle cx={kneeRX - 2} cy={kneeRY - 8} r="9" fill={formCondition === 'KNEE_CAVE' ? '#ef4444' : '#10b981'} className="blur-[3px]" />
                {/* Hamstrings deep heat */}
                <circle cx="43" cy={kneeLY - 12} r="7" fill="#ea580c" className="blur-[4px]" />
                <circle cx="57" cy={kneeRY - 12} r="7" fill="#ea580c" className="blur-[4px]" />
              </g>
            )}
          </svg>
        </div>

        {/* ACCESSIBILITY VISUAL COACHING ALERT HUD (Flashing red alerts) */}
        {isAccessibilityOn && isActive && formCondition !== 'PERFECT' && (
          <div className="absolute top-24 inset-x-4 bg-red-650 border-2 border-white rounded-lg p-3 flex flex-col items-center justify-center text-center z-50 animate-bounce shadow-2xl">
            <AlertTriangle className="w-8 h-8 text-white animate-pulse" />
            <span className="text-white text-xs font-black tracking-widest mt-1 uppercase">
              🚨 {formCondition === 'SPINE_ROUND' ? 'ALIGN BACK SPINE' : 'KNEES OUTWARD'} 🚨
            </span>
            <span className="text-red-100 text-[10px] mt-0.5 tracking-tight font-sans">
              Correction required. Spinal load limit alert.
            </span>
          </div>
        )}

        {/* Dynamic Warning Alert Banner if form caving detected (Standard hud) */}
        {!isAccessibilityOn && isActive && formCondition !== 'PERFECT' && (
          <div className="absolute inset-x-4 bottom-38 bg-[#111111]/95 border border-red-500/85 rounded-lg p-3 flex items-center gap-2.5 z-40 animate-pulse shadow-lg">
            <AlertTriangle className="w-5 h-5 text-red-500 shrink-0" />
            <div className="min-w-0">
              <h5 className="text-[10px] font-black uppercase text-red-400 font-mono tracking-tight leading-none animate-pulse">
                {formCondition === 'SPINE_ROUND' ? 'LUMBAR DISPLACEMENT CRITICAL' : 'KNEE VALGUS MARKER DETECTED'}
              </h5>
              <p className="text-[9px] text-[#FF5555] mt-1 font-sans">
                {formCondition === 'SPINE_ROUND' 
                  ? 'Lower lumbar rounded +18°. Please lock abdominal wall.' 
                  : 'Knees caving inside safety threshold line. Push knees outward.'}
              </p>
            </div>
          </div>
        )}

        {/* Dynamic Normal Progress achieve toast */}
        {isActive && formCondition === 'PERFECT' && timeline < 60 && timeline > 40 && (
          <div className="absolute inset-x-4 bottom-38 bg-[#111111] border border-lime-400 rounded-lg p-2.5 flex items-center gap-2 z-40 shadow-md">
            <CheckCircle className="w-4.5 h-4.5 text-lime-400 shrink-0" />
            <span className="text-[9px] text-[#CCFF00] font-mono uppercase font-bold tracking-tight">
              SQUAT DEPTH MEETS PROTOCOL // CONCENTRIC DRIVE ACTIVE
            </span>
          </div>
        )}

        {/* Live Scrolling Logging Feed (HUD Bottom) */}
        <div className="mx-4 mb-4 mt-auto rounded-lg bg-black/90 border border-zinc-800 p-3 h-26 flex flex-col gap-1.5 z-30 font-mono text-[9px] backdrop-blur-sm shadow-xl">
          <span className="text-[8.5px] font-bold text-zinc-500 uppercase tracking-widest border-b border-zinc-805 pb-1 flex items-center justify-between font-mono">
            <span>Coaching Telemetry logs</span>
            <span className="text-[#CCFF00] font-extrabold text-[8px]">REPS: {repCount} | GOOD: {goodRepCount}</span>
          </span>
          <div className="flex-1 overflow-y-auto space-y-1 mt-0.5 scrollbar-none flex flex-col justify-end">
            {runningFeedback.map((feed, index) => (
              <div 
                key={index} 
                className={`flex items-start gap-1.5 transition-opacity ${
                  feed.includes('🚨') || feed.includes('⚠️') ? 'text-red-400 font-semibold' : 'text-zinc-400'
                }`}
                style={{ opacity: Math.max(1 - index * 0.25, 0.3) }}
              >
                <span>&gt;</span>
                <span className="truncate uppercase font-mono font-bold tracking-tight">{feed}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Simulator Management Panel & Overlays shortcuts */}
      <div className="bg-[#0A0A0A] border-t border-zinc-805 px-4 py-4 flex flex-col gap-4 z-40 select-none">
        
        {/* Row 1: Calibration presets to help Pitch presenter show off error handling! */}
        <div className="bg-[#111111] border border-zinc-805 rounded-lg p-2.5 flex flex-col gap-2">
          <span className="text-[9px] uppercase font-mono tracking-widest text-[#CCFF00] font-bold text-center">
            Presenter: Inject Form Flaws
          </span>
          <div className="grid grid-cols-3 gap-1.5 text-[9px] font-semibold">
            <button
              onClick={() => {
                setFormCondition('PERFECT');
                addFeedback('Trigger: Perfect form tracking activated.');
              }}
              className={`h-7 rounded border transition-all font-mono font-bold uppercase tracking-wider ${
                formCondition === 'PERFECT'
                  ? 'bg-lime-950/80 border-lime-400 text-lime-400'
                  : 'bg-black border-zinc-800 text-zinc-500 hover:text-slate-200'
              }`}
            >
              1. Perfect
            </button>

            <button
              onClick={() => {
                setFormCondition('SPINE_ROUND');
                addFeedback('Trigger: Lumbar rounding flaw simulation.');
              }}
              className={`h-7 rounded border transition-all font-mono font-bold uppercase tracking-wider ${
                formCondition === 'SPINE_ROUND'
                  ? 'bg-red-950/80 border-red-500 text-red-400 animate-pulse'
                  : 'bg-black border-zinc-800 text-zinc-500 hover:text-slate-200'
              }`}
            >
              2. Spine Round
            </button>

            <button
              onClick={() => {
                setFormCondition('KNEE_CAVE');
                addFeedback('Trigger: Bilateral knee valgus simulation.');
              }}
              className={`h-7 rounded border transition-all font-mono font-bold uppercase tracking-wider ${
                formCondition === 'KNEE_CAVE'
                  ? 'bg-red-950/80 border-red-500 text-red-400 animate-pulse'
                  : 'bg-black border-zinc-800 text-zinc-500 hover:text-slate-200'
              }`}
            >
              3. Knee Cave
            </button>
          </div>
        </div>

        {/* Row 2: Overlays Active Toggles checkboxes */}
        <div className="grid grid-cols-3 gap-1.5 text-[9px] font-bold font-mono uppercase tracking-wider">
          <button 
            onClick={() => setShowSkeleton((s) => !s)}
            className={`h-9 border rounded-lg flex items-center justify-center gap-1 ${
              showSkeleton ? 'bg-zinc-800 border-lime-404 text-lime-400' : 'bg-transparent border-zinc-805 text-zinc-500'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Skeleton</span>
          </button>

          <button 
            onClick={() => setShowHeatmap((h) => !h)}
            className={`h-9 border rounded-lg flex items-center justify-center gap-1 ${
              showHeatmap ? 'bg-zinc-800 border-orange-400/80 text-orange-400' : 'bg-transparent border-zinc-805 text-zinc-500'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Heatmap</span>
          </button>

          <button 
            onClick={() => setShowBarPath((b) => !b)}
            className={`h-9 border rounded-lg flex items-center justify-center gap-1 ${
              showBarPath ? 'bg-zinc-800 border-lime-404 text-lime-400' : 'bg-transparent border-zinc-805 text-zinc-500'
            }`}
          >
            <Heart className="w-3.5 h-3.5" />
            <span>Bar Path</span>
          </button>
        </div>

        {/* Row 3: Standard controls buttons */}
        <div className="flex items-center gap-2">
          {!isActive ? (
            <button 
              onClick={handleStartAnalysis}
              className="flex-1 h-11 bg-lime-400 hover:bg-lime-500 text-black font-black uppercase text-xs tracking-wider rounded-lg flex items-center justify-center gap-1.5 shadow-[0_4px_12px_rgba(204,255,0,0.15)] cursor-pointer"
            >
              <Play className="w-4 h-4 fill-black text-black" />
              <span>Start Analysis</span>
            </button>
          ) : (
            <>
              <button 
                onClick={handlePause}
                className="flex-1 h-11 bg-[#111111] hover:bg-zinc-900 border border-zinc-800 text-slate-200 font-extrabold uppercase text-xs tracking-wider rounded-lg flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Pause className="w-4 h-4 fill-white text-white" />
                <span>{isPaused ? 'Resume' : 'Pause'}</span>
              </button>

              <button 
                onClick={handleEndSet}
                className="flex-1 h-11 bg-red-650 hover:bg-red-700 text-white font-extrabold uppercase text-xs tracking-widest rounded-lg flex items-center justify-center gap-1.5 shadow-lg cursor-pointer"
              >
                <Square className="w-3.5 h-3.5 fill-white text-white" />
                <span>Compiler</span>
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
