export type RiskLevel = 'high' | 'medium' | 'low';

export interface ObservationInput {
  workers: number;
  epiCompliance: number; // pourcentage 0-100
  temperature: number; // °C
  hasHeightWork: boolean;
  hydrationInterval: number; // minutes entre pauses
  crowdDensity: 'low' | 'medium' | 'high';
}

export interface RiskFactor {
  icon: string;
  title: string;
  description: string;
  severity: RiskLevel;
}

export interface Recommendation {
  text: string;
  priority: RiskLevel;
}

export interface AiAnalysis {
  riskScore: number; // 0 - 100 (plus haut = plus de risque)
  riskLevel: 'Élevé' | 'Moyen' | 'Faible';
  riskColor: RiskLevel;
  analysisDate: Date;
  factors: RiskFactor[];
  recommendations: Recommendation[];
}

