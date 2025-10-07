import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../service/auth.service';
import { User } from '../../models';
import {ControlPanelComponent} from './sections/control-panel/control-panel.component';
import {NavigationCardsComponent} from './sections/navigation-cards/navigation-cards.component';
import {InfoBannerComponent} from './sections/info-banner/info-banner.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, ControlPanelComponent, NavigationCardsComponent, InfoBannerComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {
}
