import { Routes } from '@angular/router';
import { HomePage } from './Shared/Pages/home-page/home-page';

export const routes: Routes = [
  {
    path: '',
    component: HomePage,
  },
  {
    path:'country',
    loadChildren:()=>import('./County/county.routes')
  },
  {
    path:'*',
    redirectTo:''
  }
];
