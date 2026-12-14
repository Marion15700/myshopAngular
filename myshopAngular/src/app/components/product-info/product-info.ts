import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Reviews } from '../reviews/reviews';
import { ProductService } from '../../services/product-service';
import { CartService } from '../../services/cart-service';

@Component({
  selector: 'app-product-info',
  imports: [Reviews],
  templateUrl: './product-info.html',
  styleUrl: './product-info.css',
})
export class ProductInfo {

  private activatedRoute = inject(ActivatedRoute);
  private productService = inject(ProductService);
  private cartService = inject(CartService);

  productID:any;
  products:any[]=[];
  product:any={};
  

  ngOnInit(){
    //recuperation de l'id à partir de l'url/route actuelle
    this.productID = this.activatedRoute.snapshot.paramMap.get('id');
    console.log("productId : ",this.productID);

    this.productService.getProductById(this.productID).subscribe({
       next: (res:any) => {
          this.product = res;
        },
        error: (err) =>{
          console.log(err);
          alert("erreur recuperation produit!");
          
        }
    })

    //recuperation de la liste des produits
    // this.products = JSON.parse(localStorage.getItem('productsList') || '[]');
    // console.log(this.products);
    
    // this.product = this.products.find((p:any)=> p.id == this.productID);
    // console.log(this.product);

    
    
  }

  addToCart(productObj:any){
    this.cartService.addToCartServ();
  }
}
