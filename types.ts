
export interface FeatureCard {
  icon: string;
  title: string;
  description: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface StrategyRequest {
  candidateName: string;
  location: string;
  mainGoals: string;
  politicalCurrent: string;
}

export interface StrategyResponse {
  brief: string;
  keyPillars: string[];
  recommendedActions: string[];
}
