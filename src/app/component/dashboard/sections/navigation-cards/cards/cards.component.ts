import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cards',
  imports: [CommonModule],
  templateUrl: './cards.component.html',
  styleUrl: './cards.component.css'
})
export class CardsComponent {
  @Input() cardType: 'free' | 'protected' | 'users' = 'free';
  @Input() hasAdminRole: boolean = false;
  @Output() navigateToFree = new EventEmitter<void>();
  @Output() navigateToProtected = new EventEmitter<void>();
  @Output() navigateToUsers = new EventEmitter<void>();

  onFreeClick(): void {
    this.navigateToFree.emit();
  }

  onProtectedClick(): void {
    this.navigateToProtected.emit();
  }

  onUsersClick(): void {
    this.navigateToUsers.emit();
  }
}
