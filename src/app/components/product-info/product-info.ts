import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Reviews } from '../reviews/reviews';

@Component({
  selector: 'app-product-info',
  imports: [Reviews],
  templateUrl: './product-info.html',
  styleUrl: './product-info.css',
})
export class ProductInfo {

  private activatedRoute = inject(ActivatedRoute);
  productID:any;
  products:any[]=[];
  product:any={};

  ngOnInit(){
    //recuperation de l'id à partir de l'url/route actuelle
    this.productID = this.activatedRoute.snapshot.paramMap.get('id');
    console.log("productId : ",this.productID);

    //recuperation de la liste des produits
    this.products = JSON.parse(localStorage.getItem('productsList') || '[]');
    console.log(this.products);
    
    this.product = this.products.find((p:any)=> p.id == this.productID);
    console.log(this.product);

    
    
  }
}
