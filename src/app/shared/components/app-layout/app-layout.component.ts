import { Component, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './app-layout.component.html',
  styleUrl: './app-layout.component.css'
})
export class AppLayoutComponent {
  @Input() userRole: 'admin' = 'admin';
  isSidebarOpen = false;
  
  private authService = inject(AuthService);
  private router = inject(Router);
  
  user = this.authService.user;

  get sidebarItems() {
    return [
      { icon: 'dashboard', label: 'Dashboard', route: '/admin-dashboard' },
      { icon: 'projects', label: 'Chantiers', route: '/projects' },
      { icon: 'sites', label: 'Sites', route: '/sites' },
      { icon: 'managers', label: 'Chefs', route: '/managers' },
      { icon: 'reports', label: 'Rapports', route: '/reports' },
      { icon: 'profile', label: 'Profil', route: '/profile' },
    ];
  }

  toggleSidebar(): void {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  closeSidebar(): void {
    this.isSidebarOpen = false;
  }

  logout(): void {
    this.authService.logout();
  }
}
