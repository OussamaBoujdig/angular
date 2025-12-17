import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { AppLayoutComponent } from '../../../shared/components/app-layout/app-layout.component';

@Component({
  selector: 'app-site-detail',
  standalone: true,
  imports: [CommonModule, AppLayoutComponent],
  templateUrl: './site-detail.component.html',
  styleUrl: './site-detail.component.css'
})
export class SiteDetailComponent implements OnInit {
  siteId = '';
  
  site = {
    id: '',
    name: 'Site Alpha',
    location: 'Paris 15e',
    risk: 'high',
    riskScore: 75,
    workers: 25,
    completion: 65,
    project: 'Projet Grand Paris',
    manager: 'Jean Dupont',
    area: 5000,
    startDate: '01/03/2024',
    observations: 12,
    incidents: 3,
    compliance: 87,
    recentActivities: [
      {
        id: '1',
        type: 'observation',
        title: 'Nouvelle observation de sécurité enregistrée',
        time: 'Il y a 2 heures'
      },
      {
        id: '2',
        type: 'incident',
        title: 'Incident mineur signalé - Zone A',
        time: 'Il y a 5 heures'
      },
      {
        id: '3',
        type: 'check',
        title: 'Inspection de sécurité complétée',
        time: 'Hier'
      },
      {
        id: '4',
        type: 'observation',
        title: 'Rapport hebdomadaire généré',
        time: 'Il y a 2 jours'
      }
    ]
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.siteId = this.route.snapshot.paramMap.get('id') || '';
    this.site.id = this.siteId;
    // TODO: Load real site data from service
  }

  goBack(): void {
    this.router.navigate(['/sites']);
  }

  getRiskClass(risk: string): string {
    const classes = {
      'high': 'risk-high',
      'medium': 'risk-medium',
      'low': 'risk-low'
    };
    return classes[risk as keyof typeof classes] || '';
  }

  getRiskLabel(risk: string): string {
    const labels = {
      'high': 'Élevé',
      'medium': 'Moyen',
      'low': 'Faible'
    };
    return labels[risk as keyof typeof labels] || risk;
  }

  getRiskScoreColor(score: number): string {
    if (score >= 70) return 'text-red-600';
    if (score >= 40) return 'text-orange-600';
    return 'text-green-600';
  }

  getActivityIconClass(type: string): string {
    const classes = {
      'observation': 'activity-observation',
      'incident': 'activity-incident',
      'check': 'activity-check'
    };
    return classes[type as keyof typeof classes] || 'activity-observation';
  }
}



