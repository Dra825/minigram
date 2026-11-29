import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Home } from './page/home/home';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'login', component: Login },
  { path: 'create-post', loadComponent: () => import('./pages/create-post/create-post').then(m => m.CreatePost) }
];
