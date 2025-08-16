import { Component } from '@angular/core';

@Component({
  selector: 'app-mine',
  imports: [],
  templateUrl: './mine.html',
  styleUrl: './mine.css'
})
export class Mine {
  productName = 'IKIGAI';
  productPrice = 40;
  addedToCart = false;
  addToCart() {
    this.addedToCart = true;
}
}
