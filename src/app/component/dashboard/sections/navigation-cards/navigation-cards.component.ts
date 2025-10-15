import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../../service/auth.service';
import { CardsComponent } from './cards/cards.component';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-navigation-cards',
  imports: [CommonModule, CardsComponent],
  templateUrl: './navigation-cards.component.html',
  styleUrl: './navigation-cards.component.css'
})
export class NavigationCardsComponent implements OnInit, OnDestroy {
  currentIndex: number = 0;
  totalCards: number = 3;
  hasAdminRole: boolean = false;
  private userSubscription?: Subscription;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Subscribe to user changes to update hasAdminRole reactively
    this.userSubscription = this.authService.currentUser$.subscribe(user => {
      this.hasAdminRole = this.hasRole('ROLE_ADMIN');
    });
  }

  ngOnDestroy(): void {
    // Clean up subscription
    if (this.userSubscription) {
      this.userSubscription.unsubscribe();
    }
  }

  navigateToProtected(): void {
    this.router.navigate(['/protected']);
  }

  navigateToFree(): void {
    this.router.navigate(['/free']);
  }

  navigateToUsers(): void {
    this.router.navigate(['/user-management']);
  }

  hasRole(role: string): boolean {
    return this.authService.hasRole(role);
  }

  nextCard(): void {
    // Navegación circular: si estamos en la última tarjeta, volver a la primera
    this.currentIndex = (this.currentIndex + 1) % this.totalCards;
  }

  prevCard(): void {
    // Navegación circular: si estamos en la primera tarjeta, ir a la última
    this.currentIndex = (this.currentIndex - 1 + this.totalCards) % this.totalCards;
  }

  goToCard(index: number): void {
    this.currentIndex = index;
  }

  getIndicatorArray(): number[] {
    return Array.from({ length: this.totalCards }, (_, i) => i);
  }
}
