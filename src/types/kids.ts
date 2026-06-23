export type KidsAgeGroup = 'young' | 'junior'; // young: 4-6, junior: 7-10

export interface KidProfile {
  name: string;
  age: number;
  avatar: string;
  score: number;
  completedScenarios: string[];
  iqMeters: {
    spatial: number;     // Environmental navigation
    mechanical: number;  // Physical problem-solving
    sensory: number;     // Auditory & pattern memory
    resourceful: number; // Quantitative balance & barter
    botanical: number;   // Categorization & classification
  };
}

export interface ScenarioStage {
  id: string;
  title: string;
  illustrationType: 'sun-shadow' | 'gears' | 'balance' | 'sounds' | 'leaves';
  prompt: string;
  audioPromptText: string;
  interactiveType: 'click-option' | 'drag-lever' | 'tap-sequence' | 'balance-scale' | 'classify-leaves';
  options?: {
    id: string;
    text: string;
    isCorrect: boolean;
    feedback: string;
    iqScoreBonus: number;
  }[];
  // Variables for complex interactions
  gameConfig?: any;
}

export interface KidScenario {
  id: string;
  title: string;
  discipline: 'health' | 'skills' | 'arts';
  category: string; // Dynamic categories specified by the user
  icon: string;
  description: string;
  ageGroup: KidsAgeGroup;
  themeColor: string;
  cognitiveFocus: string; // e.g. "Spatial Orientation & Environmental Navigation"
  recalibrationContrast: string; // e.g. "GPS dependency vs. Solar Navigation intelligence"
  stages: ScenarioStage[];
}

export interface BenchmarkCompare {
  metric: string;
  traditionalName: string; // e.g. "Block Design Test (WAIS)"
  traditionalFocus: string; // "Mechanical arrangement of plastic shapes"
  clpRecalibration: string; // "Resourceful application of physical leverage and gear alignment"
  todayRisk: string; // "Dopamine-driven swipe automation, zero patience"
  humanSkillTarget: string; // "Applied spatial mechanics, material gravity recognition"
  kidTargetAge: string;
}

export interface RuntimeTokens {
  bgAlabaster: string;
  bgSandstone: string;
  textCharcoal: string;
  accentForest: string;
  accentMoss: string;
  accentTerracotta: string;
  accentOchre: string;
  radiusMd: string;
  radiusBtn: string;
  animationSpeed: 'fast' | 'base' | 'slow';
}
