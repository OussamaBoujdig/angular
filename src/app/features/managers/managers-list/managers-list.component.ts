import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AppLayoutComponent } from '../../../shared/components/app-layout/app-layout.component';

@Component({
  selector: 'app-managers-list',
  standalone: true,
  imports: [CommonModule, RouterLink, AppLayoutComponent],
  templateUrl: './managers-list.component.html',
  styleUrl: './managers-list.component.css'
})
export class ManagersListComponent {
  managers = [
    { 
      id: '1', 
      name: 'Jean Dupont', 
      email: 'jean.dupont@safesite.ai',
      projects: 8, 
      sites: 15,
      compliance: 94,
      status: 'active',
      avatar: 'JD',
      phone: '+33 6 12 34 56 78'
    },
    { 
      id: '2', 
      name: 'Marie Martin', 
      email: 'marie.martin@safesite.ai',
      projects: 6, 
      sites: 12,
      compliance: 92,
      status: 'active',
      avatar: 'MM',
      phone: '+33 6 23 45 67 89'
    },
    { 
      id: '3', 
      name: 'Pierre Bernard', 
      email: 'pierre.bernard@safesite.ai',
      projects: 5, 
      sites: 10,
      compliance: 89,
      status: 'active',
      avatar: 'PB',
      phone: '+33 6 34 56 78 90'
    },
    { 
      id: '4', 
      name: 'Sophie Leroy', 
      email: 'sophie.leroy@safesite.ai',
      projects: 7, 
      sites: 14,
      compliance: 91,
      status: 'active',
      avatar: 'SL',
      phone: '+33 6 45 67 89 01'
    }
  ];

  constructor(private router: Router) {}

  getStatusColor(status: string): string {
    return status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700';
  }

  getComplianceColor(compliance: number | undefined): string {
    if (!compliance) return 'text-gray-600';
    if (compliance >= 90) return 'text-green-600';
    if (compliance >= 80) return 'text-orange-600';
    return 'text-red-600';
  }
}
