import { Injectable, signal, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private platformId = inject(PLATFORM_ID);
  private isBrowser = isPlatformBrowser(this.platformId);
  
  private currentUser = signal<User | null>(null);
  public user = this.currentUser.asReadonly();
  public isAuthenticated = signal<boolean>(false);

  constructor(private router: Router) {
    this.loadUserFromStorage();
  }

  login(email: string, password: string): boolean {
    const normalizedEmail = email.trim().toLowerCase();
    
    if (normalizedEmail === 'admin@safesite.ai') {
      const user: User = {
        email: normalizedEmail,
        role: 'admin',
        name: 'Superviseur Général'
      };
      this.setUser(user);
      this.router.navigate(['/admin-dashboard']);
      return true;
    }
    
    return false;
  }

  logout(): void {
    this.currentUser.set(null);
    this.isAuthenticated.set(false);
    if (this.isBrowser) {
      localStorage.removeItem('safesite_user');
    }
    this.router.navigate(['/login']);
  }

  private setUser(user: User): void {
    this.currentUser.set(user);
    this.isAuthenticated.set(true);
    if (this.isBrowser) {
      localStorage.setItem('safesite_user', JSON.stringify(user));
    }
  }

  private loadUserFromStorage(): void {
    if (!this.isBrowser) {
      return; // Skip on server-side
    }
    
    const userStr = localStorage.getItem('safesite_user');
    if (userStr) {
      try {
        const user = JSON.parse(userStr) as User;
        this.currentUser.set(user);
        this.isAuthenticated.set(true);
      } catch (error) {
        console.error('Failed to parse user from storage', error);
      }
    }
  }
}

