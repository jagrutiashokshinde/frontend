import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private baseUrl = 'http://localhost:8081/users';

  constructor(private http: HttpClient, private authService: AuthService) {}

  private getHeaders(): { headers: HttpHeaders } {
    return {
      headers: new HttpHeaders({
        Authorization: `Bearer ${this.authService.getToken() || ''}`,
        'Content-Type': 'application/json'
      })
    };
  }

  // ✅ Get all users
  getAllUsers(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/getAll`, this.getHeaders());
  }

  // ✅ Get user by ID
  getUserById(userId: number): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/get/${userId}`, this.getHeaders());
  }

  // ✅ Delete user by ID
  deleteUser(userId: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/delete/${userId}`, {
      ...this.getHeaders(),
      responseType: 'text'
    });
  }

  // ✅ Reusable method to get user details
  getUserDetails(userId: number): Observable<any> {
    return this.http.get(`${this.baseUrl}/get/${userId}`, this.getHeaders());
  }

  // ✅ Update user
  updateUser(userId: number, userData: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/update/${userId}`, userData, this.getHeaders());
  }
}
