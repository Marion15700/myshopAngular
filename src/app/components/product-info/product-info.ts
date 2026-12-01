import { Component } from '@angular/core';
import { AvisCard } from '../avis-card/avis-card';

@Component({
  selector: 'app-product-info',
  imports: [AvisCard],
  templateUrl: './product-info.html',
  styleUrl: './product-info.css',
})
export class ProductInfo {
  avis:any[]=[
    {
      "name": "Randy",
      "stars": "★★★★★",
      "remarques": "Très bonne qualité, je recommande. Le tissu est agréable.",
      "date": "20/11/2026",
    },
    {
      "name": "Marion",
      "stars": "★★★★☆",
      "remarques": "Belle chemise, livraison rapide. Je suis satisfaite.",
      "date": "22/11/2026",

    },
    {
      "name": "Rhiannone",
      "stars": "★★★☆☆",
      "remarques": "Produit conforme à la description.",
      "date": "25/11/2026",

    }
  ];

  //s'execute une seule fois lors de l'ouverture composant
  //ngOnInit(){
    //this.avis = JSON.parse(localStorage.getItem('avisList') || '[]');
    //console.log(this.avis);
    
 // }

}
