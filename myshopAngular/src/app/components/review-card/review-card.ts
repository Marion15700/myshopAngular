import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-review-card',
  imports: [],
  templateUrl: './review-card.html',
  styleUrl: './review-card.css',
})
export class ReviewCard {
  @Input()reviewInput:any;
  @Output() deleteReviewcard = new EventEmitter;

  deleteReview(id:any){
    this.deleteReviewcard.emit(id);
  }
}
