import { Routes, Router } from '@angular/router';
import { inject } from '@angular/core';
import { NailApiService } from './services/nail-api.service';
export const routes: Routes = [
 {path:'',redirectTo:'login',pathMatch:'full'},
 {path:'login',loadComponent:()=>import('./pages/login/login.page').then(m=>m.LoginPage)},
 {path:'salon',canActivate:[() => {
    const api = inject(NailApiService);
    return api.user ? true : inject(Router).parseUrl('/login');
  }],loadComponent:()=>import('./pages/salon/salon.page').then(m=>m.SalonPage)},
 {path:'**',redirectTo:'login'}
];