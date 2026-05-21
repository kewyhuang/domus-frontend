import { Routes } from '@angular/router';
// Trocamos LoginComponent por Login:
import { Login } from './features/auth/login/login';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  
  // Trocamos LoginComponent por Login aqui também:
  { path: 'login', component: Login }
];