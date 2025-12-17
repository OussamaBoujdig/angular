import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AppLayoutComponent } from '../../../shared/components/app-layout/app-layout.component';

@Component({
  selector: 'app-create-site',
  standalone: true,
  imports: [CommonModule, FormsModule, AppLayoutComponent],
  templateUrl: './create-site.component.html',
  styleUrl: './create-site.component.css'
})
export class CreateSiteComponent {
  siteName = '';
  location = '';
  projectId = '';
  managerId = '';
  workersCount = 0;
  area = '';
  startDate = '';
  description = '';

  projects = [
    { id: '1', name: 'Projet Grand Paris - Lot B2' },
    { id: '2', name: 'Tour Trinity' },
    { id: '3', name: 'Metro Ligne 15' }
  ];

  managers = [
    { id: '1', name: 'Jean Dupont' },
    { id: '2', name: 'Marie Martin' },
    { id: '3', name: 'Pierre Bernard' }
  ];

  constructor(private router: Router) {}

  goBack(): void {
    this.router.navigate(['/sites']);
  }

  save(): void {
    if (!this.siteName || !this.location) {
      alert('Veuillez remplir tous les champs obligatoires');
      return;
    }
    
    alert('Site créé avec succès!');
    this.goBack();
  }
}
