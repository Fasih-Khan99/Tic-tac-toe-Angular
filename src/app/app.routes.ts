import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        pathMatch: 'full',
        loadComponent: () => {
            return import('./home/home.component').then((m) => m.HomeComponent);   //module.HomeComponent
        },
    },
    {
        path: 'board',
        loadComponent: () => {
            return import('./components/board/board.component').then((m) => m.BoardComponent);   //module.HomeComponent
        },
    },
];
