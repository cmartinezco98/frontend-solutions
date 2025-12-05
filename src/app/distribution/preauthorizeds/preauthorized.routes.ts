import { Routes } from '@angular/router';

export const preauthorizedRoutes: Routes = [

    {
        path: 'retornar-preautorizado',
        loadComponent: () => import('./features/preauthorized-return/preauthorized-return').then(m => m.PreauthorizedReturn)
    }
    // , {
    //     path: 'trazabilidad',
    //     loadComponent: () => import('./features/missings-traceability/missings-traceability').then(m => m.MissingsTraceability)
    // }

];
