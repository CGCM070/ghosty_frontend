import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';

declare const google: any;

export interface GoogleUser {
  credential: string;
  clientId: string;
  select_by: string;
}

@Injectable({
  providedIn: 'root'
})
export class GoogleAuthService {
  private initialized = false;

  /**
   * Initialize Google Sign-In
   */
  initializeGoogleSignIn(callback: (response: GoogleUser) => void): void {
    if (this.initialized) {
      return;
    }

    // Load Google Sign-In script
    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.onload = () => {
      this.setupGoogleButton(callback);
      this.initialized = true;
    };
    document.head.appendChild(script);
  }

  /**
   * Setup Google Sign-In button
   */
  private setupGoogleButton(callback: (response: GoogleUser) => void): void {
    if (typeof google !== 'undefined' && google.accounts) {
      google.accounts.id.initialize({
        client_id: environment.googleClientId,
        callback: callback,
        auto_select: false,
        cancel_on_tap_outside: true
      });
    }
  }

  /**
   * Render Google Sign-In button
   */
  renderButton(elementId: string, options?: any): void {
    if (typeof google !== 'undefined' && google.accounts) {
      const defaultOptions = {
        theme: 'outline',
        size: 'large',
        width: '100%',
        text: 'continue_with',
        shape: 'rectangular'
      };

      google.accounts.id.renderButton(
        document.getElementById(elementId),
        { ...defaultOptions, ...options }
      );
    }
  }

  /**
   * Programmatically trigger Google Sign-In
   */
  promptGoogleSignIn(): void {
    if (typeof google !== 'undefined' && google.accounts) {
      google.accounts.id.prompt();
    }
  }
}
