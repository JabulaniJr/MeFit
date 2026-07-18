/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ScreenType, Exercise, SetMetrics } from './types';
import { EXERCISES } from './data';

// Component Imports
import PhoneFrame from './components/PhoneFrame';
import SplashScreen from './components/SplashScreen';
import OnboardingScreen from './components/OnboardingScreen';
import LoginScreen from './components/LoginScreen';
import HomeDashboard from './components/HomeDashboard';
import ExerciseSelection from './components/ExerciseSelection';
import LiveCameraScreen from './components/LiveCameraScreen';
import SetSummary from './components/SetSummary';
import PerformanceAnalytics from './components/PerformanceAnalytics';
import AccessibilityScreen from './components/AccessibilityScreen';
import PremiumScreen from './components/PremiumScreen';
import B2BExpansion from './components/B2BExpansion';
import PitchTourPanel from './components/PitchTourPanel';

import { Play, Sparkles, ChevronRight, RefreshCw, X, Award } from 'lucide-react';

export default function App() {
  // Mobile app navigation state
  const [currentScreen, setCurrentScreen] = useState<ScreenType>('SPLASH');
  const [selectedExercise, setSelectedExercise] = useState<Exercise>(EXERCISES[0]);
  const [isVisualCoachingOn, setIsVisualCoachingOn] = useState(false);

  // Set-summary diagnostics parameters
  const [setMetrics, setSetMetrics] = useState<SetMetrics>({
    totalReps: 8,
    goodReps: 6,
    formScore: 82,
    rangeOfMotion: 92,
    barPathStability: 78,
    injuryRisk: 'Moderate',
    mainIssue: 'Bilateral knee valgus (caving inward) on ascent during reps 4 and 7.',
    recommendedCorrection: 'Widen stance slightly and actively push knees outward during ascent.'
  });

  // Pitch tour sync step (co-aligns with Side Panel)
  const [pitchStep, setPitchStep] = useState(1);
  const [isAppPitchFlowActive, setIsAppPitchFlowActive] = useState(false);

  // Reset demo sequence to start
  const handleResetDemo = () => {
    setCurrentScreen('SPLASH');
    setPitchStep(1);
    setIsAppPitchFlowActive(false);
  };

  // Launch Internal Pitch Wizard
  const handleStartPitchFlow = () => {
    setIsAppPitchFlowActive(true);
    setCurrentScreen('DASHBOARD');
    setPitchStep(2);
  };

  const handleNextPitchStep = () => {
    if (pitchStep === 2) {
      // Move to selection
      setCurrentScreen('EXERCISE_SELECT');
      setPitchStep(3);
    } else if (pitchStep === 3) {
      // Auto-select squat, move to live camera
      const squatEx = EXERCISES.find((ex) => ex.id === 'squat') || EXERCISES[0];
      setSelectedExercise(squatEx);
      setCurrentScreen('LIVE_AR');
      setPitchStep(4);
    } else if (pitchStep === 4) {
      // Compile mock metrics representing a detailed set summary to display
      setSetMetrics({
        totalReps: 8,
        goodReps: 6,
        formScore: 82,
        rangeOfMotion: 91,
        barPathStability: 78,
        injuryRisk: 'Moderate',
        mainIssue: 'Knee valgus (knees caving inward) detected during reps 4 and 7 concentric drive.',
        recommendedCorrection: 'Prerequistite warmups: push outward against a heavy resistance knee band.'
      });
      setCurrentScreen('SET_SUMMARY');
      setPitchStep(5);
    } else if (pitchStep === 5) {
      // Move to Premium Subscriptions
      setCurrentScreen('PREMIUM');
    }
  };

  // Handle live form ending metrics
  const handleLiveEndSet = (
    totalReps: number, 
    goodReps: number, 
    formScore: number, 
    finalMetrics: any
  ) => {
    setSetMetrics({
      totalReps: finalMetrics.totalReps,
      goodReps: finalMetrics.goodReps,
      formScore: finalMetrics.formScore,
      rangeOfMotion: finalMetrics.rangeOfMotion,
      barPathStability: finalMetrics.barPathStability,
      injuryRisk: finalMetrics.injuryRisk,
      mainIssue: finalMetrics.mainIssue,
      recommendedCorrection: finalMetrics.recommendedCorrection
    });
    setCurrentScreen('SET_SUMMARY');
    if (isAppPitchFlowActive) {
      setPitchStep(5);
    }
  };

  // Custom Navigation Helper that automatically keeps the Pitch Step in sync if on tour!
  const handleScreenNavigation = (screen: ScreenType, extraData?: any) => {
    if (screen === 'LIVE_AR' && extraData) {
      setSelectedExercise(extraData);
    }
    setCurrentScreen(screen);

    // Sync corresponding pitch sidebar numbers
    if (screen === 'SPLASH' || screen === 'ONBOARDING') setPitchStep(1);
    else if (screen === 'DASHBOARD') setPitchStep(2);
    else if (screen === 'EXERCISE_SELECT') setPitchStep(3);
    else if (screen === 'LIVE_AR') setPitchStep(4);
    else if (screen === 'SET_SUMMARY') setPitchStep(5);
  };

  // Screen Router View
  const renderScreen = () => {
    switch (currentScreen) {
      case 'SPLASH':
        return (
          <SplashScreen 
            onComplete={() => handleScreenNavigation('ONBOARDING')} 
          />
        );
      case 'ONBOARDING':
        return (
          <OnboardingScreen 
            onComplete={() => handleScreenNavigation('LOGIN')} 
          />
        );
      case 'LOGIN':
        return (
          <LoginScreen 
            onLoginSuccess={() => handleScreenNavigation('DASHBOARD')} 
          />
        );
      case 'DASHBOARD':
        return (
          <HomeDashboard 
            onNavigate={(scr) => handleScreenNavigation(scr)} 
            injuryRiskLevel={setMetrics.injuryRisk === 'High' ? 'Moderate' : 'Low'}
            recentMovementScore={setMetrics.formScore}
          />
        );
      case 'EXERCISE_SELECT':
        return (
          <ExerciseSelection 
            onSelect={(ex) => handleScreenNavigation('LIVE_AR', ex)}
            onBack={() => handleScreenNavigation('DASHBOARD')}
          />
        );
      case 'LIVE_AR':
        return (
          <LiveCameraScreen 
            exercise={selectedExercise}
            onEndSet={handleLiveEndSet}
            onBack={() => handleScreenNavigation('EXERCISE_SELECT')}
            isAccessibilityOn={isVisualCoachingOn}
          />
        );
      case 'SET_SUMMARY':
        return (
          <SetSummary 
            exerciseName={selectedExercise.name}
            reps={setMetrics.totalReps}
            goodReps={setMetrics.goodReps}
            formScore={setMetrics.formScore}
            metrics={setMetrics}
            onBackToDashboard={() => handleScreenNavigation('DASHBOARD')}
            onRetry={() => handleScreenNavigation('LIVE_AR', selectedExercise)}
          />
        );
      case 'ANALYTICS':
        return (
          <PerformanceAnalytics 
            onBack={() => handleScreenNavigation('DASHBOARD')} 
          />
        );
      case 'ACCESSIBILITY':
        return (
          <AccessibilityScreen 
            onBack={() => handleScreenNavigation('DASHBOARD')} 
            isVisualCoachingOn={isVisualCoachingOn}
            onToggleVisualCoaching={setIsVisualCoachingOn}
          />
        );
      case 'PREMIUM':
        return (
          <PremiumScreen 
            onBack={() => handleScreenNavigation('DASHBOARD')} 
          />
        );
      case 'B2B_EXPANSION':
        return (
          <B2BExpansion 
            onBack={() => handleScreenNavigation('DASHBOARD')} 
          />
        );
      default:
        return (
          <div className="flex-1 flex items-center justify-center p-6 text-center text-slate-400 font-mono text-xs">
            Unknown Screen Route
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-slate-100 font-sans flex flex-col justify-between items-center relative select-none tech-grid">
      
      {/* Background neon lime subtle accent glow */}
      <div className="absolute top-0 inset-x-0 h-[450px] bg-gradient-to-b from-lime-400/5 to-transparent blur-3xl pointer-events-none" />

      {/* Main desktop split layout */}
      <div className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-8 py-3 flex flex-col lg:flex-row items-center lg:items-start justify-center gap-8 lg:gap-14 my-auto">
        
        {/* Left Side: Tactile Smartphone Frame viewport */}
        <div className="flex flex-col items-center gap-3 w-full max-w-[390px] relative">
          
          {/* Quick instructions indicator */}
          <div className="absolute -top-3 left-4 bg-[#a3e635] text-black text-[9px] font-mono font-extrabold px-2.5 py-0.5 rounded-full z-40 uppercase shadow-[0_4px_10px_rgba(163,230,53,0.3)] animate-pulse">
            MeFit SportApp Simulator
          </div>

          <PhoneFrame 
            onHomePress={() => handleScreenNavigation('DASHBOARD')} 
            isAccessibilityOn={isVisualCoachingOn}
          >
            {/* IN-APP FLOATING DEMO CONTROLLER HUD WIZARD (Runs inside smartphone screen on any step!) */}
            {isAppPitchFlowActive && (
              <div className="absolute top-12 left-3 right-3 bg-slate-900/90 border border-lime-500/30 rounded-xl p-2 z-50 shadow-2xl flex items-center justify-between backdrop-blur-md">
                <div className="flex items-center gap-1.5 min-w-0">
                  <div className="w-5 h-5 rounded-md bg-lime-400 flex items-center justify-center font-black text-[10px] text-black">
                    {pitchStep}
                  </div>
                  <div className="min-w-0">
                    <span className="text-[7.5px] uppercase font-mono tracking-wider text-slate-400 block leading-none">PITCH TOUR DECK</span>
                    <span className="text-[10.5px] font-bold text-white truncate block leading-tight mt-0.5">
                      {pitchStep === 2 && 'Step 2: CNS Dashboard'}
                      {pitchStep === 3 && 'Step 3: Choose Workout'}
                      {pitchStep === 4 && 'Step 4: AI Posture overlay'}
                      {pitchStep === 5 && 'Step 5: Review summary report'}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0 ml-1">
                  <button 
                    onClick={handleNextPitchStep}
                    className="h-7 px-2.5 rounded-lg bg-lime-400 hover:bg-lime-500 font-extrabold font-mono text-[9.5px] text-black uppercase tracking-wider flex items-center gap-0.5 active:scale-95 transition-all cursor-pointer"
                  >
                    <span>{pitchStep === 5 ? 'Done' : 'Next'}</span>
                    <ChevronRight className="w-3.5 h-3.5 text-black" />
                  </button>

                  <button 
                    onClick={() => setIsAppPitchFlowActive(false)}
                    className="w-7 h-7 bg-zinc-950 border border-zinc-800 rounded-lg flex items-center justify-center text-slate-400 hover:text-white"
                    title="Exit demo tour"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}

            {renderScreen()}
          </PhoneFrame>

          {/* Quick Reset & Launch Tour Button for small device users who cannot see the Sidebar companion */}
          <div className="flex items-center gap-2.5 w-full">
            <button 
              onClick={handleResetDemo}
              className="flex-1 h-9 bg-zinc-900 border border-zinc-850 hover:bg-zinc-800 rounded-xl text-[10px] font-mono font-bold text-slate-300 flex items-center justify-center gap-1 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5 text-cyan-400" />
              <span>Reset Bootup</span>
            </button>

            {!isAppPitchFlowActive && (
              <button 
                onClick={handleStartPitchFlow}
                className="flex-2 h-9 bg-lime-400 hover:bg-lime-500 text-black font-extrabold text-[10px] tracking-wider uppercase rounded-xl flex items-center justify-center gap-1 px-3 shadow-[0_4px_12px_rgba(163,230,53,0.2)] cursor-pointer"
              >
                <Play className="w-3 h-3 fill-black text-black" />
                <span>Pitch Demo Flow</span>
              </button>
            )}
          </div>
        </div>

        {/* Right Side: Interactive Startup Pitch Slide deck (Hidden on screen < lg) */}
        <div className="hidden lg:flex flex-col gap-4 self-stretch">
          <PitchTourPanel 
            currentStep={pitchStep}
            onSetStep={setPitchStep}
            onNavigateScreen={handleScreenNavigation}
          />
        </div>

      </div>

      {/* Footer copyright */}
      <footer className="w-full text-center py-2 text-[9.5px] font-mono text-zinc-650 opacity-50 z-10 select-none">
        MeFit Pitching Demonstration MVP • Selangor, Malaysia • © 2026. All rights global.
      </footer>
    </div>
  );
}
