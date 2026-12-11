import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { ProductService } from '../../services/product-service';

@Component({
  selector: 'app-products-table',
  imports: [],
  templateUrl: './products-table.html',
  styleUrl: './products-table.css',
})
export class ProductsTable {

  //constructor(private router: Router){}
  private router = inject(Router); //pour nouvelles version d'angular
  private productService = inject(ProductService);

 


isConnected:boolean=true;

//declarer un tableau ds ts
productsTab:any[]=[];

ngOnInit(){
  //this.productsTab = JSON.parse(localStorage.getItem('productsList') || '[]');
  this.loadProducts();
  
}

loadProducts(){
  this.productService.getAllProducts().subscribe({
    next: (res:any) =>{
      console.log(res);
      
      this.productsTab = res;
    },
    error: (err) => {
      console.log(err);
      alert("erreur de recuperation de la liste des produits");
      
    }
  })
}

 getPriceStyle(price:number){
    if (price<= 10) {
      return {color : 'blue'}
    } else if (price <=25){
      return {color: 'green'}
    }else {
      return {color:'red'}
    }
  }

 display(id:any){
  this.router.navigate(["/productInfo", id]);

}

goToEdit(id:any){
  this.router.navigate(["/editProducts", id]);
}

  deleteproduct(id: string) {
    this.productService.deleteProduct(id).subscribe({
      next: (res: any) => {
        //pour mettre a jours le tableau après suppression: loadProducts()
        this.loadProducts();
        alert("produit supprimé avec succès!")
      },
      error: (err) => {
        console.log(err);
        alert("erreur lors de la suppression du produit!")
    }
  })
}

}