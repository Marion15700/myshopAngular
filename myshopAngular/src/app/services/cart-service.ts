import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class CartService {

  //nbr de produit ds le panier
  cartCount= signal(0);

  //ajouter un produit au panier
  addToCartServ(){
    this.cartCount.update(count => count +1);
  }
}
