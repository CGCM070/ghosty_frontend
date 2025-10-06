import { Routes } from '@angular/router';
import { GhostComponent } from './component/ghost/ghost.component';
import { AuthComponent } from './component/auth/auth.component';
import { EasterEggComponent } from './component/easter-egg/easter-egg.component';
import { DashboardComponent } from './component/dashboard/dashboard.component';
import { ProtectedComponent } from './component/protected/protected.component';
import { FreeComponent } from './component/free/free.component';
import { authGuard } from './guards/auth.guard';
import { roleGuard } from './guards/role.guard';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'auth',
        pathMatch: 'full'
    },
    {
        path: 'easter-egg',
        component: EasterEggComponent,
        canActivate: [authGuard, roleGuard],
        data: { roles: ['ROLE_ADMIN'] }
    },
    {
        path: 'ghost',
        component: GhostComponent
    },
    {
        path: 'auth',
        component: AuthComponent
    },
    {
        path: 'dashboard',
        component: DashboardComponent,
        canActivate: [authGuard]
    },
    {
        path: 'free',
        component: FreeComponent,
        canActivate: [authGuard]
    },
    {
        path: 'protected',
        component: ProtectedComponent,
        canActivate: [authGuard, roleGuard],
        data: { roles: ['ROLE_ADMIN'] }
    }
];
