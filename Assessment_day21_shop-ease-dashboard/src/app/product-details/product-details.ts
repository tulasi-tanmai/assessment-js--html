import { Component , Input, Output, EventEmitter} from '@angular/core';
import { Product } from '../models/product.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product-details',
  imports: [CommonModule, FormsModule],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css'
})
export class ProductDetails {
  @Input() product: Product | undefined;
  @Output() feedbackEvent = new EventEmitter<string>();

  feedbackText = '';

  sendFeedback() {
    if (this.feedbackText.trim()) {
      this.feedbackEvent.emit(this.feedbackText);
      this.feedbackText = '';
    }
  }
}
