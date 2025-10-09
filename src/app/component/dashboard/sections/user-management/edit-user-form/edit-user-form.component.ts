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
  currentRole: string = '';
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
      this.currentRole = this.user.rol;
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
    if (this.editUserForm.invalid) {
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
      email: formValue.email
    };

    this.submit.emit(userData);
  }

  getRoleBadgeColor(role: string): string {
    switch (role) {
      case 'ROLE_ADMIN':
        return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
      case 'ROLE_USER':
        return 'bg-green-500/20 text-green-400 border-green-500/30';
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  }
}
