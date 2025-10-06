import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { GhostComponent } from "../ghost/ghost.component";
import { ValidationService } from "../../service/validation.service";

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [CommonModule, GhostComponent, ReactiveFormsModule],
  templateUrl: './auth.component.html',
  styleUrl: './auth.component.css'
})
export class AuthComponent implements OnInit {
  isLogin = true;
  createUserForm: FormGroup;
  loading = false;
  error: string | null = null;

  constructor(
    private fb: FormBuilder,
    private validationService: ValidationService
  ) {
    this.createUserForm = this.fb.group({
      name: [''],
      email: ['', ValidationService.emailValidator()],
      password: ['', ValidationService.passwordValidator()],
      confirmPassword: ['']
    });
  }

  ngOnInit() {
    // Actualizar validadores cuando cambia el modo login/registro
    this.updateValidators();
  }

  toggleLogin() {
    this.isLogin = !this.isLogin;
    this.error = null;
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
      // Lógica de login
      console.log('Login:', { email: formValue.email, password: formValue.password });
      // TODO: Implementar servicio de autenticación
    } else {
      // Lógica de registro
      console.log('Registro:', formValue);
      // TODO: Implementar servicio de registro
    }

    // Simular respuesta del servidor
    setTimeout(() => {
      this.loading = false;
      // this.error = 'Error de ejemplo del backend';
    }, 1000);
  }
}
