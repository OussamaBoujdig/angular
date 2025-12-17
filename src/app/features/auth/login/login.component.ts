import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  email = '';
  password = '';
  obscurePassword = true;
  errorMessage = '';

  constructor(private authService: AuthService) {}

  onSubmit(): void {
    this.errorMessage = '';
    
    const success = this.authService.login(this.email, this.password);
    
    if (!success) {
      this.errorMessage = 'Utilisez admin@safesite.ai ou chef@safesite.ai';
    }
  }

  togglePasswordVisibility(): void {
    this.obscurePassword = !this.obscurePassword;
  }
}


