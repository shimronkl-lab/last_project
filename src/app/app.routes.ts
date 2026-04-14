import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Product } from './product/product';
import { Detailpage } from './detailpage/detailpage';
import { Contact } from './contact/contact';
import { About } from './about/about';

export const routes: Routes = [
    {path:"",component:Home},
    {path:"about",component:About},
    {path:"product",component:Product},
    {path:'product/:id',component:Detailpage},
    {path:"contact",component:Contact},
];
