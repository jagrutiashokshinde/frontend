import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService } from '../services/user.service';
@Component({
  selector: 'app-user-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css'],
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class UserProfileComponent implements OnInit {
  userData: any = {
    id: '',
    name: '',
    email: '',
    address: '',
    username: '',
    password: '',
    roles: []
  };

  editable = false;
  message = '';
  error = '';

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    const userId = this.extractUserIdFromToken();
    if (userId) {
      this.fetchUserDetails(+userId);
    } else {
      this.error = 'User ID not found in token.';
    }
  }

  extractUserIdFromToken(): string | null {
    const token = localStorage.getItem('token');
    if (!token) return null;

    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return payload.userId?.toString() || null;
    } catch {
      return null;
    }
  }

  extractUserRolesFromToken(): string[] {
    const token = localStorage.getItem('token');
    if (!token) return [];

    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return payload.roles || [];
    } catch {
      return [];
    }
  }

  fetchUserDetails(id: number): void {
    this.userService.getUserById(id).subscribe({
      next: res => {
        this.userData = res.data;
        this.error = '';
        this.message = '';
      },
      error: () => {
        this.error = 'Failed to fetch user details.';
      }
    });
  }

  enableEdit(): void {
    this.editable = true;
    this.message = '';
    this.error = '';
  }

  saveChanges(): void {
    this.userService.updateUser(this.userData.id, this.userData).subscribe({
      next: () => {
        this.message = 'Profile updated successfully!';
        this.error = '';
        this.editable = false;
      },
      error: () => {
        this.error = 'Failed to update profile. Please try again.';
        this.message = '';
      }
    });
  }

  cancelEdit(): void {
    this.editable = false;
    this.message = '';
    this.error = '';
    // Reload user data to reset any changes
    const userId = this.extractUserIdFromToken();
    if (userId) {
      this.fetchUserDetails(+userId);
    }
  }
}
