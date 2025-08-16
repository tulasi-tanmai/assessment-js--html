import { Component,inject } from '@angular/core';
import { Data } from '../data';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-posts',
  imports: [CommonModule],
  templateUrl: './posts.html',
  styleUrl: './posts.css'
})
export class Posts {
  dataservice = inject(Data);
  posts: any[] = [];

  constructor() {
    this.loadPosts();
  }

  loadPosts() {
    this.dataservice.getPost().subscribe((todos) => {
      this.posts = todos;
    } );
  }
}