export interface Product {
    id:string;
    name:string;
    description:string;
    price:number;
    imgURL:string;

    //declaration d'une methode
    getPriceWithTax():number;
}

//l'interface definie la structure, se mets a la place de mettre any partout

