import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { AppLayoutComponent } from '../../../shared/components/app-layout/app-layout.component';

@Component({
  selector: 'app-manager-detail',
  standalone: true,
  imports: [CommonModule, AppLayoutComponent],
  templateUrl: './manager-detail.component.html',
  styleUrl: './manager-detail.component.css'
})
export class ManagerDetailComponent implements OnInit {
  managerId = '';
  userRole: 'admin' = 'admin';
  
  manager = {
    id: '',
    name: 'Jean Dupont',
    email: 'jean.dupont@safesite.ai',
    phone: '+33 6 12 34 56 78',
    specialty: 'Génie Civil',
    experience: 15,
    hireDate: '01/01/2020',
    activeProjects: 3,
    compliance: 94,
    certifications: 'Certification CSCS, Formation CACES R489, Habilitation électrique B2V, Formation SST',
    totalProjects: 8,
    totalSites: 15,
    completedProjects: 5,
    recentProjects: [
      {
        id: '1',
        name: 'Tour Trinity',
        location: 'Paris 15e',
        status: 'Active',
        completion: 65
      },
      {
        id: '2',
        name: 'Metro Ligne 15',
        location: 'La Défense',
        status: 'Active',
        completion: 45
      },
      {
        id: '3',
        name: 'Rénovation Gare',
        location: 'Lyon Part-Dieu',
        status: 'Completed',
        completion: 100
      }
    ]
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.managerId = this.route.snapshot.paramMap.get('id') || '';
    this.manager.id = this.managerId;
    // TODO: Load real manager data from service
  }

  goBack(): void {
    this.router.navigate(['/managers']);
  }

  getComplianceColor(compliance: number): string {
    if (compliance >= 90) return 'text-green-600';
    if (compliance >= 80) return 'text-orange-600';
    return 'text-red-600';
  }

  getStatusClass(status: string): string {
    const statusMap: { [key: string]: string } = {
      'Active': 'status-active',
      'Completed': 'status-completed'
    };
    return statusMap[status] || 'status-active';
  }
}



