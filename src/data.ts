/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Exercise, AnalyticsTrendPoint, ImbalanceData } from './types';

export const EXERCISES: Exercise[] = [
  {
    id: 'squat',
    name: 'Barbell Deep Squat',
    category: 'Lower Body',
    difficulty: 'Intermediate',
    targetedMuscles: ['Quadriceps', 'Gluteus Maximus', 'Hamstrings'],
    secondaryMuscles: ['Calves', 'Erectors (Lower Back)', 'Core'],
    description: 'A fundamental compound exercise focusing on deep hip hinge, knee stability, and vertical trunk posture.',
    posePoints: ['Left Shoulder', 'Right Shoulder', 'Left Hip', 'Right Hip', 'Left Knee', 'Right Knee', 'Left Ankle', 'Right Ankle'],
    iconName: 'Dumbbell'
  },
  {
    id: 'deadlift',
    name: 'Conventional Deadlift',
    category: 'Full Body / Posterior',
    difficulty: 'Advanced',
    targetedMuscles: ['Hamstrings', 'Glutes', 'Erector Spinae', 'Trapezis'],
    secondaryMuscles: ['Forearms', 'Lats', 'Core'],
    description: 'The ultimate test of posterior-chain power. Requires absolute neutral spine control and linear barbell path.',
    posePoints: ['Left Shoulder', 'Right Shoulder', 'Left Hip', 'Right Hip', 'Left Knee', 'Right Knee', 'Left Ankle', 'Right Ankle', 'Left Wrist', 'Right Wrist'],
    iconName: 'Workflow'
  },
  {
    id: 'bench_press',
    name: 'Barbell Bench Press',
    category: 'Upper Body Push',
    difficulty: 'Intermediate',
    targetedMuscles: ['Pectoralis Major', 'Anterior Deltoid', 'Triceps Brachii'],
    secondaryMuscles: ['Rotator Cuff', 'Lats (stabilization)'],
    description: 'The horizontal push benchmark. Focuses on symmetrical arm extension and stable glenohumeral joint tracking.',
    posePoints: ['Left Shoulder', 'Right Shoulder', 'Left Elbow', 'Right Elbow', 'Left Wrist', 'Right Wrist'],
    iconName: 'Activity'
  },
  {
    id: 'shoulder_press',
    name: 'Overhead Shoulder Press',
    category: 'Upper Body Push',
    difficulty: 'Beginner',
    targetedMuscles: ['Deltoids (Shoulders)', 'Triceps', 'Upper Trapezius'],
    secondaryMuscles: ['Serrated Anterior', 'Core (standing stability)'],
    description: 'Strict vertical press requiring solid core engagement to avoid lumbar hyperextension.',
    posePoints: ['Left Shoulder', 'Right Shoulder', 'Left Elbow', 'Right Elbow', 'Left Wrist', 'Right Wrist', 'Left Hip', 'Right Hip'],
    iconName: 'ArrowUpCircle'
  },
  {
    id: 'pull_up',
    name: 'Bodyweight Pull-Up',
    category: 'Upper Body Pull',
    difficulty: 'Intermediate',
    targetedMuscles: ['Latissimus Dorsi', 'Biceps Brachii', 'Middle Trapezius'],
    secondaryMuscles: ['Rhomboids', 'Brachialis', 'Core'],
    description: 'Vertical pulling exercise requiring full shoulder blade retraction and a vertical, stable core line.',
    posePoints: ['Left Shoulder', 'Right Shoulder', 'Left Elbow', 'Right Elbow', 'Left Wrist', 'Right Wrist', 'Core center'],
    iconName: 'TrendingUp'
  }
];

export interface OnboardingItem {
  title: string;
  tagline: string;
  description: string;
  visualType: 'pose' | 'barpath' | 'warning';
}

export const ONBOARDING_ITEMS: OnboardingItem[] = [
  {
    title: 'Real-Time AR Form Correction',
    tagline: 'Precision analysis at 60 FPS',
    description: 'MeFit traces 17 key joint points on your body to overlay dynamic real-time posture markers. No costly smart mirrors needed — just set up your tripod.',
    visualType: 'pose'
  },
  {
    title: 'Track Range of Motion & Bar Path',
    tagline: 'Visualize your barbell physics',
    description: 'See the absolute vertical linearity of your barbell path and precise depth indicators. Verify hip-crease depth below patella line on every squat.',
    visualType: 'barpath'
  },
  {
    title: 'Prevent Injury with AI Feedback',
    tagline: 'Biomechanics coach in your pocket',
    description: 'Get immediate visual alert cues when lower back rounding or knee valgus caving is detected. Stay safe, lift heavier, and avoid hospital checkups.',
    visualType: 'warning'
  }
];

export const ANALYTICS_TRENDS: AnalyticsTrendPoint[] = [
  { day: 'Mon', squatScore: 84, deadliftScore: 78, benchScore: 81 },
  { day: 'Tue', squatScore: 85, deadliftScore: 80, benchScore: 82 },
  { day: 'Wed', squatScore: 82, deadliftScore: 82, benchScore: 84 },
  { day: 'Thu', squatScore: 88, deadliftScore: 85, benchScore: 83 },
  { day: 'Fri', squatScore: 89, deadliftScore: 84, benchScore: 86 },
  { day: 'Sat', squatScore: 91, deadliftScore: 88, benchScore: 88 },
  { day: 'Sun', squatScore: 93, deadliftScore: 89, benchScore: 90 }
];

export const IMBALANCE_METRICS: ImbalanceData[] = [
  { muscleGroup: 'Quads (Knee Extension)', leftSide: 48, rightSide: 52 },
  { muscleGroup: 'Hamstrings (Hinge)', leftSide: 46, rightSide: 54 },
  { muscleGroup: 'Shoulders (Vertical Press)', leftSide: 51, rightSide: 49 },
  { muscleGroup: 'Chest (Horizontal Press)', leftSide: 45, rightSide: 55 },
  { muscleGroup: 'Lats (Pull-ups)', leftSide: 50, rightSide: 50 }
];

export const COMMERCIAL_B2B_TARGETS = [
  {
    title: 'Smart Gym Franchise Licensing',
    icon: 'House',
    tagline: 'API integrations for connected cardio & strength equipment.',
    details: 'Enables gym floor cameras to automatically sync workouts with user accounts, generating automated weekly progression emails and maximizing member retention by 18%.'
  },
  {
    title: 'Physical Therapy & Rehabilitation',
    icon: 'ShieldAlert',
    tagline: 'Direct-to-patient progress logging & compliance tracking.',
    details: 'Physical therapists assign specific rehab squat angles and receive tamper-proof range-of-motion dashboards. Promotes accurate movement execution outside the clinic.'
  },
  {
    title: 'School Sports & Professional Teams',
    icon: 'Users',
    tagline: 'Centralized squad biomechanics & roster load monitoring.',
    details: 'Enables coaches to scan weightrooms with simple cameras. Group analytics highlight squad-wide fatigue in seconds, reducing preseason hamstring pull risk significantly.'
  },
  {
    title: 'Remote Tele-Rehab Integrations',
    icon: 'Heart',
    tagline: 'Insurance-compliant digital exercise logs with verifiable metrics.',
    details: 'Empowers insurance providers to objectively audit home rehabilitation milestones, decreasing claims processing overhead while rewarding active lifestyle compliance.'
  }
];
