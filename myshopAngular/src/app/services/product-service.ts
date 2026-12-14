import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Product } from '../interfaces/product';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  //destination vers notre BE
  productURL:string = "http://localhost:3000/products";

  //livreur
  private httpClient = inject(HttpClient);


  //recuperation de la liste des produits
  getAllProducts(){
    return this.httpClient.get<Product[]>(this.productURL);
  }

  //ajouter un produit
  //reponse: string, boolean, produitObj + id auto generé
  addProduct(productObj:Product){
    return this.httpClient.post(this.productURL, productObj);
  }

  //recuperer un produit par son id
  //reponse: productObj || null
  getProductById(id:string){
   // return this.httpClient.get(this.productURL + "/" + id);
   //OU
   return this.httpClient.get(`${this.productURL}/${id}`);
  }

  //supprimer un produit par son id
  //reponse sous forme string || boolean
  deleteProduct(id:string){
    return this.httpClient.delete(this.productURL + '/' + id);
  }

  //pour modifier un produit
  //reponse sous forme string ou boolean ou productObj+id
  updateProduct(productObj:Product){
    return this.httpClient.put(this.productURL + '/' + productObj.id, productObj);
  }
}
