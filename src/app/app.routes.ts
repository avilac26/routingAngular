import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Benefits } from './benefits/benefits';

export const routes: Routes = [
    {path: 'home', component: Home},
    {path: 'benefits', component: Benefits},
    {path: '', component: Home}
];
