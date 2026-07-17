import { Routes } from '@angular/router';
import { Login } from "./views/auth/login/login";
import { Auth } from './layouts/auth/auth';

export const routes: Routes = [
    {
    path: "auth",
    //component: Auth,
    children: [
      { path: "login", component: Login },
    //   { path: "register", component: RegisterComponent },
      { path: "", redirectTo: "login", pathMatch: "full" },
    ],
  }
];
