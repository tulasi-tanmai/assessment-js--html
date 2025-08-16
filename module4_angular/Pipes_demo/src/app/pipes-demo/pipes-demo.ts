import { Component } from '@angular/core';
import { DatePipe,CurrencyPipe,UpperCasePipe,LowerCasePipe,PercentPipe,DecimalPipe,SlicePipe} from '@angular/common';

@Component({
  selector: 'app-pipes-demo',
  imports: [DatePipe,CurrencyPipe,UpperCasePipe,LowerCasePipe,DecimalPipe,PercentPipe,SlicePipe],
  templateUrl: './pipes-demo.html',
  styleUrl: './pipes-demo.css'
})
export class PipesDemo {
  //declaring variable 
  // declaring variables where values needs basic transformation
  todaysDate: Date = new Date();
  productPrice: number = 1234.56;
  welcomeMessage: string = 'Welcome to Angular Pipes!';
  productRating: number = 4.5678;
  discount: number = 0.25;
  productName: string = 'Angular E Book';

}
