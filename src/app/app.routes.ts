import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: 'dashboard',
        loadComponent: () => import('./gifs/pages/dashboard-page/dashboard/dashboard'),
        children: [
                {
                path: 'trending',
                loadComponent: () => import('./gifs/pages/trending-page/trending/trending')
            },
            {
                path: 'search',
                loadComponent: () => import('./gifs/pages/search-page/search/search')
            },
            {
                path: '**',
                redirectTo: 'trending'
            }
        ]
    },
    {
        path: '**',
        redirectTo: 'dashboard'
    }

];
