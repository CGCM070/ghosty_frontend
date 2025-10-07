import { Routes } from '@angular/router';
import { GhostComponent } from './component/auth/sections/ghost/ghost.component';
import { AuthComponent } from './component/auth/auth.component';
import { EasterEggComponent } from './component/dashboard/sections/easter-egg/easter-egg.component';
import { DashboardComponent } from './component/dashboard/dashboard.component';
import { ProtectedComponent } from './component/dashboard/sections/protected/protected.component';
import { FreeComponent } from './component/dashboard/sections/free/free.component';
import { UserManagementComponent } from './component/dashboard/sections/user-management/user-management.component';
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
    },
    {
        path: 'user-management',
        component: UserManagementComponent,
        canActivate: [authGuard, roleGuard],
        data: { roles: ['ROLE_ADMIN'] }
    }
];
