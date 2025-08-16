# EduLearn - Course Manager (Standalone)

## Overview
A small Angular SPA demonstrating:
- Standalone components (no NgModule)
- Parent-child communication via EventEmitter + @Input
- Two-way binding with ngModel

## How to run
1. `npm install`
2. `ng serve --open`
3. Visit http://localhost:4200

## Features & where bindings are used
- **Event Binding / EventEmitter**: `CourseListComponent` emits `courseSelected` when "View Details" is clicked.
- **Property Binding / @Input**: `AppComponent` passes the selected course to `CourseDetailComponent` using `[course]="selectedCourse"`.
- **Two-way Binding**: `CourseDetailComponent` uses `[(ngModel)]` to edit the course title & description live.
