import { Component, EventEmitter, Output, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ValidationService } from '../../../../../service/validation.service';

@Component({
  selector: 'app-create-user-form',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './create-user-form.component.html',
  styleUrl: './create-user-form.component.css'
})
export class CreateUserFormComponent implements OnInit {
  @Output() close = new EventEmitter<void>();
  @Output() submit = new EventEmitter<any>();

  createUserForm: FormGroup;
  availableRoles = ['ROLE_USER', 'ROLE_ADMIN'];
  selectedRole: string = '';

  constructor(
    private fb: FormBuilder,
    private validationService: ValidationService
  ) {
    this.createUserForm = this.fb.group({
      username: ['', ValidationService.genericValidator('name')],
      email: ['', ValidationService.emailValidator()],
      password: ['', ValidationService.passwordValidator()],
      confirmPassword: ['', ValidationService.confirmPasswordValidator('password')]
    });
  }

  ngOnInit(): void {}

  get usernameControl() {
    return this.createUserForm.get('username');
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

  getUsernameErrorMessage(): string | null {
    return this.validationService.getErrorMessage(this.usernameControl!, 'name');
  }

  getEmailErrorMessage(): string | null {
    return this.validationService.getErrorMessage(this.emailControl!, 'email');
  }

  getPasswordErrorMessage(): string | null {
    return this.validationService.getErrorMessage(this.passwordControl!, 'password');
  }

  getConfirmPasswordErrorMessage(): string | null {
    return this.validationService.getErrorMessage(this.confirmPasswordControl!, 'confirmPassword');
  }

  onSubmit(): void {
    if (this.createUserForm.invalid || !this.selectedRole) {
      // Marcar todos los campos como touched para mostrar errores
      Object.keys(this.createUserForm.controls).forEach(key => {
        this.createUserForm.get(key)?.markAsTouched();
      });
      return;
    }

    const formValue = this.createUserForm.value;
    const userData = {
      username: formValue.username,
      email: formValue.email,
      password: formValue.password,
      roles: [this.selectedRole]
    };

    this.submit.emit(userData);
  }

  selectRole(role: string): void {
    this.selectedRole = role;
  }

  isRoleSelected(role: string): boolean {
    return this.selectedRole === role;
  }
}
