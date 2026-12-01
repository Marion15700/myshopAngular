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
}
