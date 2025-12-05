import { Routes } from '@angular/router';

export const routes: Routes = [

    {
        path: "",
        loadComponent: () => import('./shared/ui/layout/layout').then(m => m.Layout),

        children: [
            {
                path: 'caja',
                loadChildren: () =>
                    import('./cash/missings/missings.routes').then(m => m.missingsRoutes),
            },
            {
                path: 'distribucion',
                loadChildren: () =>
                    import('./distribution/preauthorizeds/preauthorized.routes').then(m => m.preauthorizedRoutes),
            },
        ]
        // children: [
        //     {
        //         path: 'faltantes',
        //         loadChildren: () => import('./missings/missings.routes').then(m => m.routes)
        //     },
        //     {
        //         path: '',
        //         redirectTo: 'faltantes',
        //         pathMatch: 'full',
        //     }
        // ]

    },
    {
        path: '**',
        redirectTo: 'panel'
    },
];
