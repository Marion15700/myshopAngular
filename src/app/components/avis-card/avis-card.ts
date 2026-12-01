import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-avis-card',
  imports: [],
  templateUrl: './avis-card.html',
  styleUrl: './avis-card.css',
})
export class AvisCard {
  @Input() obj:any;

}
