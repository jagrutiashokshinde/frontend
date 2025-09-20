import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { UserService } from '../../../services/user.service';
@Component({
  selector: 'app-manage-users',
  templateUrl: './manage-users.component.html',
  styleUrls: ['./manage-users.component.css'],
  standalone: true,
  imports: [FormsModule, CommonModule, RouterModule]
})
export class ManageUsersComponent implements OnInit {
  users: any[] = [];
  selectedUserId: number | null = null;
  userDetails: any = null;
  message: string = '';
  viewMode: 'grid' | 'table' = 'grid';

  constructor(private userService: UserService) {}

  ngOnInit(): void {}

  fetchAllUsers() {
    this.userService.getAllUsers().subscribe({
      next: res => {
        this.users = res;
        this.userDetails = null;
        this.message = 'All users fetched successfully';
      },
      error: () => this.message = 'Error fetching users'
    });
  }

  getUserById() {
    if (!this.selectedUserId) return;

    this.userService.getUserById(this.selectedUserId).subscribe({
      next: res => {
        this.userDetails = res.data;
        this.users = [];
        this.message = 'User fetched successfully';
      },
      error: () => {
        this.message = 'User not found';
        this.userDetails = null;
      }
    });
  }

  deleteUser(id: number) {
    if (!confirm('Are you sure you want to delete this user?')) return;

    this.userService.deleteUser(id).subscribe({
      next: () => {
        this.message = 'User deleted successfully';
        this.fetchAllUsers();
      },
      error: () => this.message = 'Delete failed'
    });
  }

  viewUserDetails(user: any) {
    this.userDetails = user;
    this.users = [];
  }

  clearUserDetails() {
    this.userDetails = null;
    this.fetchAllUsers();
  }
}
