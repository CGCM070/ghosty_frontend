import { Component } from '@angular/core';
import {AuthService} from '../../../../service/auth.service';
import {Router} from '@angular/router';
import {User} from '../../../../models';

@Component({
  selector: 'app-control-panel',
  imports: [],
  templateUrl: './control-panel.component.html',
  styleUrl: './control-panel.component.css'
})
export class ControlPanelComponent {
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

  navigateToEasterEgg(): void {
    this.router.navigate(['/easter-egg']);
  }

  logout(): void {
    this.authService.logout();
  }

  hasRole(role: string): boolean {
    return this.authService.hasRole(role);
  }
}
