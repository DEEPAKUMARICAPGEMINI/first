import { Component } from '@angular/core';
import { Category } from '../Models/category';
const categoryArray:Category[]=[
new Category(1,'Grocery','Veggies'),
new Category(2,'Decor','Flowers'),
new Category(3,'Electronics','Phone')

];
@Component({
  selector: 'app-category',
  standalone: true,
  imports: [],
  templateUrl: './category.component.html',
  styleUrl: './category.component.css'
})
export class CategoryComponent {
categoryList:Category[]=categoryArray;
}
