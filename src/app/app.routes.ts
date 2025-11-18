import { Routes } from '@angular/router';
import { GuardiasComponent } from './guardias/guardias';
import { Login } from './login/login';
import { Inicio } from './inicio/inicio';
export const routes: Routes = [
    {path:'', component: Inicio},
    {path:'principal', component: GuardiasComponent},
    {path: 'login', component: Login},
];
