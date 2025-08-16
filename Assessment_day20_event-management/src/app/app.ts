import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { EventList } from './components/event-list/event-list';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,EventList,CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'Event Management Portal';
}
