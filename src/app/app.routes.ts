import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Recipes } from './recipes/recipes';
import { About } from './about/about';
import { Contact } from './contact/contact';
import { Login } from './login/login';
import { Register } from './register/register';
import { Profile } from './profile/profile';
import { Collection } from './collection/collection';
import { View } from './view/view';
import { Pnf } from './pnf/pnf';
import { authGuard } from './gaurds/auth-guard';
import { adminAuthGuard } from './gaurds/admin-auth-guard';

export const routes: Routes = [
    //  Lazy Loading module :  http://localhost:4200/admin
    {
        path:'admin',canActivate:[adminAuthGuard],loadChildren:()=>import('./admin/admin-module').then(module=>module.AdminModule)
    },

    // http://localhost:4200/ -Home
    {
        path:"", component:Home, title:"Home"
    },
    // http://localhost:4200/recipes -Recipes
    {
        path:"recipes", component:Recipes, title:"All Recipes"
    },
    // http://localhost:4200/ -about
    {
        path:"about", component:About, title:"About"
    },
    // http://localhost:4200/ -contact
    {
        path:"contact", component:Contact, title:"Contact"
    },
    // http://localhost:4200/ -login
    {
        path:"login", component:Login, title:"Login"
    },
    // http://localhost:4200/ -register
    {
        path:"register", component:Register, title:"Register"
    },
    // http://localhost:4200/ -profile
    {
        path:"profile", canActivate:[authGuard] ,component:Profile, title:"Profile"
    },
    // http://localhost:4200/ -collection
    {
        path:"recipes/save", canActivate:[authGuard] , component:Collection, title:"User Collection"
    },
    // http://localhost:4200/id -View
    {
        path:"recipes/:id", canActivate:[authGuard] , component:View, title:"View recipe"
    },
    // http://localhost:4200/shdvjhf -PNF
    {
        path:"**", component:Pnf, title:"Page not Found"
    },

    
];
