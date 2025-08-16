import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CourseList } from './components/course-list/course-list';
import { CourseDetail } from './components/course-detail/course-detail';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,CommonModule,CourseDetail,CourseList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'EduLearn - Course Manager';

  // reference to currently selected course
  selectedCourse?: any;

  // Handler for event emitted by CourseListComponent
  onCourseSelected(course: any) {
    this.selectedCourse = course;
  }
}
