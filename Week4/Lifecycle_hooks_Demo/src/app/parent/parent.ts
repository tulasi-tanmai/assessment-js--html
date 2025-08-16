import { Component } from '@angular/core';
import { LifecycleDemo } from '../lifecycle-demo/lifecycle-demo';

@Component({
  selector: 'app-parent',
  imports: [LifecycleDemo,],
  templateUrl: './parent.html',
  styleUrl: './parent.css'
})
export class Parent {

  parentTitle='Hello from Parent Component..!!!';

  changeTitle() {
    this.parentTitle = 'Title Changes at '+ new Date().toLocaleDateString();

  }
  removeChild=true;
}
 


