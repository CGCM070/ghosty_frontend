import { Routes } from '@angular/router';
import { GhostComponent } from './component/ghost/ghost.component';
import { AuthComponent } from './component/auth/auth.component';


export const routes: Routes = [
    {
        path: '',
        redirectTo: 'auth',
        pathMatch: 'full'
    },
    { path: 'ghost', component: GhostComponent },

    {
        path: 'auth',
        component: AuthComponent
    }
];