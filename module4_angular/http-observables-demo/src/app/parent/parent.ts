import { Component,OnInit ,inject} from '@angular/core';
import { DataService } from '../data-service';
import { FormGroup, FormControl } from '@angular/forms';


@Component({
  selector: 'app-parent',
  imports: [],
  templateUrl: './parent.html',
  styleUrl: './parent.css'
})




@Component({
  selector: 'app-root',
  templateUrl: './app.component.html'
})
export class AppComponent implements OnInit {
  users: any[] = [];

  userForm = new FormGroup({
    name: new FormControl(''),
    email: new FormControl('')
  });

  constructor(private userService: dataservice) {}

  ngOnInit() {
    this.userService.getUsers().subscribe(data => this.users = data);
  }

  onSubmit() {
    console.log('Form submitted:', this.userForm.value);
  }
}