import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AppLayoutComponent } from '../../../shared/components/app-layout/app-layout.component';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, AppLayoutComponent],
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.css'
})
export class AdminDashboardComponent {
  // KPIs
  totalProjects = 128;
  totalSites = 34;
  activeManagers = 16;
  todayAlerts = 5;

  // Statistics
  stats = {
    activeProjects: 45,
    onHoldProjects: 12,
    completedProjects: 71,
    highRiskSites: 8,
    mediumRiskSites: 15,
    lowRiskSites: 11
  };

  // Recent non-conformities
  nonConformities = [
    {
      id: 1,
      icon: 'engineering',
      title: 'No Helmet Detected',
      subtitle: 'Site A / Project Phoenix',
      time: '10:45 AM',
      severity: 'high',
      site: 'Site Alpha',
      manager: 'Jean Dupont'
    },
    {
      id: 2,
      icon: 'warning',
      title: 'No Vest Detected',
      subtitle: 'Site C / Skyscraper Initiative',
      time: '10:42 AM',
      severity: 'medium',
      site: 'Site Beta',
      manager: 'Marie Martin'
    },
    {
      id: 3,
      icon: 'warning',
      title: 'Proximity Breach',
      subtitle: 'Site B / Metro Tunnel',
      time: '09:15 AM',
      severity: 'medium',
      site: 'Site Gamma',
      manager: 'Pierre Bernard'
    },
    {
      id: 4,
      icon: 'engineering',
      title: 'Unsafe Scaffolding',
      subtitle: 'Site D / Tower Construction',
      time: 'Hier 16:30',
      severity: 'high',
      site: 'Site Delta',
      manager: 'Sophie Leroy'
    }
  ];

  // Top managers
  topManagers = [
    { name: 'Jean Dupont', projects: 8, sites: 15, compliance: 94, avatar: 'JD' },
    { name: 'Marie Martin', projects: 6, sites: 12, compliance: 92, avatar: 'MM' },
    { name: 'Pierre Bernard', projects: 5, sites: 10, compliance: 89, avatar: 'PB' },
    { name: 'Sophie Leroy', projects: 7, sites: 14, compliance: 91, avatar: 'SL' }
  ];

  constructor(private router: Router) {}

  navigate(route: string): void {
    this.router.navigate([route]);
  }

  getSeverityColor(severity: string): string {
    return severity === 'high' ? 'text-red-600' : 'text-orange-600';
  }

  getSeverityBgColor(severity: string): string {
    return severity === 'high' ? 'bg-red-100' : 'bg-orange-100';
  }
}
