import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GhostComponent } from "../ghost/ghost.component";

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [CommonModule, GhostComponent],
  templateUrl: './auth.component.html',
  styleUrl: './auth.component.css'
})
export class AuthComponent {
  isLogin = true;

  toggleLogin() {
    this.isLogin = !this.isLogin;
  }
}
