import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-articles',
  imports: [],
  templateUrl: './articles.html',
  styleUrl: './articles.css',
})
export class Articles {
  //recuperer les parametres
  @Input() obj:any;

  //envoyer un evenement
  @Output() deleteProd = new EventEmitter;

  delete(id:any){
    this.deleteProd.emit(id);

  }

}
