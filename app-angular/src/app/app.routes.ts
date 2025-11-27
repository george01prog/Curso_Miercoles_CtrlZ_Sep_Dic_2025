import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { JorgeMartinez } from './pages/jorge-martinez/jorge-martinez';
import { KarollMolina } from './pages/karoll-molina/karoll-molina';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'jorge-martinez', component: JorgeMartinez },
  { path: 'karoll-molina', component: KarollMolina },
  { path: '**', redirectTo: '' }
];