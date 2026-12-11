import { Component, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../../services/product-service';

@Component({
  selector: 'app-addproduct-form',
  imports: [FormsModule],
  templateUrl: './addproduct-form.html',
  styleUrl: './addproduct-form.css',
})
export class AddproductForm {
private activatedRoute = inject(ActivatedRoute);
private productService = inject(ProductService);
//service angular permet de controler la dectection des changements
//private  cdr = inject(ChangeDetectorRef);

  products:any[]=[];
  product:any={};
  productID:any;

  ngOnInit(){
    //recuperer id dans la route actuelle
    this.productID = this.activatedRoute.snapshot.paramMap.get('id');
    console.log("product id: ", this.productID);

    //appel au service
    if (this.productID) {
      this.productService.getProductById(this.productID).subscribe({
        next: (res: any) => {
          console.log(res);
          this.product = res;
          //this.cdr.detectChanges();
          // detectChanges verifie la detection des changements
        },
        error: (err) => {
          console.log(err);
          alert("erreur de recuperartion produit par son id")

        }
      })
    }


    //recuperer les infos du produit a partir de son id
    // this.products = JSON.parse(localStorage.getItem('productsList') || '[]');
    // if (this.productID) {
    //   this.product = this.products.find((p:any) => p.id == this.productID);
      
    // }
    
  }

  addOrEditProduct(productForm:NgForm){

    //modifier le produit
    if (this.productID) {
      this.productService.updateProduct(this.product).subscribe({
        next: (res:any) => {
          alert("produit modifié avec succes!")
        },
        error: (err) =>{
          console.log(err);
          alert("erreur modification produit!");
          
        }
      })

    } else {
      //appel au service pour ajout produit
      this.productService.addProduct(productForm.value).subscribe({
        next: (res:any) => {
          alert("produit ajouté avec succes!");
          productForm.resetForm();
        },
        error: (err) =>{
          console.log(err);
          alert("erreur ajout produit!");
          
        }
      })
      //.subscribe lance la requete et recupere la reponse


////modifier le produit avec LS
      //if (this.productID) {
    //   let positionProduct = this.products.findIndex((p:any) => p.id == this.productID);
    //   console.log(this.products[positionProduct]);
    //   this.products[positionProduct] = this.product;
    // }
       //ajouter le nouveau produit avec local storage
    //this.product.id = Date.now();
    //this.products= JSON.parse(localStorage.getItem("productsList") || "[]");
    //this.products.push({...this.product});
    //localStorage.setItem("productsList", JSON.stringify(this.products));
    //alert("produit ajouté!");
    //productForm.resetForm();
    } 
  }
}
