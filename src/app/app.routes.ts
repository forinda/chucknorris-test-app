import {Routes} from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => import('./pages/jokes-page/jokes-page').then(m => m.JokesPage),
  }
];
