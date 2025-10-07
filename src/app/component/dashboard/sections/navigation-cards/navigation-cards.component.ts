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
  totalCards: number = 2;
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

  hasRole(role: string): boolean {
    return this.authService.hasRole(role);
  }

  nextCard(): void {
    if (this.currentIndex < this.totalCards - 1) {
      this.currentIndex++;
    }
  }

  prevCard(): void {
    if (this.currentIndex > 0) {
      this.currentIndex--;
    }
  }

  goToCard(index: number): void {
    this.currentIndex = index;
  }
}
