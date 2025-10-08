import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { JwtService } from '../service/jwt.service';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';

export const jwtInterceptor: HttpInterceptorFn = (req, next) => {
  const jwtService = inject(JwtService);
  const router = inject(Router);
  
  const token = jwtService.getToken();
  
  // Check if token exists and is valid
  if (token) {
    // Validate token before sending request
    if (jwtService.isTokenExpired(token)) {
      console.warn('Token expired, removing...');
      jwtService.removeToken();
      router.navigate(['/auth']);
      return throwError(() => new Error('Token expired'));
    }

    // Clone request and add Authorization header
    req = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
  }

  // Handle response and potential errors
  return next(req).pipe(
    catchError(error => {
      // Handle 401 Unauthorized errors
      if (error.status === 401) {
        console.warn('Unauthorized request, removing token...');
        jwtService.removeToken();
        router.navigate(['/auth']);
      }

      // Handle 403 Forbidden errors (insufficient permissions)
      // Don't redirect on login/register endpoints as 403 is expected for invalid credentials
      if (error.status === 403 && !req.url.includes('/auth/')) {
        console.warn('Forbidden: Insufficient permissions');
        router.navigate(['/']);
      }

      return throwError(() => error);
    })
  );
};
