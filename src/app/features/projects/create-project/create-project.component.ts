import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AppLayoutComponent } from '../../../shared/components/app-layout/app-layout.component';

@Component({
  selector: 'app-create-project',
  standalone: true,
  imports: [CommonModule, FormsModule, AppLayoutComponent],
  templateUrl: './create-project.component.html',
  styleUrl: './create-project.component.css'
})
export class CreateProjectComponent {
  project = {
    name: '',
    location: '',
    description: '',
    manager: '',
    budget: '',
    startDate: '',
    endDate: '',
    status: 'Active',
    priority: 'medium',
    category: 'construction'
  };

  managers = [
    { id: '1', name: 'Jean Dupont' },
    { id: '2', name: 'Marie Martin' },
    { id: '3', name: 'Pierre Bernard' },
    { id: '4', name: 'Sophie Leroy' }
  ];

  constructor(private router: Router) {}

  save(): void {
    console.log('Saving project:', this.project);
    alert('Projet créé avec succès!');
    this.router.navigate(['/projects']);
  }

  cancel(): void {
    this.router.navigate(['/projects']);
  }
}
