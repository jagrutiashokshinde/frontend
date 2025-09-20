import { Component, inject, signal, computed } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { NgIf, NgFor } from '@angular/common';
import { MENU_CONFIG, MenuItem } from '../config/menu.config';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterModule, NgIf, NgFor],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  isLoggedIn = signal(this.authService.isLoggedIn());
  username = signal(this.authService.getUsername() || '');
  role = signal(this.authService.getRole() || '');
  showDropdown = signal(false);

  readonly filteredMenu = computed((): MenuItem[] => {
    const currentRole = this.role();
    return MENU_CONFIG[currentRole] || [];
  });

  toggleDropdown() {
    this.showDropdown.update(current => !current);
  }

  goToProfile() {
    this.router.navigate(['/profile']);
    this.showDropdown.set(false);
  }

  logout() {
    this.authService.logout();
    this.isLoggedIn.set(false);
    this.username.set('');
    this.role.set('');
    this.showDropdown.set(false);
    this.router.navigate(['/home']);
  }
}
