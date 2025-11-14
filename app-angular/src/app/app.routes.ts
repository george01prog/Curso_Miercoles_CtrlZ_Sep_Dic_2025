import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { JorgeMartinez } from './pages/jorge-martinez/jorge-martinez';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'jorge-martinez', component: JorgeMartinez },
  { path: '**', redirectTo: '' }
];
