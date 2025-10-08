import { Component, EventEmitter, Input, Output, OnChanges, SimpleChanges, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ValidationService } from '../../../../../service/validation.service';

@Component({
  selector: 'app-edit-user-form',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './edit-user-form.component.html',
  styleUrl: './edit-user-form.component.css'
})
export class EditUserFormComponent implements OnInit, OnChanges {
  @Input() user: any = null;
  @Output() close = new EventEmitter<void>();
  @Output() submit = new EventEmitter<any>();

  editUserForm: FormGroup;
  availableRoles = ['ROLE_USER', 'ROLE_ADMIN'];
  selectedRoles: string[] = [];
  userId: number = 0;

  constructor(
    private fb: FormBuilder,
    private validationService: ValidationService
  ) {
    this.editUserForm = this.fb.group({
      username: ['', ValidationService.genericValidator('name')],
      email: ['', ValidationService.emailValidator()]
    });
  }

  ngOnInit(): void {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['user'] && this.user) {
      this.userId = this.user.id;
      this.editUserForm.patchValue({
        username: this.user.username,
        email: this.user.email
      });
      this.selectedRoles = [...this.user.roles];
    }
  }

  get usernameControl() {
    return this.editUserForm.get('username');
  }

  get emailControl() {
    return this.editUserForm.get('email');
  }

  getUsernameErrorMessage(): string | null {
    return this.validationService.getErrorMessage(this.usernameControl!, 'name');
  }

  getEmailErrorMessage(): string | null {
    return this.validationService.getErrorMessage(this.emailControl!, 'email');
  }

  onSubmit(): void {
    if (this.editUserForm.invalid || this.selectedRoles.length === 0) {
      // Marcar todos los campos como touched para mostrar errores
      Object.keys(this.editUserForm.controls).forEach(key => {
        this.editUserForm.get(key)?.markAsTouched();
      });
      return;
    }

    const formValue = this.editUserForm.value;
    const userData = {
      id: this.userId,
      username: formValue.username,
      email: formValue.email,
      roles: [...this.selectedRoles]
    };

    this.submit.emit(userData);
  }

  toggleRole(role: string): void {
    const index = this.selectedRoles.indexOf(role);
    if (index > -1) {
      this.selectedRoles.splice(index, 1);
    } else {
      this.selectedRoles.push(role);
    }
  }

  isRoleSelected(role: string): boolean {
    return this.selectedRoles.includes(role);
  }
}
