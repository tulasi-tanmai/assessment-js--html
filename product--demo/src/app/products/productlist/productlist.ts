import { Component } from '@angular/core';
import { Product } from '../../models/product.model';
// adding your interface based on product
import { PriceFormatPipe } from '../../pipes/price-format-pipe';
import { Highlight } from '../../directives/highlight';
import { NgIf,NgClass,NgFor } from '@angular/common';

@Component({
  selector: 'app-product-list',
  imports: [NgIf,NgFor,NgClass,PriceFormatPipe,Highlight],
  templateUrl: './product-list.html',
  styleUrl: './product-list.scss'
})

export class Productlist {
  products :Product[] = [
    { id: 1, name: 'Wireless Mouse', price: 799, instock: true, description: 'Ergonomic wireless mouse' },
    { id: 2, name: 'Mechanical Keyboard', price: 2499, instock: true, description: 'RGB backlit keyboard' },
    { id: 3, name: 'Webcam 1080p', price: 1299, instock: false, description: 'Full HD webcam' },
    { id: 4, name: 'USB-C Hub', price: 1999, instock: true, description: '6-in-1 USB-C hub' },
    { id: 5, name: 'Laptop Stand', price: 999, instock: false, description: 'Aluminium laptop stand' }
  ];
}