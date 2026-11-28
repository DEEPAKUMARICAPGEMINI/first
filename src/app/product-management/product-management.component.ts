import { Component } from '@angular/core';
import { Product } from '../Models/product';
import {Category} from '../Models/category';
const productsArray: Product[]=[
  new Product(11,'Markers',10,100,true,1),
  new Product(12,'Scissors',20,200,false,2),
  new Product(13,'Pen',30,300,true,1),
  new Product(14,'Geometry',40,400,false,2),
  new Product(15,'Ruler',50,500,true,3)
];
const categoryArray:Category[]=[
new Category(1,'Grocery','Veggies'),
new Category(2,'Decor','Flowers'),
new Category(3,'Electronics','Phone')

];

@Component({
  selector: 'app-product-management',
  standalone: true,
  imports: [],
  templateUrl: './product-management.component.html',
  styleUrl: './product-management.component.css'
})
export class ProductManagementComponent {
  //properties
  productList:Product[]=productsArray;
  categoryList:Category[]=categoryArray ;
  showMsgDiv:boolean=false;
  searchProducts(categoryId:string){
  if(categoryId=="0"){
    this.productList=productsArray;//reset the list
    this.showMsgDiv=false;
  }else{
    var filteredProducts=productsArray.filter(
      x=>x.categoryId==parseInt(categoryId)
    );
    if(filteredProducts.length){
       this.productList=filteredProducts;
    this.showMsgDiv=false;
    }
   
  else{
    this.productList=[];
  }
    
  }
  }
}
