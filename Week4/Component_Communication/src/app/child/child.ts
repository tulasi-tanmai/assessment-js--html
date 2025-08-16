import { Component,EventEmitter,Input,Output } from '@angular/core';

@Component({
  selector: 'app-child',
  imports: [],
  templateUrl: './child.html',
  styleUrl: './child.css'
})
export class Child {
  @Input() childMessage!:string;//receiving data from parent
  @Output() messageEvent=new EventEmitter<string>();//sending events to parents

  sendMessage(){
    this.messageEvent.emit("Hello fro child...");//emit payload to parent
  }

}
