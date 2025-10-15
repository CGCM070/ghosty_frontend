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
  private scriptLoaded = false;
  private callback: ((response: GoogleUser) => void) | null = null;

  /**
   * Initialize Google Sign-In
   */
  initializeGoogleSignIn(callback: (response: GoogleUser) => void): void {
    // Store the callback for later use
    this.callback = callback;

    // If script is already loaded, just setup the button
    if (this.scriptLoaded && typeof google !== 'undefined' && google.accounts) {
      this.setupGoogleButton(callback);
      return;
    }

    // Check if script already exists in DOM
    const existingScript = document.querySelector('script[src="https://accounts.google.com/gsi/client"]');
    if (existingScript) {
      // Script exists, wait for it to load
      if (typeof google !== 'undefined' && google.accounts) {
        this.scriptLoaded = true;
        this.setupGoogleButton(callback);
      } else {
        // Script exists but not loaded yet, wait for it
        existingScript.addEventListener('load', () => {
          this.scriptLoaded = true;
          this.setupGoogleButton(callback);
        });
      }
      return;
    }

    // Load Google Sign-In script for the first time
    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.onload = () => {
      this.scriptLoaded = true;
      this.setupGoogleButton(callback);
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
      const element = document.getElementById(elementId);
      if (!element) {
        console.warn(`Element with id '${elementId}' not found`);
        return;
      }

      // Clear any existing content in the container
      element.innerHTML = '';

      const defaultOptions = {
        theme: 'outline',
        size: 'large',
        width: '100%',
        text: 'continue_with',
        shape: 'rectangular'
      };

      google.accounts.id.renderButton(
        element,
        { ...defaultOptions, ...options }
      );
    }
  }

  /**
   * Check if Google SDK is loaded
   */
  isGoogleLoaded(): boolean {
    return typeof google !== 'undefined' && google.accounts !== undefined;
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
