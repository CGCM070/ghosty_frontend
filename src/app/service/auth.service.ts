import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, tap } from 'rxjs';
import { LoginRequest, RegisterRequest, GoogleLoginRequest, AuthResponse, User } from '../models';
import { JwtService } from './jwt.service';
import { Router } from '@angular/router';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly API_URL = `${environment.apiUrl}/auth`;
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(
    private http: HttpClient,
    private jwtService: JwtService,
    private router: Router
  ) {
    this.loadCurrentUser();
  }

  /**
   * Login user
   */
  login(request: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.API_URL}/login`, request).pipe(
      tap(response => this.handleAuthResponse(response))
    );
  }

  /**
   * Register new user
   */
  register(request: RegisterRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.API_URL}/register`, request).pipe(
      tap(response => this.handleAuthResponse(response))
    );
  }

  /**
   * Login with Google
   */
  loginWithGoogle(request: GoogleLoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.API_URL}/google`, request).pipe(
      tap(response => this.handleAuthResponse(response))
    );
  }

  /**
   * Logout user
   */
  logout(): void {
    this.jwtService.removeToken();
    this.currentUserSubject.next(null);
    this.router.navigate(['/auth']);
  }

  /**
   * Check if user is authenticated
   */
  isAuthenticated(): boolean {
    return this.jwtService.isTokenValid();
  }

  /**
   * Get current user
   */
  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  /**
   * Get user roles
   */
  getUserRoles(): string[] {
    return this.jwtService.getRoles();
  }

  /**
   * Check if user has specific role
   */
  hasRole(role: string): boolean {
    return this.jwtService.hasRole(role);
  }

  /**
   * Check if user has any of the specified roles
   */
  hasAnyRole(roles: string[]): boolean {
    return this.jwtService.hasAnyRole(roles);
  }

  /**
   * Handle authentication response
   */
  private handleAuthResponse(response: AuthResponse): void {
    this.jwtService.saveToken(response.token);
    const user = this.mapAuthResponseToUser(response);
    this.currentUserSubject.next(user);
  }

  /**
   * Map AuthResponse to User model
   */
  private mapAuthResponseToUser(response: AuthResponse): User {
    const roles = this.jwtService.getRoles(response.token);
    return {
      id: response.id,
      username: response.username,
      email: response.email,
      roles: roles
    };
  }

  /**
   * Load current user from stored token
   */
  private loadCurrentUser(): void {
    const token = this.jwtService.getToken();
    if (token && this.jwtService.isTokenValid(token)) {
      const username = this.jwtService.getUsername(token);
      const roles = this.jwtService.getRoles(token);
      
      if (username) {
        this.currentUserSubject.next({
          id: 0, // ID not available from token
          username: username,
          email: '', // Email not available from token
          roles: roles
        });
      }
    }
  }
}
