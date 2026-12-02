import { Component } from '@angular/core';
import { Articles } from '../articles/articles';
import { Carousel } from '../carousel/carousel';

@Component({
  selector: 'app-product-page',
  imports: [Articles, Carousel],
  templateUrl: './product-page.html',
  styleUrl: './product-page.css',
})
export class ProductPage {

  products:any[]=[];

  //s'execute une seule fois lors de l'ouverture composant
  ngOnInit(){
    this.products = JSON.parse(localStorage.getItem('productsList') || '[]');
    console.log(this.products);
    
  }

  onDeleteProduct(id:any){
    console.log("hello from product-page.ts", id);

    //pour supprimer le produit
    //filter(): méthode js permet de parcourir un tableau et de créer un nouveau tableau contenant uniquement les elements qui respact une condition
    let productsList =  this.products.filter((product:any)=> product.id !== id);

    //mettre a jour le LS
    localStorage.setItem('productsList', JSON.stringify(productsList));

    //mettre a jour la listeaffiche ds le composant
    this.products = productsList;
  }
}
