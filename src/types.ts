/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ScreenType =
  | 'SPLASH'
  | 'ONBOARDING'
  | 'LOGIN'
  | 'DASHBOARD'
  | 'EXERCISE_SELECT'
  | 'LIVE_AR'
  | 'SET_SUMMARY'
  | 'ANALYTICS'
  | 'ACCESSIBILITY'
  | 'PREMIUM'
  | 'B2B_EXPANSION';

export interface Exercise {
  id: string;
  name: string;
  category: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  targetedMuscles: string[];
  secondaryMuscles: string[];
  description: string;
  posePoints: string[]; // Points used in the AI overlay representation
  iconName: string;
}

export interface SetMetrics {
  totalReps: number;
  goodReps: number;
  formScore: number;
  rangeOfMotion: number; // percentage
  barPathStability: number; // percentage
  injuryRisk: 'Low' | 'Moderate' | 'High';
  mainIssue: string;
  recommendedCorrection: string;
}

export interface AnalyticsTrendPoint {
  day: string;
  squatScore: number;
  deadliftScore: number;
  benchScore: number;
}

export interface ImbalanceData {
  muscleGroup: string;
  leftSide: number; // percentage activation
  rightSide: number; // percentage activation
}
