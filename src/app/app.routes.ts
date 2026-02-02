import { Routes } from '@angular/router';

import {ListComponent} from './domains/products/pages/list/list';
import { About } from './domains/info/pages/about/about';


export const routes: Routes = [
    {
        path: '',
        component: ListComponent
    },
    {
        path: 'about',
        component: About
    }
];
