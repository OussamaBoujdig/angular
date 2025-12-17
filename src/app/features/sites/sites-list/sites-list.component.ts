import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';
import { AppLayoutComponent } from '../../../shared/components/app-layout/app-layout.component';

@Component({
  selector: 'app-sites-list',
  standalone: true,
  imports: [CommonModule, RouterLink, AppLayoutComponent],
  templateUrl: './sites-list.component.html',
  styleUrl: './sites-list.component.css'
})
export class SitesListComponent {
  title = 'Sites';
  backRoute = '/admin-dashboard';
  isAdmin = true;

  sites = [
    { 
      id: '1', 
      name: 'Site Alpha', 
      location: 'Paris 15e', 
      risk: 'high',
      riskScore: 75,
      workers: 25,
      completion: 65,
      project: 'Projet Grand Paris',
      manager: 'Jean Dupont',
      lastUpdate: 'Il y a 2h'
    },
    { 
      id: '2', 
      name: 'Site Beta', 
      location: 'Clichy', 
      risk: 'low',
      riskScore: 30,
      workers: 15,
      completion: 80,
      project: 'Tour Trinity',
      manager: 'Marie Martin',
      lastUpdate: 'Il y a 5h'
    },
    { 
      id: '3', 
      name: 'Site Gamma', 
      location: 'La Défense', 
      risk: 'medium',
      riskScore: 55,
      workers: 30,
      completion: 45,
      project: 'Metro Ligne 15',
      manager: 'Pierre Bernard',
      lastUpdate: 'Hier'
    },
  ];

  constructor(
    private router: Router,
    private route: ActivatedRoute
  ) {
    // Get query params
    this.route.queryParams.subscribe(params => {
      if (params['title']) this.title = params['title'];
      if (params['backRoute']) this.backRoute = params['backRoute'];
      if (params['isAdmin']) this.isAdmin = params['isAdmin'] === 'true';
    });
  }

  goBack(): void {
    this.router.navigate([this.backRoute]);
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
}
