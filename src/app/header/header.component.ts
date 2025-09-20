import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterModule, CommonModule],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {
userRole: any;
  constructor(public auth: AuthService, private router: Router) {}

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/home']);
  }

  get username(): string | null {
    return this.auth.getUsername();
  }

  get isLoggedIn(): boolean {
    return this.auth.isLoggedIn();
  }

  navigateTo(path: string): void {
  this.router.navigate(['/add-product']);
}
 navigateToDelete(path: string): void {
  this.router.navigate(['/delete-product']);
}
navigateToUpdate(path: string): void {
  this.router.navigate(['/update-product']);
}
navigateToManageUsers(path: string): void {
  this.router.navigate(['/manage-users']);
}
navigateToMyCart(path: string): void {
  this.router.navigate(['/my-cart']);
}


}
