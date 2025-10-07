import { Component } from '@angular/core';
import {Router} from '@angular/router';
import {AuthService} from '../../../../service/auth.service';

@Component({
  selector: 'app-navigation-cards',
  imports: [],
  templateUrl: './navigation-cards.component.html',
  styleUrl: './navigation-cards.component.css'
})
export class NavigationCardsComponent {

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  navigateToProtected(): void {
    this.router.navigate(['/protected']);
  }

  navigateToFree(): void {
    this.router.navigate(['/free']);
  }

  hasRole(role: string): boolean {
    return this.authService.hasRole(role);
  }
}
