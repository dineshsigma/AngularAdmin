import { Routes } from '@angular/router';
import { Login } from "./views/auth/login/login";
import { Auth } from './layouts/auth/auth';
import { Dashboard } from './views/admin/dashboard/dashboard';
import { Settings } from './views/admin/settings/settings';
import { Tables } from './views/admin/tables/tables';
import { Maps } from './views/admin/maps/maps';
import { Profile } from './views/profile/profile';
import { Landing } from './views/landing/landing';
import { Index } from './views/index';

export const routes: Routes = [
    {
    path: "auth",
    //component: Auth,
    children: [
      { path: "login", component: Login },
    //   { path: "register", component: RegisterComponent },
      { path: "", redirectTo: "login", pathMatch: "full" },
    ],
  },
   {
    path: "admin",
    // component: AdminComponent,
    children: [
      { path: "dashboard", component: Dashboard },
      { path: "settings", component: Settings },
      { path: "tables", component: Tables },
      { path: "maps", component: Maps },
      { path: "", redirectTo: "dashboard", pathMatch: "full" },
    ],
  },
   // no layout views
  { path: "profile", component: Profile },
  { path: "landing", component: Landing },
  { path: "", component: Index },
  { path: "**", redirectTo: "", pathMatch: "full" },
];
