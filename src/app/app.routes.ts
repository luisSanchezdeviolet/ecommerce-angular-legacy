import { Routes } from '@angular/router';

import { Layout } from '@shared/components/layout/layout';
import { ProductDetail } from '@products/pages/product-detail/product-detail';
import {ListComponent} from '@products/pages/list/list';
import { About } from '@info/pages/about/about';
import { NotFound } from '@info/pages/not-found/not-found';


export const routes: Routes = [
    {
        path: '',
        component: Layout,
        children: [
            {
                path: '',
                component: ListComponent
            },
            {
                path: 'about',
                component: About
            },
            {
                path: 'product/:id ',
                component: ProductDetail
            },
            
        ]
    },
    {
        path: '**',
        component: NotFound
    }
];
