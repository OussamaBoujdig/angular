import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { AppLayoutComponent } from '../../../shared/components/app-layout/app-layout.component';

@Component({
  selector: 'app-project-detail',
  standalone: true,
  imports: [CommonModule, AppLayoutComponent],
  templateUrl: './project-detail.component.html',
  styleUrl: './project-detail.component.css'
})
export class ProjectDetailComponent implements OnInit {
  projectId = '';
  userRole: 'admin' = 'admin';
  
  project = {
    id: '',
    name: 'Tour Trinity',
    location: 'Paris 15e',
    manager: 'Jean Dupont',
    budget: '2.5M€',
    startDate: '01/01/2024',
    endDate: '31/12/2024',
    status: 'Active',
    description: 'Construction d\'une tour résidentielle moderne avec 150 appartements, espaces commerciaux et parking souterrain.',
    sitesCount: 3,
    completion: 65,
    daysRemaining: 120
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.projectId = this.route.snapshot.paramMap.get('id') || '';
    this.project.id = this.projectId;
    // TODO: Load real project data from service
  }

  goBack(): void {
    this.router.navigate(['/projects']);
  }

  getStatusClass(status: string): string {
    const statusMap: { [key: string]: string } = {
      'Active': 'status-active',
      'On Hold': 'status-on-hold',
      'Completed': 'status-completed'
    };
    return statusMap[status] || 'status-active';
  }
}



