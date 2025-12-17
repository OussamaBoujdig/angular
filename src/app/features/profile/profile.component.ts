import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { AppLayoutComponent } from '../../shared/components/app-layout/app-layout.component';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, AppLayoutComponent],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent {
  private authService = inject(AuthService);
  private router = inject(Router);
  
  user = this.authService.user;

  goBack(): void {
    this.router.navigate(['/admin-dashboard']);
  }

  logout(): void {
    this.authService.logout();
  }
}

