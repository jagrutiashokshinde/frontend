import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

interface JwtPayload {
  role?: string;
}

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  username = '';
  password = '';
  isLoading = false;

  constructor(private auth: AuthService, private router: Router) {}

  private decodeToken<T = any>(token: string): T | null {
    try {
      const payload = token.split('.')[1];
      const json = atob(payload.replace(/-/g, '+').replace(/_/g, '/'));
      return JSON.parse(json) as T;
    } catch {
      return null;
    }
  }

  onLogin() {
    this.isLoading = true;
    const credentials = { username: this.username, password: this.password };

    this.auth.login(credentials).subscribe({
      next: (res: any) => {
        const token: string = res.token;
        this.auth.saveToken(token);
        this.auth.saveUsername(this.username);

        const decoded = this.decodeToken<JwtPayload>(token);
        const rawRole = decoded?.role;
        if (!rawRole) {
          alert('Login succeeded but no role found in token.');
          this.isLoading = false;
          return;
        }

        const normalizedRole = rawRole.toUpperCase().startsWith('ROLE_')
          ? rawRole.toUpperCase().substring(5)
          : rawRole.toUpperCase();

        this.auth.saveRole(normalizedRole);

        alert(`${normalizedRole} login successful!`);

        switch (normalizedRole) {
          case 'ADMIN':
            this.router.navigate(['/admin']);
            break;
          case 'MERCHANT':
            this.router.navigate(['/merchant']);
            break;
          case 'CUSTOMER':
            this.router.navigate(['/customer']);
            break;
          default:
            alert(`Unrecognized role: ${normalizedRole}`);
            this.router.navigate(['/home']);
        }
        this.isLoading = false;
      },
      error: () => {
        alert('Invalid credentials');
        this.isLoading = false;
      }
    });
  }
}
