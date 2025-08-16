import { Component,input,OnChanges,OnDestroy,OnInit, SimpleChanges } from '@angular/core';
import { Input } from '@angular/core';
@Component({
  selector: 'app-lifecycle-demo',
  imports: [],
  templateUrl: './lifecycle-demo.html',
  styleUrl: './lifecycle-demo.css'
})
export class LifecycleDemo implements OnInit, OnChanges, OnDestroy {

  @Input() title !:string;
  constructor(){
    console.log('1. Constructor is invoked: Component instance is created');

  }
  ngOnInit(): void {
    console.log('2. ngOnInit is invoked: Component initialization logic goes here');
  }
  ngOnChanges(changes: SimpleChanges)
  {
    console.log("3. ngOnInit: Component Initialized/changes detected");

  }
  ngOnDestroy(): void {
    console.log('4. ngOnDestroy is invoked: Cleanup logic goes here');
  }
}