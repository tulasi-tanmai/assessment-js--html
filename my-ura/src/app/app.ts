import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {Mine} from './mine/mine';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Mine],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('my-ura');
}
