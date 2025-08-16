import { Component, EventEmitter, Output  } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Course } from '../../models/course.model';
@Component({
  selector: 'app-course-list',
  imports: [CommonModule],
  templateUrl: './course-list.html',
  styleUrl: './course-list.css'
})
export class CourseList {
  @Output() courseSelected = new EventEmitter<Course>();

  courses: Course[] = [
    { id: 1, title: 'Intro to Angular', description: 'Build SPAs using Angular.', duration: '3 weeks', price: 0 },
    { id: 2, title: 'TypeScript Fundamentals', description: 'TypeScript basics & tooling.', duration: '2 weeks', price: 800 },
    { id: 3, title: 'Web APIs & HTTP', description: 'Consume REST APIs from your apps.', duration: '1.5 weeks', price: 500 },
    { id: 4, title: 'Full Stack Project', description: 'Build a full stack project using Angular & Node.', duration: '4 weeks', price: 1500 }
  ];

  viewDetails(course: Course) {
    // emit selected course to parent
    this.courseSelected.emit(course);
  }

}
