import {Injectable} from '@angular/core';
import {AbstractControl,  ValidationErrors, ValidatorFn} from '@angular/forms';



@Injectable({
  providedIn: 'root'
})
export class ValidationService {
  private static validationConfig = {

    email: {
      messages: {
        required: 'El email es obligatorio',
        pattern: 'El email no es válido'
      }
    },
    password: {
      minLength: 6,
      maxLength: 20,
      messages: {
        required: 'La contraseña es obligatoria',
        minLength: 'La contraseña debe tener al menos 6 caracteres',
        maxLength: 'La contraseña no puede exceder 20 caracteres',
        pattern: 'La contraseña debe contener letras y números'
      }
    },
    confirmPassword: {
      messages: {
        required: 'Debes confirmar la contraseña',
        match: 'Las contraseñas no coinciden'
      }
    },
    name: {
      minLength: 3,
      maxLength: 20,
      messages: {
        required: 'El nombre es obligatorio',
        minLength: 'El nombre debe tener al menos 3 caracteres',
        maxLength: 'El nombre no puede exceder 20 caracteres'
      }
    }
  };

  // Validador genérico que puede ser usado para diferentes tipos de campos
  static genericValidator(fieldType: keyof typeof ValidationService.validationConfig): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = control.value?.trim();

      if (fieldType === 'name') {
        const cfg = ValidationService.validationConfig.name;
        if (!value) {
          return { required: cfg.messages.required };
        }
        if (value.length < cfg.minLength) {
          return { minLength: cfg.messages.minLength };
        }
        if (value.length > cfg.maxLength) {
          return { maxLength: cfg.messages.maxLength };
        }
      }

      return null;
    };
  }

  static emailValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = control.value?.trim();
      const { messages } = ValidationService.validationConfig.email;
      if (!value) return { required: messages.required };
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(value)) return { pattern: messages.pattern };
      return null;
    };
  }

  static passwordValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = control.value;
      const cfg = ValidationService.validationConfig.password;
      if (!value) return { required: cfg.messages.required };
      if (value.length < cfg.minLength) return { minLength: cfg.messages.minLength };
      if (value.length > cfg.maxLength) return { maxLength: cfg.messages.maxLength };
      if (!/[A-Za-z0-9]/.test(value)) return { pattern: cfg.messages.pattern };
      return null;
    };
  }

  static confirmPasswordValidator(passwordControlName: string): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.parent) return null;
      const password = control.parent.get(passwordControlName)?.value;
      if (!control.value) return { required: ValidationService.validationConfig.confirmPassword.messages.required };
      if (control.value !== password) return { match: ValidationService.validationConfig.confirmPassword.messages.match };
      return null;
    };
  }

  getErrorMessage(control: AbstractControl, fieldType: string): string | null {
    if (!control || !control.errors || !control.dirty) return null;
    // @ts-ignore
    const messages = ValidationService.validationConfig[fieldType]?.messages || {};
    const errorType = Object.keys(control.errors)[0];
    const errorValue = control.errors[errorType];

    // Si el error ya contiene el mensaje (string), devolverlo
    if (typeof errorValue === 'string') {
      return errorValue;
    }

    // Si no, buscar el mensaje en la configuración
    return messages[errorType] || 'Campo no válido';
  }
}
