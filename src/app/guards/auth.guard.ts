import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../service/auth.service';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isAuthenticated()) {
    return true;
  }

  // Redirect to auth page if not authenticated
  console.warn('Access denied: User not authenticated');
  router.navigate(['/auth'], { queryParams: { returnUrl: state.url } });
  return false;
};
