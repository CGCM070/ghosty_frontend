import { Routes } from '@angular/router';
import { GhostComponent } from './component/ghost/ghost.component';
import { AuthComponent } from './component/auth/auth.component';
import { LandingComponent } from './component/landing/landing.component';


export const routes: Routes = [
    {
        path: '',
        redirectTo: 'landing',
        pathMatch: 'full'
    },
    { 
        path: 'landing', 
        component: LandingComponent 
    },
    { 
        path: 'ghost', 
        component: GhostComponent 
    },
    {
        path: 'auth',
        component: AuthComponent
    }
];