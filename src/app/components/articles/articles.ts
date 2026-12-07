import { CurrencyPipe, TitleCasePipe } from '@angular/common';
import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { Router } from '@angular/router';
import { ReversePipe } from '../../pipes/reverse-pipe';

@Component({
  selector: 'app-articles',
  imports: [TitleCasePipe, CurrencyPipe, ReversePipe],
  templateUrl: './articles.html',
  styleUrl: './articles.css',
})
export class Articles {
  private router = inject(Router);
  //recuperer les parametres
  @Input() obj:any;

  //envoyer un evenement
  @Output() deleteProd = new EventEmitter;

  delete(id:any){
    this.deleteProd.emit(id);

  }

  display(id:any){
    this.router.navigate(["/productInfo", id])
  }

}
