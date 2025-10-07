import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../../service/auth.service';
import { CardsComponent } from './cards/cards.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navigation-cards',
  imports: [CommonModule, CardsComponent],
  templateUrl: './navigation-cards.component.html',
  styleUrl: './navigation-cards.component.css'
})
export class NavigationCardsComponent implements OnInit {
  currentIndex: number = 0;
  totalCards: number = 3;
  hasAdminRole: boolean = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.hasAdminRole = this.hasRole('ROLE_ADMIN');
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
