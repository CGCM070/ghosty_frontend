import { Component } from '@angular/core';
import {Router} from '@angular/router';
import {AuthService} from '../../../../service/auth.service';
import {User} from '../../../../models';

@Component({
  selector: 'app-navigation-cards',
  imports: [],
  templateUrl: './navigation-cards.component.html',
  styleUrl: './navigation-cards.component.css'
})
export class NavigationCardsComponent {
  currentUser: User | null = null;
  userRoles: string[] = [];

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.currentUser = this.authService.getCurrentUser();
    this.userRoles = this.authService.getUserRoles();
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


}
