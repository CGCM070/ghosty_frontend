import { Injectable } from '@angular/core';

interface JwtPayload {
  sub: string;
  roles: string[];
  iat: number;
  exp: number;
}

@Injectable({
  providedIn: 'root'
})
export class JwtService {
  private readonly TOKEN_KEY = 'auth_token';

  /**
   * Decode JWT token and extract payload
   */
  decodeToken(token: string): JwtPayload | null {
    try {
      const base64Url = token.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(
        atob(base64)
          .split('')
          .map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
          .join('')
      );
      return JSON.parse(jsonPayload);
    } catch (error) {
      console.error('Error decoding token:', error);
      return null;
    }
  }

  /**
   * Extract roles from JWT token
   */
  getRoles(token?: string): string[] {
    const jwt = token || this.getToken();
    if (!jwt) return [];

    const payload = this.decodeToken(jwt);
    return payload?.roles || [];
  }

  /**
   * Check if token is expired
   */
  isTokenExpired(token?: string): boolean {
    const jwt = token || this.getToken();
    if (!jwt) return true;

    const payload = this.decodeToken(jwt);
    if (!payload || !payload.exp) return true;

    const expirationDate = new Date(payload.exp * 1000);
    return expirationDate <= new Date();
  }

  /**
   * Check if token is valid (exists and not expired)
   */
  isTokenValid(token?: string): boolean {
    const jwt = token || this.getToken();
    return !!jwt && !this.isTokenExpired(jwt);
  }

  /**
   * Save token to localStorage
   */
  saveToken(token: string): void {
    localStorage.setItem(this.TOKEN_KEY, token);
  }

  /**
   * Get token from localStorage
   */
  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  /**
   * Remove token from localStorage
   */
  removeToken(): void {
    localStorage.removeItem(this.TOKEN_KEY);
  }

  /**
   * Get username from token
   */
  getUsername(token?: string): string | null {
    const jwt = token || this.getToken();
    if (!jwt) return null;

    const payload = this.decodeToken(jwt);
    return payload?.sub || null;
  }

  /**
   * Check if user has specific role
   */
  hasRole(role: string, token?: string): boolean {
    const roles = this.getRoles(token);
    return roles.includes(role);
  }

  /**
   * Check if user has any of the specified roles
   */
  hasAnyRole(requiredRoles: string[], token?: string): boolean {
    const userRoles = this.getRoles(token);
    return requiredRoles.some(role => userRoles.includes(role));
  }
}
