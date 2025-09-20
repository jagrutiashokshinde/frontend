import { Injectable } from '@angular/core';
import { CanActivateFn, Router, ActivatedRouteSnapshot } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';

export const AuthGuard: CanActivateFn = (route: ActivatedRouteSnapshot) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  const token = authService.getToken();
  const userRole = authService.getRole(); // e.g., 'CUSTOMER'

  if (!token) {
    router.navigate(['/login']);
    return false;
  }

  const expectedRole = route.data?.['expectedRole'];
  if (expectedRole && expectedRole !== userRole) {
    router.navigate(['/home']);
    return false;
  }

  return true;
};
