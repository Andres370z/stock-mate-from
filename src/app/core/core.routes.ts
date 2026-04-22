import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Restaurant } from './restaurant/restaurant';
import { Profile } from './profile/profile';
import { Finance } from './finance/finance';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'restaurant', component: Restaurant },
    {
        path: 'inventory', loadChildren: () =>
            import('./inventory/inventory.module').then((m) => m.InventoryModule)
    },
    { path: 'profile', component: Profile },
    { path: 'finance', component: Finance },
]