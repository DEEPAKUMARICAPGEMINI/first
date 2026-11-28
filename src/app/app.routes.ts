import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { ProductManagementComponent } from './product-management/product-management.component';

import { ProductHomeComponent } from './product-home/product-home.component';
import { LoginComponent } from './login/login.component';
import { PageNotFoundComponent } from './page-not-found.component';
import { CategoryComponent } from './category-management/category.component';
import { RoutedListComponent } from './routed/routed-list.component';
import { RoutedCreateComponent } from './routed/routed-create.component';
import { RoutedUpdateComponent } from './routed/routed-update.component';
import { RoutedDeleteComponent } from './routed/routed-delete.component';
import { RoutedDetailsComponent } from './routed/routed-details.component';
import { authGuard } from './auth.guard';

export const routes: Routes = [
    {path:'home',component:HomeComponent},
    {path:'product-manager',component:ProductManagementComponent},
    {path:'category-manager',component:CategoryComponent},
    {path:'product-home',component:ProductHomeComponent},
    {path:'login',component:LoginComponent},
    {
        path: 'routed',
        canActivate:[authGuard],
        
        children:[
            {path:'list',component:RoutedListComponent},
             {path:'create',component:RoutedCreateComponent},
              {path:'update/:id',component:RoutedUpdateComponent},
               {path:'delete/:id',component:RoutedDeleteComponent},
                {path:':id',component:RoutedDetailsComponent},
                {path:'',redirectTo:'/home',pathMatch:'full'}
        ]
    },
    {path:'',redirectTo:'/home',pathMatch:'full'},
    {path:'**',component: PageNotFoundComponent}
];
