import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-products-table',
  imports: [],
  templateUrl: './products-table.html',
  styleUrl: './products-table.css',
})
export class ProductsTable {

  //constructor(private router: Router){}
  private router = inject(Router); //pour nouvelles version d'angular

 


isConnected:boolean=true;

//declarer un tableau ds ts
productsTab:any[]=[];

ngOnInit(){
  this.productsTab = JSON.parse(localStorage.getItem('productsList') || '[]');
  console.log(this.productsTab);
  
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
deleteproduct(id:any){
  console.log("produit supprimé!");
  
}

 
}
