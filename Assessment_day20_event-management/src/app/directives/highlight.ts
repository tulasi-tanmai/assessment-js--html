import { Directive , ElementRef, Input, OnInit } from '@angular/core';

@Directive({
  selector: '[appHighlight]'
})
export class Highlight implements OnInit {
  @Input('appHighlight') price = 0;
  constructor(private el: ElementRef) { }
  ngOnInit(): void {
    if (this.price > 2000) {
      this.el.nativeElement.style.backgroundColor = 'lightgoldenrodyellow';
      this.el.nativeElement.style.transition = 'background-color 0.5s ease';
    }
  }



}
