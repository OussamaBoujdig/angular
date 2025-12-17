import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AppLayoutComponent } from '../../../shared/components/app-layout/app-layout.component';

@Component({
  selector: 'app-create-manager',
  standalone: true,
  imports: [CommonModule, FormsModule, AppLayoutComponent],
  templateUrl: './create-manager.component.html',
  styleUrl: './create-manager.component.css'
})
export class CreateManagerComponent {
  manager = {
    name: '',
    email: '',
    phone: '',
    specialty: '',
    experience: 0,
    certifications: ''
  };

  constructor(private router: Router) {}

  goBack(): void {
    this.router.navigate(['/managers']);
  }

  save(): void {
    console.log('Chef créé:', this.manager);
    alert(`Chef ${this.manager.name} créé avec succès!`);
    this.goBack();
  }
}



