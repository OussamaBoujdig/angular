import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AppLayoutComponent } from '../../../shared/components/app-layout/app-layout.component';
import { AiAnalysis, RiskFactor } from '../../../core/models/ai.model';
import { AiService } from '../../../core/services/ai.service';

@Component({
  selector: 'app-ai-result',
  standalone: true,
  imports: [CommonModule, AppLayoutComponent],
  templateUrl: './ai-result.component.html',
  styleUrl: './ai-result.component.css'
})
export class AiResultComponent implements OnInit {
  analysis: AiAnalysis | null = null;
  fallbackDate = new Date();
  circumference = 2 * Math.PI * 90; // radius = 90
  strokeDashoffset = 0;

  constructor(
    private router: Router,
    private aiService: AiService
  ) {}

  ngOnInit(): void {
    this.ensureAnalysis();
    this.calculateStrokeDashoffset();
  }

  calculateStrokeDashoffset(): void {
    const progress = (this.analysis?.riskScore ?? 0) / 100;
    this.strokeDashoffset = this.circumference - (progress * this.circumference);
  }

  getSeverityClass(severity: string): string {
    const classes = {
      'high': 'severity-high',
      'medium': 'severity-medium',
      'low': 'severity-low'
    };
    return classes[severity as keyof typeof classes] || '';
  }

  private ensureAnalysis(): void {
    const current = this.aiService.analysis();
    if (!current) {
      this.analysis = this.aiService.useFallbackAnalysis();
    } else {
      this.analysis = current;
    }
  }

  goToDashboard(): void {
    this.router.navigate(['/dashboard']);
  }

  downloadReport(): void {
    alert('Téléchargement du rapport d\'analyse...');
  }
}
