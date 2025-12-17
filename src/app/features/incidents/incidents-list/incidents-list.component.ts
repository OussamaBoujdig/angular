import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AppLayoutComponent } from '../../../shared/components/app-layout/app-layout.component';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-incidents-list',
  standalone: true,
  imports: [CommonModule, RouterLink, AppLayoutComponent, FormsModule],
  templateUrl: './incidents-list.component.html',
  styleUrl: './incidents-list.component.css'
})
export class IncidentsListComponent {
  selectedFilter = 'all';
  
  incidents = [
    {
      id: '1',
      title: 'Chute d\'équipement',
      description: 'Chute d\'un marteau depuis le 3ème étage',
      site: 'Site Alpha',
      location: 'Zone C - Bâtiment principal',
      date: 'Aujourd\'hui 10:30',
      reportedBy: 'Jean Dupont',
      severity: 'high',
      status: 'open',
      affectedWorkers: 0,
      witnesses: 3
    },
    {
      id: '2',
      title: 'Absence d\'EPI détectée',
      description: '2 ouvriers travaillant sans casque de sécurité',
      site: 'Site Beta',
      location: 'Zone A - Parking',
      date: 'Hier 14:20',
      reportedBy: 'Marie Martin',
      severity: 'medium',
      status: 'investigating',
      affectedWorkers: 2,
      witnesses: 1
    },
    {
      id: '3',
      title: 'Glissade sur surface humide',
      description: 'Un ouvrier a glissé sur une surface mouillée',
      site: 'Site Gamma',
      location: 'Zone B - Sous-sol',
      date: 'Il y a 2 jours',
      reportedBy: 'Pierre Bernard',
      severity: 'low',
      status: 'resolved',
      affectedWorkers: 1,
      witnesses: 2
    },
    {
      id: '4',
      title: 'Fuite de gaz détectée',
      description: 'Petite fuite de gaz sur canalisation',
      site: 'Site Alpha',
      location: 'Zone D - Chaufferie',
      date: 'Il y a 3 jours',
      reportedBy: 'Sophie Leroy',
      severity: 'high',
      status: 'resolved',
      affectedWorkers: 0,
      witnesses: 1
    }
  ];

  constructor(private router: Router) {}

  get filteredIncidents() {
    if (this.selectedFilter === 'all') return this.incidents;
    if (this.selectedFilter === 'open') return this.incidents.filter(i => i.status === 'open');
    if (this.selectedFilter === 'investigating') return this.incidents.filter(i => i.status === 'investigating');
    if (this.selectedFilter === 'resolved') return this.incidents.filter(i => i.status === 'resolved');
    return this.incidents;
  }

  get openIncidentsCount(): number {
    return this.incidents.filter(i => i.status === 'open').length;
  }

  get investigatingIncidentsCount(): number {
    return this.incidents.filter(i => i.status === 'investigating').length;
  }

  get resolvedIncidentsCount(): number {
    return this.incidents.filter(i => i.status === 'resolved').length;
  }

  getSeverityClass(severity: string): string {
    const classes = {
      'high': 'severity-high',
      'medium': 'severity-medium',
      'low': 'severity-low'
    };
    return classes[severity as keyof typeof classes] || '';
  }

  getSeverityLabel(severity: string): string {
    const labels = {
      'high': 'Critique',
      'medium': 'Moyen',
      'low': 'Faible'
    };
    return labels[severity as keyof typeof labels] || severity;
  }

  getStatusClass(status: string): string {
    const classes = {
      'open': 'status-open',
      'investigating': 'status-investigating',
      'resolved': 'status-resolved'
    };
    return classes[status as keyof typeof classes] || '';
  }

  getStatusLabel(status: string): string {
    const labels = {
      'open': 'Ouvert',
      'investigating': 'En cours',
      'resolved': 'Résolu'
    };
    return labels[status as keyof typeof labels] || status;
  }
}
