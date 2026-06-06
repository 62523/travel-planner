import { Routes } from '@angular/router';
import { Home } from './MyComponents/home/home';


import { ApiWeather } from './MyComponents/api-weather/api-weather';
import { Maincrud } from './MyComponents/crud/maincrud/maincrud';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'home', component: Home },
  

    {path:'apiWeather',component:ApiWeather},
    {path:'crud',component:Maincrud}

];
