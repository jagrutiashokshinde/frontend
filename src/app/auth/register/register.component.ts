import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  user = {
    name: '',
    username: '',
    password: '',
    address: '',
    email: '',
    role: 'CUSTOMER'
  };
  
  errorMessage = '';
  successMessage = '';
  isLoading = false;

  constructor(private auth: AuthService, private router: Router) {}

  onRegister() {
    this.errorMessage = '';
    this.successMessage = '';
    this.isLoading = true;
    
    this.auth.register(this.user).subscribe({
      next: () => {
        this.successMessage = 'Registration successful! Redirecting to login...';
        this.isLoading = false;
        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 2000);
      },
      error: (error) => {
        this.isLoading = false;
        if (error.error?.message?.includes('email') || error.error?.message?.includes('Email')) {
          this.errorMessage = 'Email already exists. Please use a different email.';
        } else {
          this.errorMessage = error.error?.message || 'Registration failed';
        }
      }
    });
  }
}
