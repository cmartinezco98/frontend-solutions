import { Routes } from '@angular/router';

export const missingsRoutes: Routes = [
    {
        path: '',
        redirectTo: 'gestion',
        pathMatch: 'full'
    }
    ,
    {
        path: 'gestion',
        loadComponent: () => import('./features/missings-management/missings-management').then(m => m.MissingsManagement)
    }, {
        path: 'trazabilidad',
        loadComponent: () => import('./features/missings-traceability/missings-traceability').then(m => m.MissingsTraceability)
    }

];
