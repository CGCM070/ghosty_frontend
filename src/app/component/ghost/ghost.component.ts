import {
  Component,
  ElementRef,
  ViewChild,
  OnInit,
  AfterViewInit,
  OnDestroy,
  Inject,
  NgZone
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID } from '@angular/core';

@Component({
  selector: 'app-ghost',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ghost.component.html',
  styleUrl: './ghost.component.css'
})
export class GhostComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('svgElement', { static: true }) svgElement!: ElementRef<SVGElement>;

  mousePosition = { x: 0, y: 0 };
  eyeOffset = { x: 0, y: 0 };
  mouseMoveListener: ((e: MouseEvent) => void) | null = null;

  private isBrowser = false;

  // Ajusta base de ojos según nueva silueta
  private baseLeft = { cx: 95, cy: 155 };
  private baseRight = { cx: 140, cy: 155 };

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private ngZone: NgZone
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit(): void {
    if (!this.isBrowser) return;
    this.mouseMoveListener = (e: MouseEvent) => {
      this.mousePosition = { x: e.clientX, y: e.clientY };
      this.updateEyePosition();
    };
    window.addEventListener('mousemove', this.mouseMoveListener);
  }

  ngAfterViewInit(): void {
    // No animation JS para gradiente (todo SVG) → nada aquí
  }

  ngOnDestroy(): void {
    if (!this.isBrowser) return;
    if (this.mouseMoveListener) {
      window.removeEventListener('mousemove', this.mouseMoveListener);
      this.mouseMoveListener = null;
    }
  }

  private updateEyePosition(): void {
    const rect = this.svgElement?.nativeElement?.getBoundingClientRect();
    if (!rect) return;

    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height * 0.55;

    const dx = this.mousePosition.x - centerX;
    const dy = this.mousePosition.y - centerY;

    const maxDist = 28;
    const dist = Math.sqrt(dx * dx + dy * dy) || 1;
    const scale = Math.min(maxDist, dist) / dist;

    this.eyeOffset = {
      x: dx * scale * 0.18,
      y: dy * scale * 0.18
    };
  }

  get leftEyePosition() {
    return {
      cx: this.baseLeft.cx + this.eyeOffset.x,
      cy: this.baseLeft.cy + this.eyeOffset.y
    };
  }

  get rightEyePosition() {
    return {
      cx: this.baseRight.cx + this.eyeOffset.x,
      cy: this.baseRight.cy + this.eyeOffset.y
    };
  }
}
