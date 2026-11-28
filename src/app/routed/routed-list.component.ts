import { Component, OnInit } from '@angular/core';
import { Product } from '../Models/product';
import { ProductService } from '../services/product.service';
import { NgFor } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductApiService } from '../services/product-api.service';

@Component({
  selector: 'app-routed-list',
  standalone: true,
  imports: [NgFor,RouterLink],
  templateUrl: './routed-list.component.html',
  styleUrl: './routed-list.component.css'
})
export class RoutedListComponent implements OnInit{
  productList:Product[]=[];
  constructor(
    private service:ProductService,
    private apiService:ProductApiService
  ){

  }
  ngOnInit(){
    //this.productList=this.service.getAll();
    this.apiService.getAllProducts().subscribe(
      (response)=>{
        console.log(response);
        this.productList=response;
      },
      (err)=>{ //handle errors if any, while fetching
        console.error(err);
      },
      ()=>{ //completed, the operation has completed
        console.log('GetAllProducts() Done');
      }
    );
  }
}
