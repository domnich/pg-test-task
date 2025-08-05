import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'list-page',
    loadComponent: () => import('./pages/list-page/list-page.component').then(m => m.ListPageComponent)
  },
  {
    path: 'favorites',
    loadComponent: () => import('./pages/favorites/favorites.component').then(m => m.FavoritesComponent)
  },
  {
    path: 'book-details/:id',
    loadComponent: () => import('./pages/book-details/book-details.component').then(m => m.BookDetailsComponent)
  },
  {
    path: '',
    redirectTo: '/list-page',
    pathMatch: 'full'
  },
  {
    path: '**',
    redirectTo: '/list-page'
  }
];
