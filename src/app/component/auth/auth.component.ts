import { Component, OnInit, AfterViewInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { GhostComponent } from "./sections/ghost/ghost.component";
import { ValidationService } from "../../service/validation.service";
import { AuthService } from "../../service/auth.service";
import { JwtService } from "../../service/jwt.service";
import { GoogleAuthService, GoogleUser } from "../../service/google-auth.service";
import { LoginRequest, RegisterRequest, GoogleLoginRequest } from "../../models";

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [CommonModule, GhostComponent, ReactiveFormsModule],
  templateUrl: './auth.component.html',
  styleUrl: './auth.component.css'
})
export class AuthComponent implements OnInit, AfterViewInit, OnDestroy {
  isLogin = true;
  createUserForm: FormGroup;
  loading = false;
  error: string | null = null;
  googleButtonLoaded = false;
  private renderAttempts = 0;
  private readonly MAX_RENDER_ATTEMPTS = 10;

  constructor(
    private fb: FormBuilder,
    private validationService: ValidationService,
    private authService: AuthService,
    private jwtService: JwtService,
    private googleAuthService: GoogleAuthService,
    private router: Router
  ) {
    this.createUserForm = this.fb.group({
      name: [''],
      email: ['', ValidationService.emailValidator()],
      password: ['', ValidationService.passwordValidator()],
      confirmPassword: ['']
    });
  }

  ngOnInit() {
    // Si ya está autenticado con un token válido, redirigir al dashboard
    if (this.authService.isAuthenticated()) {
      this.router.navigate(['/dashboard']);
      return;
    }
    
    // Si hay un token pero no es válido o el usuario no existe, limpiarlo
    const token = this.jwtService.getToken();
    if (token && !this.jwtService.isTokenValid()) {
      console.warn('Invalid token found on auth page, cleaning up...');
      this.jwtService.removeToken();
    }
    
    // Actualizar validadores cuando cambia el modo login/registro
    this.updateValidators();

    // Initialize Google Sign-In
    this.googleAuthService.initializeGoogleSignIn((response: GoogleUser) => {
      this.handleGoogleSignIn(response);
    });
  }

  ngAfterViewInit() {
    // Try to render the button with retries
    this.tryRenderGoogleButton();
  }

  ngOnDestroy() {
    // Reset attempts when component is destroyed
    this.renderAttempts = 0;
  }

  private tryRenderGoogleButton(): void {
    if (this.renderAttempts >= this.MAX_RENDER_ATTEMPTS) {
      console.warn('Max attempts reached for Google button rendering');
      this.googleButtonLoaded = false;
      return;
    }

    this.renderAttempts++;

    // Check if Google SDK is loaded
    if (this.googleAuthService.isGoogleLoaded()) {
      try {
        this.googleAuthService.renderButton('google-signin-button', {
          theme: 'outline',
          size: 'large',
          text: 'continue_with'
        });
        
        // Mark button as loaded after successful render
        setTimeout(() => {
          this.googleButtonLoaded = true;
        }, 300);
      } catch (error) {
        console.warn('Google Sign-In button could not be rendered:', error);
        this.googleButtonLoaded = false;
      }
    } else {
      // Retry after a short delay
      setTimeout(() => {
        this.tryRenderGoogleButton();
      }, 200);
    }
  }

  handleGoogleSignIn(response: GoogleUser) {
    this.loading = true;
    this.error = null;

    // Disable Google button by adding overlay
    this.disableGoogleButton();

    const googleLoginRequest: GoogleLoginRequest = {
      token: response.credential
    };

    this.authService.loginWithGoogle(googleLoginRequest).subscribe({
      next: (authResponse) => {
        this.loading = false;
        this.router.navigate(['/dashboard']);
      },
      error: (error) => {
        console.error('Google login error:', error);
        this.loading = false;
        this.error = error.error?.message || 'Error al iniciar sesión con Google';
        this.enableGoogleButton();
      }
    });
  }

  private disableGoogleButton() {
    const googleButton = document.getElementById('google-signin-button');
    if (googleButton) {
      googleButton.style.pointerEvents = 'none';
      googleButton.style.opacity = '0.5';
    }
  }

  private enableGoogleButton() {
    const googleButton = document.getElementById('google-signin-button');
    if (googleButton) {
      googleButton.style.pointerEvents = 'auto';
      googleButton.style.opacity = '1';
    }
  }

  toggleLogin() {
    this.isLogin = !this.isLogin;
    this.error = null;
    this.loading = false;
    this.updateValidators();
    this.createUserForm.reset();
  }

  private updateValidators() {
    const nameControl = this.createUserForm.get('name');
    const confirmPasswordControl = this.createUserForm.get('confirmPassword');

    if (!this.isLogin) {
      // Modo registro: activar validaciones de nombre y confirmación de contraseña
      nameControl?.setValidators([ValidationService.genericValidator('name')]);
      confirmPasswordControl?.setValidators([ValidationService.confirmPasswordValidator('password')]);
    } else {
      // Modo login: desactivar validaciones de nombre y confirmación
      nameControl?.clearValidators();
      confirmPasswordControl?.clearValidators();
    }

    nameControl?.updateValueAndValidity();
    confirmPasswordControl?.updateValueAndValidity();
  }

  // Getters para acceder a los controles del formulario
  get nameControl() {
    return this.createUserForm.get('name');
  }

  get emailControl() {
    return this.createUserForm.get('email');
  }

  get passwordControl() {
    return this.createUserForm.get('password');
  }

  get confirmPasswordControl() {
    return this.createUserForm.get('confirmPassword');
  }

  // Métodos para obtener mensajes de error específicos
  getNameErrorMessage(): string | null {
    const control = this.createUserForm.get('name');
    return this.validationService.getErrorMessage(control!, 'name');
  }

  getEmailErrorMessage(): string | null {
    const control = this.createUserForm.get('email');
    return this.validationService.getErrorMessage(control!, 'email');
  }

  getPasswordErrorMessage(): string | null {
    const control = this.createUserForm.get('password');
    return this.validationService.getErrorMessage(control!, 'password');
  }

  getConfirmPasswordErrorMessage(): string | null {
    const control = this.createUserForm.get('confirmPassword');
    return this.validationService.getErrorMessage(control!, 'confirmPassword');
  }

  onSubmit() {
    if (this.createUserForm.invalid) {
      // Marcar todos los campos como touched para mostrar errores
      Object.keys(this.createUserForm.controls).forEach(key => {
        this.createUserForm.get(key)?.markAsTouched();
      });
      return;
    }

    this.loading = true;
    this.error = null;

    const formValue = this.createUserForm.value;

    if (this.isLogin) {
      // Login
      const loginRequest: LoginRequest = {
        email: formValue.email,
        password: formValue.password
      };

      this.authService.login(loginRequest).subscribe({
        next: (response) => {
          this.loading = false;
          this.router.navigate(['/dashboard']);
        },
        error: (error) => {
          console.error('Login error:', error);
          this.loading = false;
          this.error = error.error?.message || 'Credenciales Invalidas';
        }
      });
    } else {
      // Register
      const registerRequest: RegisterRequest = {
        username: formValue.name,
        email: formValue.email,
        password: formValue.password
      };

      this.authService.register(registerRequest).subscribe({
        next: (response) => {
          this.loading = false;
          this.router.navigate(['/dashboard']);
        },
        error: (error) => {
          console.error('Registration error:', error);
          this.loading = false;
          this.error = error.error?.message || 'Error en el Registro.';
        }
      });
    }
  }
}
