
import { Directive, ElementRef, HostListener, Input, Renderer2 } from '@angular/core';
@Directive({
  selector: '[appHighlight]'
})
export class Highlight {
  @Input('appHighlight') hightlightColor = '#ffffcc';//hightlight default
  private originalBackGround: string | null = " ";
  constructor(private el: ElementRef, private renderer: Renderer2) { 
    //capture any nline nbackground if preent
    this.originalBackGround = this.el.nativeElement.style.backgroundColor || '';
  }
  //mouse enter hover effect
  //mouse leave hover effect
  @HostListener('mouseenter') onEnter() {
    this.renderer.setStyle(this.el.nativeElement,'backgroundColor',this.hightlightColor);
    this.renderer.setStyle(this.el.nativeElement,'backshadow','0 6px14px rgba(0,0,0,0.08)');
    this.renderer.setStyle(this.el.nativeElement,'transform','translate(-3px)');
  }
  @HostListener('mouseleave') onLeave() {
    this.renderer.setStyle(this.el.nativeElement,'backgroundColor',this.hightlightColor);
    this.renderer.removeStyle(this.el.nativeElement,'boxshadow');
    this.renderer.removeStyle(this.el.nativeElement,'transform');
  }

}
