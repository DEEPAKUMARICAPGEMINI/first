import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { AppHeaderComponent } from './app-header/app-header.component';
import { AppFooterComponent } from './app-footer/app-footer.component';
import { ProductManagementComponent } from './product-management/product-management.component';
import { CategoryComponent } from './category-management/category.component';
import { ProductHomeComponent } from './product-home/product-home.component';
import { LoginComponent } from './login/login.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,AppHeaderComponent,AppFooterComponent,
    //ProductManagementComponent,
    // CategoryComponent,
    // 
    // ProductHomeComponent,
    // LoginComponent
    ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'first-app';
  appName="Angular"
}
