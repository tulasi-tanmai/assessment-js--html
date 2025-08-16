import { Component } from '@angular/core';
import { Child } from '../child/child';
@Component({
  selector: 'app-parent',
  imports: [Child],
  templateUrl: './parent.html',
  styleUrl: './parent.css'
})
export class Parent {
  message='';//hold last message from child

  receiveMessage(msg:string){
    this.message=msg;//update local state->view updtaes
  }

}
