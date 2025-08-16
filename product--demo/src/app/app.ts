import { Component, signal } from '@angular/core';
import { PriceFormatPipe } from './pipes/price-format-pipe';
import { Highlight } from './directives/highlight';
import { Productlist } from './products/productlist/productlist';
import { appConfig } from './app.config';
import { BrowserModule } from '@angular/platform-browser';


// it is safer to declare above directives and pipes in root

// @NgModule({
//    declerations: [ 
//    App,
//    ProductList,
//    PriceFormatPipe,
//    Highlight],
//    imports : [
//     BrowserModule
//    ],
//    providers : []
//  })


 @Component({
   selector: 'app-root',
   imports: [Productlist],
   templateUrl: './app.html',
   styleUrl: './app.css'
 })

// @NgModule({
//   declerations: [ 
//   AppComponent,ProductList,PriceFormatPipe,Highlight],..
// })


export class App {
  protected readonly title = signal('product-demo');
}