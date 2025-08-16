
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Parent } from './parent/parent';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';


import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { LoggingInterceptor } from './login-interceptor-interceptor';

@NgModule({
  providers: [
    { provide: HTTP_INTERCEPTORS, useClass: LoggingInterceptor, multi: true }
  ]
})

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Parent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  // protected readonly title = signal('http-observables-demo');
  //calling getpost from data service class
   title = 'http-observables-demo';
}
