import { Injectable, signal } from '@angular/core';
import { AiAnalysis, ObservationInput, Recommendation, RiskFactor, RiskLevel } from '../models/ai.model';

@Injectable({
  providedIn: 'root'
})
export class AiService {
  private latestAnalysis = signal<AiAnalysis | null>(null);

  get analysis() {
    return this.latestAnalysis.asReadonly();
  }

  analyzeObservation(input: ObservationInput): AiAnalysis {
    const riskScore = this.calculateRiskScore(input);
    const riskColor = this.getRiskColor(riskScore);
    const riskLevel = this.getRiskLevel(riskScore);

    const analysis: AiAnalysis = {
      riskScore,
      riskLevel,
      riskColor,
      analysisDate: new Date(),
      factors: this.buildFactors(input),
      recommendations: this.buildRecommendations(input)
    };

    this.latestAnalysis.set(analysis);
    return analysis;
  }

  useFallbackAnalysis(): AiAnalysis {
    const fallbackInput: ObservationInput = {
      workers: 15,
      epiCompliance: 72,
      temperature: 42,
      hasHeightWork: true,
      hydrationInterval: 30,
      crowdDensity: 'high'
    };

    return this.analyzeObservation(fallbackInput);
  }

  private calculateRiskScore(input: ObservationInput): number {
    const epiRisk = (100 - input.epiCompliance) * 0.35; // manque d'EPI
    const heatRisk = Math.max(0, input.temperature - 32) * 1.15; // seuil confort ~32°C
    const workerRisk = Math.max(0, input.workers - 10) * 1.1; // densité
    const heightRisk = input.hasHeightWork ? 12 : 0; // travail en hauteur
    const hydrationRisk = Math.max(0, input.hydrationInterval - 20) * 0.6; // pauses espacées
    const densityRisk = {
      low: 4,
      medium: 10,
      high: 16
    }[input.crowdDensity];

    const score = epiRisk + heatRisk + workerRisk + heightRisk + hydrationRisk + densityRisk;
    return Math.min(Math.round(score), 100);
  }

  private buildFactors(input: ObservationInput): RiskFactor[] {
    const factors: RiskFactor[] = [
      {
        icon: 'engineering',
        title: 'Conformité EPI',
        description: `Conformité à ${input.epiCompliance}% (objectif ≥ 90%)`,
        severity: this.epiSeverity(input.epiCompliance)
      },
      {
        icon: 'thermostat',
        title: 'Conditions Météorologiques',
        description: `Température relevée ${input.temperature}°C (seuil 32°C)`,
        severity: this.temperatureSeverity(input.temperature)
      },
      {
        icon: 'construction',
        title: 'Travaux en Hauteur',
        description: input.hasHeightWork
          ? 'Travail en hauteur détecté : harnais et lignes de vie obligatoires'
          : 'Aucun travail en hauteur critique signalé',
        severity: input.hasHeightWork ? 'high' : 'low'
      },
      {
        icon: 'groups',
        title: 'Densité de Personnel',
        description: `${input.workers} personnes présentes (${this.describeCrowd(input.crowdDensity)})`,
        severity: this.crowdSeverity(input.workers, input.crowdDensity)
      },
      {
        icon: 'local_drink',
        title: 'Hydratation & Pauses',
        description: `Pause hydratation toutes les ${input.hydrationInterval} min`,
        severity: this.hydrationSeverity(input.hydrationInterval)
      }
    ];

    return factors;
  }

  private buildRecommendations(input: ObservationInput): Recommendation[] {
    const recs: Recommendation[] = [];

    if (input.epiCompliance < 90) {
      recs.push({
        text: 'Rappel immédiat sur le port des EPI à toutes les équipes.',
        priority: input.epiCompliance < 75 ? 'high' : 'medium'
      });
    }

    if (input.temperature >= 35) {
      recs.push({
        text: 'Renforcer les pauses hydratation et prévoir des zones ombragées.',
        priority: input.temperature >= 40 ? 'high' : 'medium'
      });
    }

    if (input.hasHeightWork) {
      recs.push({
        text: 'Vérifier harnais, lignes de vie et point d\'ancrage avant chaque intervention.',
        priority: 'high'
      });
    }

    if (input.workers > 14 || input.crowdDensity === 'high') {
      recs.push({
        text: 'Limiter la co-activité et élargir les zones de travail pour réduire la densité.',
        priority: 'medium'
      });
    }

    if (input.hydrationInterval > 25) {
      recs.push({
        text: 'Réduire l\'intervalle des pauses hydratation à 20 minutes maximum.',
        priority: 'medium'
      });
    }

    if (!recs.length) {
      recs.push({
        text: 'Maintenir les mesures actuelles et poursuivre la surveillance active.',
        priority: 'low'
      });
    }

    return recs.slice(0, 5);
  }

  private epiSeverity(compliance: number): RiskLevel {
    if (compliance < 75) return 'high';
    if (compliance < 90) return 'medium';
    return 'low';
  }

  private temperatureSeverity(temp: number): RiskLevel {
    if (temp >= 40) return 'high';
    if (temp >= 32) return 'medium';
    return 'low';
  }

  private crowdSeverity(workers: number, density: ObservationInput['crowdDensity']): RiskLevel {
    if (workers > 18 || density === 'high') return 'high';
    if (workers > 12 || density === 'medium') return 'medium';
    return 'low';
  }

  private hydrationSeverity(interval: number): RiskLevel {
    if (interval > 30) return 'high';
    if (interval > 22) return 'medium';
    return 'low';
  }

  private getRiskColor(score: number): RiskLevel {
    if (score >= 70) return 'high';
    if (score >= 40) return 'medium';
    return 'low';
  }

  private getRiskLevel(score: number): AiAnalysis['riskLevel'] {
    if (score >= 70) return 'Élevé';
    if (score >= 40) return 'Moyen';
    return 'Faible';
  }

  private describeCrowd(crowd: ObservationInput['crowdDensity']): string {
    switch (crowd) {
      case 'high':
        return 'zone très dense';
      case 'medium':
        return 'activité soutenue';
      default:
        return 'activité normale';
    }
  }
}

