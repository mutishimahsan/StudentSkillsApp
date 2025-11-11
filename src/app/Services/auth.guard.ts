import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './auth.service';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  const requireRoles = route.data['roles'] as string[] || [];

  if (!authService.isLoggedIn) {
    router.navigate(['/login']);
    return false;
  }
  
  //If roles are defined, check access
  if(requireRoles.length && !requireRoles.some(r => authService.hasRole(r))){
    router.navigate(['/unauthorized']);
    return false;
  }

  return true;
};
