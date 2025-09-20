import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {jwtDecode} from 'jwt-decode';


export interface RegisterRequest {
  name: string;
  username: string;
  password: string;
  address: string;
  email: string;
  role: string;
}

export interface LoginRequest {
  username: string;
  password: string;
}

interface JwtPayload {
  sub: string;
  role: string;
  exp?: number;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private baseUrl = 'http://localhost:8081/api/auth';

  constructor(private http: HttpClient) {}

  login(credentials: LoginRequest): Observable<any> {
    return this.http.post<any>(`${this.baseUrl}/login`, credentials);
  }

  register(request: RegisterRequest): Observable<any> {
    return this.http.post<any>(`${this.baseUrl}/register`, request);
  }

  saveToken(token: string): void {
    localStorage.setItem('token', token);

    const decoded = jwtDecode<JwtPayload>(token);
    const role = decoded.role?.replace('ROLE_', '');
    if (role) this.saveRole(role);
    if (decoded.sub) this.saveUsername(decoded.sub);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  saveRole(role: string): void {
    localStorage.setItem('role', role);
  }

  getRole(): string | null {
    return localStorage.getItem('role');
  }

  saveUsername(username: string): void {
    localStorage.setItem('username', username);
  }

  getUsername(): string | null {
    return localStorage.getItem('username');
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    localStorage.removeItem('username');
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  getUser() {
    const userJson = localStorage.getItem('user');
    return userJson ? JSON.parse(userJson) : null;
  }

  getCurrentUser() {
    return {
      name: this.getUsername() || 'Customer',
      username: this.getUsername(),
      role: this.getRole()
    };
  }
}