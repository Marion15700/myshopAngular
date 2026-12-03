import { Component, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-addproduct-form',
  imports: [FormsModule],
  templateUrl: './addproduct-form.html',
  styleUrl: './addproduct-form.css',
})
export class AddproductForm {
private activatedRoute = inject(ActivatedRoute);

  products:any[]=[];
  product:any={};
  productID:any;

  ngOnInit(){
    //recuperer id dans la route actuelle
    this.productID = this.activatedRoute.snapshot.paramMap.get('id');
    console.log("product id: ", this.productID);

    //recuperer les infos du produit a partir de son id
    this.products = JSON.parse(localStorage.getItem('productsList') || '[]');
    if (this.productID) {
      this.product = this.products.find((p:any) => p.id == this.productID);
      
    }
    
  }

  addOrEditProduct(productForm:NgForm){
    //modifier le produit
    if (this.productID) {
      let positionProduct = this.products.findIndex((p:any) => p.id == this.productID);
      console.log(this.products[positionProduct]);
      this.products[positionProduct] = this.product;

    } else {
       //ajouter le nouveau produit
    this.product.id = Date.now();
    //this.products= JSON.parse(localStorage.getItem("productsList") || "[]");
    this.products.push(this.product);
    alert("produit ajouté!");
    productForm.resetForm();
    }

    localStorage.setItem("productsList", JSON.stringify(this.products));
    
  }
}
