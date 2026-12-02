import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-addproduct-form',
  imports: [FormsModule],
  templateUrl: './addproduct-form.html',
  styleUrl: './addproduct-form.css',
})
export class AddproductForm {
  products:any[]=[];
  product:any={};

  addProduct(productForm:NgForm){
    console.log(this.product);

    //ajouter le nouveau produit
    this.product.id = Date.now();
    this.products= JSON.parse(localStorage.getItem("productsList") || "[]");
    this.products.push(this.product);
    localStorage.setItem("productsList", JSON.stringify(this.products));
    alert("produit ajouté!");
    productForm.resetForm();
  
  }
}
