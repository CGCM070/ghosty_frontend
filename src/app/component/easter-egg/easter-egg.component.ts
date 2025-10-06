import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule, isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-easter-egg',
  imports: [CommonModule],
  templateUrl: './easter-egg.component.html',
  styleUrl: './easter-egg.component.css'
})
export class EasterEggComponent implements OnInit {
  private isBrowser = false;

  constructor(
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit(): void {
    if (!this.isBrowser) return;

    // Redirigir a dashboard después de la animación
    setTimeout(() => {
      this.router.navigate(['/dashboard']);
    }, 3000);
  }
}
