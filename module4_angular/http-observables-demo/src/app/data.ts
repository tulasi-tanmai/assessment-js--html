import { inject,Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Data {//service in angular
  
  
  private apiUrl='https://jsonplaceholder.typicode.com/posts';
  constructor(private http:HttpClient){}


  getPost():Observable<any>{
    return this.http.get(this.apiUrl);
  }
}
