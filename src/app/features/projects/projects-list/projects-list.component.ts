import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AppLayoutComponent } from '../../../shared/components/app-layout/app-layout.component';

@Component({
  selector: 'app-projects-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, AppLayoutComponent],
  templateUrl: './projects-list.component.html',
  styleUrl: './projects-list.component.css'
})
export class ProjectsListComponent {
  searchTerm = '';
  selectedStatus = 'all';

  projects = [
    {
      id: '1',
      name: 'Projet Grand Paris - Lot B2',
      location: 'Paris 15e',
      manager: 'Jean Dupont',
      sites: 5,
      status: 'Active',
      budget: '2.5M€',
      completion: 65,
      startDate: '01/01/2024',
      endDate: '31/12/2024',
      workers: 45
    },
    {
      id: '2',
      name: 'Tour Trinity',
      location: 'La Défense',
      manager: 'Marie Martin',
      sites: 3,
      status: 'Active',
      budget: '5.2M€',
      completion: 42,
      startDate: '15/02/2024',
      endDate: '30/06/2025',
      workers: 60
    },
    {
      id: '3',
      name: 'Réhabilitation Hôpital Necker',
      location: 'Paris 6e',
      manager: 'Pierre Bernard',
      sites: 8,
      status: 'On Hold',
      budget: '3.8M€',
      completion: 28,
      startDate: '10/03/2024',
      endDate: '15/09/2024',
      workers: 35
    },
    {
      id: '4',
      name: 'Metro Ligne 15',
      location: 'Boulogne',
      manager: 'Sophie Leroy',
      sites: 12,
      status: 'Active',
      budget: '12.5M€',
      completion: 73,
      startDate: '01/06/2023',
      endDate: '31/12/2024',
      workers: 120
    },
    {
      id: '5',
      name: 'Port de Gennevilliers',
      location: 'Gennevilliers',
      manager: 'Jean Dupont',
      sites: 2,
      status: 'Completed',
      budget: '1.8M€',
      completion: 100,
      startDate: '01/01/2023',
      endDate: '30/06/2024',
      workers: 25
    }
  ];

  constructor(private router: Router) {}

  get filteredProjects() {
    return this.projects.filter(project => {
      const matchesSearch = project.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
                           project.location.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
                           project.manager.toLowerCase().includes(this.searchTerm.toLowerCase());
      const matchesStatus = this.selectedStatus === 'all' || project.status === this.selectedStatus;
      return matchesSearch && matchesStatus;
    });
  }

  getStatusColor(status: string): string {
    if (status === 'Active') return 'bg-green-100 text-green-700';
    if (status === 'On Hold') return 'bg-orange-100 text-orange-700';
    return 'bg-gray-100 text-gray-700';
  }

  getCompletionColor(completion: number): string {
    if (completion >= 75) return 'bg-green-500';
    if (completion >= 50) return 'bg-blue-500';
    if (completion >= 25) return 'bg-orange-500';
    return 'bg-red-500';
  }

  getInitials(name: string): string {
    return name.split(' ').map(n => n[0]).join('');
  }
}
