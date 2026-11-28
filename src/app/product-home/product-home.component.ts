import { Component } from '@angular/core';
import { Category } from '../Models/category';
import { Product } from '../Models/product';
import { ProductService } from '../services/product.service';
import { ProductListComponent } from '../product-list/product-list.component';
import { ProductDetailComponent } from '../product-detail/product-detail.component';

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
  selector: 'app-product-home',
  standalone: true,
  imports: [ProductListComponent,ProductDetailComponent],
  templateUrl: './product-home.component.html',
  styleUrl: './product-home.component.css'
})
export class ProductHomeComponent {
productList:Product[]=[];
categoryList:Category[]=categoryArray;
selectedProduct:Product=<Product>{};


constructor(
  /*Inject product service */
  private service: ProductService
){
  this.productList=this.service.getAll();
  console.log(this.productList);
}
viewProduct(productId:number){
  console.log('ViewProduct, ',productId);
  var item=this.service.getById(productId);
  if(item)
    this.selectedProduct=item;
  else
    this.selectedProduct=<Product>{};
  //this.selectedProduct=item?item:<Product>{};
 }
 
updateProduct(item:Product){ }
deleteProduct(productId:any){ }

filterProducts(categoryId:string){
  var products=this.service.getByCategoryId(parseInt(categoryId));
  this.productList=products??this.service.getAll();

 }

}