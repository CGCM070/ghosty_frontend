import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-delete-user-modal',
  imports: [CommonModule],
  templateUrl: './delete-user-modal.component.html',
  styleUrl: './delete-user-modal.component.css'
})
export class DeleteUserModalComponent {
  @Input() user: any = null;
  @Output() close = new EventEmitter<void>();
  @Output() confirm = new EventEmitter<number>();

  onConfirm(): void {
    if (this.user) {
      this.confirm.emit(this.user.id);
    }
  }
}
