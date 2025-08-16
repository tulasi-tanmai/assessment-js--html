import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../models/product.model';
import { ProductDetails } from '../product-details/product-details';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, ProductDetails],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {
  products: Product[] = [
    { name: 'Laptop', price: 75000 },
    { name: 'Smartphone', price: 35000 },
    { name: 'Headphones', price: 2000 }
  ];
  selectedProduct?: Product;
  feedbackMessage = '';

  selectProduct(product: Product) {
    this.selectedProduct = product;
  }

  receiveFeedback(feedback: string) {
    this.feedbackMessage = feedback;
  }


}
